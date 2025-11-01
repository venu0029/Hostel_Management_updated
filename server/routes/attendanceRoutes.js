import express from "express";
import {
  deleteAttendanceByDays,
  enterAttendanceByRoomNo,
  getAttendance,
  getAttendanceByRoomNo,
  updateSelectiveAttendance,
  getComprehensiveAttendance,
} from "../controllers/attendanceController.js";
import { protect, admin } from "../middleware/authMiddleware.js";
const router = express.Router();
router.route("/comprehensive").get(protect, admin, getComprehensiveAttendance);
router.route("/:roomId").get(protect, getAttendanceByRoomNo);
router.route("/").post(protect, admin, enterAttendanceByRoomNo);
router.route("/selective").post(protect, admin, updateSelectiveAttendance);
router.route("/:days").delete(protect, admin, deleteAttendanceByDays);
router.route("/getAnalysis").post(protect, getAttendance);

export default router;
