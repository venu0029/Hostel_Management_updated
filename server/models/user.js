import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    userType: {
      type: String,
      enum: ["student", "repair_staff", "admin"],
      required: true,
      default: "student",
    },
    // Keep legacy fields for backward compatibility
    isAdmin: {
      type: Boolean,
      required: true,
      default: false,
    },
    isStaff: {
      type: Boolean,
      required: true,
      default: false,
    },
    // Additional fields for students
    studentId: {
      type: String,
      sparse: true, // Only required for students
    },
    roomNo: {
      type: String,
    },
    blockNo: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model("User", userSchema);

export default User;
