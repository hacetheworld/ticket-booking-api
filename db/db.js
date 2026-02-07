// db.js
import mongoose from "mongoose";

const connectDb = () => {
  const connection = mongoose.connect(process.env.MONGO_URL);

  connection
    .then(() => console.log("✅ MongoDB connected"))
    .catch((err) => console.error("❌ MongoDB connection error:", err));
};

connectDb();
