const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.warn("MongoDB Connection Warning:", error.message);
    console.warn("API will continue without database persistence");
  }
};

module.exports = connectDB;