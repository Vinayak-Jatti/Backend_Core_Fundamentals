import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(3000);
    console.log("connected to the db");
  } catch (e) {
    console.log("error :", e);
  }
};

export default connectDB;
