const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    console.warn('⚠️ MongoDB not connected. Server running in mock mode. Please start MongoDB or provide a valid MONGO_URI.');
    // process.exit(1);
  }
};

module.exports = connectDB;
