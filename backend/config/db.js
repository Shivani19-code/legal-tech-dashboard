const mongoose = require("mongoose");
let dbConnected = false;

const connectDB = async () => {
  // try explicit URI first, otherwise default to localhost
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/legal-tech-dashboard";
  try {
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log("MongoDB Connected to", uri);
    dbConnected = true;
    return;
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }

  // attempt in‑memory fallback for development if real database unavailable
  try {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    console.log("Starting in‑memory MongoDB server as fallback...");
    const mongod = await MongoMemoryServer.create();
    const memUri = mongod.getUri();
    await mongoose.connect(memUri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log("Connected to in‑memory MongoDB");
    dbConnected = true;
  } catch (err) {
    console.error("In‑memory MongoDB connection also failed:", err.message);
  }
};

module.exports = { connectDB, isConnected: () => dbConnected };