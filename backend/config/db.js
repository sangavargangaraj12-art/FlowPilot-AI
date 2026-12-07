
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MongoDB Atlas Connected Successfully!");
  } catch (error) {
    console.log("\n--- MONGODB DIAGNOSTICS ---");

    console.log("Error:", error.name);
    console.log("Message:", error.message);

    if (error.reason?.servers) {
      for (const [address, server] of error.reason.servers) {
        console.log("\nServer:", address);
        console.log("Server Type:", server.type);
        console.log("Network Error:", server.error?.message);
        console.log("Cause:", server.error?.cause?.message);
      }
    }

    console.log("\n--- END DIAGNOSTICS ---");

    process.exit(1);
  }
};

export default connectDB;
