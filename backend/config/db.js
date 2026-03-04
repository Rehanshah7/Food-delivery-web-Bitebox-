//logic for connecting to database
import mongoose from "mongoose";

export const connectDB = async () => {
    try {
      await mongoose.connect(
        "mongodb+srv://rehanmshah07:Rehan1234s@cluster0.vdwns.mongodb.net/food-delivery"
      );
      console.log("Database connected");
    } catch (error) {
      console.error("Error connecting to database:", error);
    }
  };