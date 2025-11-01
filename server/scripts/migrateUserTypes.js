import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/user.js";

dotenv.config({ path: "../.env" });

const migrateUserTypes = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Update existing users based on their current roles
    const users = await User.find({});
    
    for (const user of users) {
      let userType = "student"; // default
      
      if (user.isAdmin) {
        userType = "admin";
      } else if (user.isStaff) {
        userType = "repair_staff";
      }
      
      user.userType = userType;
      await user.save();
      console.log(`Updated user ${user.email} to ${userType}`);
    }

    console.log("Migration completed successfully");
    process.exit(0);
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
};

migrateUserTypes();