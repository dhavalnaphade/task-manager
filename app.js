const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const connectDB = require('./config/db');
const taskRoutes = require('./routes/tasks');

// Connect to the database
connectDB();
// Middleware to parse JSON bodies
app.use(express.json());

// Sample route
app.use('/api/tasks', taskRoutes);

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

module.exports = app;