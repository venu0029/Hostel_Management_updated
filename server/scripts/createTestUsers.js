import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/user.js";

dotenv.config({ path: "../.env" });

const createTestUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Test users data
    const testUsers = [
      {
        name: "Test Student",
        email: "student@test.com",
        password: "123456",
        userType: "student",
        studentId: "STU001",
        roomNo: "101",
        blockNo: "A",
      },
      {
        name: "Test Repair Staff",
        email: "repair@test.com",
        password: "123456",
        userType: "repair_staff",
      },
      {
        name: "Test Admin",
        email: "admin@test.com",
        password: "123456",
        userType: "admin",
        isAdmin: true,
      },
    ];

    // Check if users already exist and create if they don't
    for (const userData of testUsers) {
      const existingUser = await User.findOne({ email: userData.email });
      if (!existingUser) {
        const user = await User.create(userData);
        console.log(`Created user: ${user.email} (${user.userType})`);
      } else {
        console.log(`User already exists: ${userData.email}`);
      }
    }

    console.log("Test users creation completed");
    process.exit(0);
  } catch (error) {
    console.error("Error creating test users:", error);
    process.exit(1);
  }
};

createTestUsers();