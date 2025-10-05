
const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Middleware to serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Sample talk data
const talks = [
  {
    "title": "The Future of JavaScript Frameworks",
    "speakers": ["Jane Doe"],
    "category": ["JavaScript", "Web Development"],
    "duration": 60,
    "description": "A deep dive into the trends and future of popular JavaScript frameworks like React, Vue, and Svelte."
  },
  {
    "title": "Building Scalable APIs with GraphQL",
    "speakers": ["John Smith"],
    "category": ["API", "GraphQL", "Backend"],
    "duration": 60,
    "description": "Learn how to design and build scalable and efficient APIs using GraphQL."
  },
  {
    "title": "AI-Powered Code Generation",
    "speakers": ["Emily White", "David Green"],
    "category": ["AI", "Developer Tools"],
    "duration": 60,
    "description": "Exploring the latest advancements in AI that help developers write better code, faster."
  },
  {
    "title": "Cybersecurity in a Cloud-Native World",
    "speakers": ["Michael Brown"],
    "category": ["Cybersecurity", "Cloud"],
    "duration": 60,
    "description": "An overview of the security challenges and best practices for applications deployed in the cloud."
  },
  {
    "title": "The Rise of WebAssembly",
    "speakers": ["Chris Wilson"],
    "category": ["WebAssembly", "Performance"],
    "duration": 60,
    "description": "Discover how WebAssembly is changing the landscape of web development by enabling near-native performance in the browser."
  },
  {
    "title": "State of Modern CSS",
    "speakers": ["Sarah Adams"],
    "category": ["CSS", "Frontend"],
    "duration": 60,
    "description": "A look at the new and upcoming features in CSS that are revolutionizing how we style for the web."
  }
];

// API endpoint to get the talk data
app.get('/api/talks', (req, res) => {
  res.json(talks);
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
