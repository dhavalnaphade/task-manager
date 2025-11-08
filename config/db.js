const mongoogse = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const dbURL = process.env.DBURL || 'mongodb://localhost:27017/task-manager';

const connectDB = async () => {
  try {
    await mongoogse.connect(dbURL);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;