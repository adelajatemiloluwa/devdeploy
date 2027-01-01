const express = require('express');

const app = express();
const PORT = 8000;

// Allow the application to receive JSON
app.use(express.json());

// Temporary notes stored in memory
const notes = [
  { id: 1, title: 'Learn Git basics' },
  { id: 2, title: 'Understand Docker' },
  { id: 3, title: 'Build my first DevOps project' }
];

// Route 1: Welcome message
app.get('/', (req, res) => {
  res.send('Welcome to DevDeploy! Your first Dockerized application.');
});

// Route 2: Display all notes
app.get('/notes', (req, res) => {
  res.json(notes);
});

// Route 3: Application health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start the server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`DevDeploy is running on port ${PORT}`);
});
