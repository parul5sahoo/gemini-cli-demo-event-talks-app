document.addEventListener('DOMContentLoaded', () => {
  const scheduleContainer = document.getElementById('schedule');
  const searchInput = document.getElementById('searchInput');
  let allTalks = [];

  // Fetch talk data from the API
  fetch('/api/talks')
    .then(response => response.json())
    .then(data => {
      allTalks = data;
      renderSchedule(allTalks);
    });

  // Add event listener for the search input
  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredTalks = allTalks.filter(talk => 
      talk.category.some(cat => cat.toLowerCase().includes(searchTerm))
    );
    renderSchedule(filteredTalks);
  });

  /**
   * Renders the schedule in the DOM.
   * @param {Array} talks - The array of talk objects to render.
   */
  function renderSchedule(talks) {
    scheduleContainer.innerHTML = '';
    let currentTime = new Date();
    currentTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

    talks.forEach((talk, index) => {
      const startTime = new Date(currentTime);
      const endTime = new Date(startTime.getTime() + talk.duration * 60000);

      const talkElement = document.createElement('div');
      talkElement.classList.add('talk');
      talkElement.innerHTML = `
        <div class="talk-time">${formatTime(startTime)} - ${formatTime(endTime)}</div>
        <h2 class="talk-title">${talk.title}</h2>
        <div class="talk-speakers">By: ${talk.speakers.join(', ')}</div>
        <p class="talk-description">${talk.description}</p>
        <div class="talk-categories">
          ${talk.category.map(cat => `<span>${cat}</span>`).join('')}
        </div>
      `;
      scheduleContainer.appendChild(talkElement);

      // Update current time for the next talk
      currentTime = new Date(endTime.getTime() + 10 * 60000); // 10-minute break

      // Add lunch break after the 3rd talk
      if (index === 2) {
        const lunchStartTime = new Date(currentTime);
        const lunchEndTime = new Date(lunchStartTime.getTime() + 60 * 60000); // 1-hour lunch

        const lunchElement = document.createElement('div');
        lunchElement.classList.add('break');
        lunchElement.innerHTML = `
          <div class="talk-time">${formatTime(lunchStartTime)} - ${formatTime(lunchEndTime)}</div>
          <div>Lunch Break</div>
        `;
        scheduleContainer.appendChild(lunchElement);

        currentTime = lunchEndTime;
      }
    });
  }

  /**
   * Formats a Date object into a HH:MM AM/PM string.
   * @param {Date} date - The date to format.
   * @returns {string} The formatted time string.
   */
  function formatTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
});
