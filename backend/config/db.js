import mongoose from "mongoose";

let isConnected = false;
let connectionPromise = null;

const connectDB = async () => {
  // If connection is in progress, wait for it
  if (connectionPromise) {
    return connectionPromise;
  }

  // If already connected, reuse the connection (important for serverless)
  if (isConnected && mongoose.connection.readyState === 1) {
    console.log("Using existing MongoDB connection");
    return;
  }

  // Create new connection promise
  connectionPromise = (async () => {
    try {
      const connect = await mongoose.connect(process.env.MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });

      isConnected = connect.connections[0].readyState === 1;
      console.log("MongoDB connected successfully");
      return connect;
    } catch (error) {
      console.error("MongoDB connection error:", error.message);
      isConnected = false;
      connectionPromise = null; // Reset promise on error
      throw error;
    }
  })();

  return connectionPromise;
};

export default connectDB;
