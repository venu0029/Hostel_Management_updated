import mongoose from "mongoose";

const complaintSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
    },
    type: {
      type: String,
      enum: ["cleaning", "repair", "other"],
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    roomNo: {
      type: String,
      required: true,
    },
    blockNo: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["open", "in_progress", "completed"],
      default: "open",
      required: true,
    },
    completedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

const Complaint = mongoose.model("Complaint", complaintSchema);
export default Complaint;


