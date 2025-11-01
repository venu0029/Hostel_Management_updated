import asyncHandler from "express-async-handler";
import Attendance from "../models/attendance.js";
import Student from "../models/student.js";

const getAttendanceByRoomNo = asyncHandler(async (req, res) => {
  const date = req.body.date || Date().toString().substring(0, 15);
  const attendance = await Attendance.findOne({
    roomNo: { $in: [req.body.roomNo] },
    date: date,
  });
  if (attendance) {
    res.json(attendance);
  } else {
    res.status(404);
    throw new Error(
      `You didn't take attendance today for room  No:${req.params.roomId}`
    );
  }
});

const getAttendance = asyncHandler(async (req, res) => {
  const date = req.body.date || Date().toString().substring(0, 15);
  const attendance = await Attendance.findOne({
    date: date,
  });
  if (attendance) {
    res.json(attendance);
  } else {
    res.status(404);
    throw new Error(`You didn't take attendance ${date}!!`);
  }
});

const enterAttendanceByRoomNo = asyncHandler(async (req, res) => {
  const date = req.body.date || Date().toString().substring(0, 15);
  const attendance = await Attendance.findOne({
    date: date,
  });

  if (attendance) {
    const dataTemp = attendance.data;
    const detailsTemp = attendance.details;

    // Only update students whose status has changed
    for (const [key, value] of Object.entries(req.body.data)) {
      dataTemp.set(key, value);
    }
    for (const [key, value] of Object.entries(req.body.details)) {
      detailsTemp.set(key, value);
    }
    attendance.details = detailsTemp;
    attendance.data = dataTemp;

    const updatedAttendance = await attendance.save();
    res.json(updatedAttendance);
  } else {
    const newAttendance = await Attendance.create({
      roomNo: [req.body.roomNo],
      date: date,
      data: req.body.data,
      details: req.body.details,
    });
    res.json(newAttendance);
  }
});

// New function for selective attendance update
const updateSelectiveAttendance = asyncHandler(async (req, res) => {
  const { date, changedStudents, roomNo } = req.body;
  const attendanceDate = date || Date().toString().substring(0, 15);

  let attendance = await Attendance.findOne({
    date: attendanceDate,
  });

  if (attendance) {
    // Update only the students whose status has changed
    const dataTemp = attendance.data;
    const detailsTemp = attendance.details;

    changedStudents.forEach(student => {
      dataTemp.set(student.studentId, student.status);
      detailsTemp.set(student.studentId, {
        name: student.name,
        contact: student.contact,
        roomNo: student.roomNo,
      });
    });

    // Add roomNo if not already included
    if (!attendance.roomNo.includes(roomNo)) {
      attendance.roomNo.push(roomNo);
    }

    attendance.details = detailsTemp;
    attendance.data = dataTemp;

    const updatedAttendance = await attendance.save();
    res.json(updatedAttendance);
  } else {
    // Create new attendance record with only changed students
    const data = {};
    const details = {};

    changedStudents.forEach(student => {
      data[student.studentId] = student.status;
      details[student.studentId] = {
        name: student.name,
        contact: student.contact,
        roomNo: student.roomNo,
      };
    });

    const newAttendance = await Attendance.create({
      roomNo: [roomNo],
      date: attendanceDate,
      data: data,
      details: details,
    });
    res.json(newAttendance);
  }
});

const deleteAttendanceByDays = asyncHandler(async (req, res) => {
  const days = req.params.days;
  var date = new Date();
  var deletionDate = new Date(date.setDate(date.getDate() - days));
  await Attendance.deleteMany({
    createdAt: { $lt: deletionDate },
  });
  res.json({ message: `Deleted Attendance for before past ${days} days` });
});

// Get comprehensive attendance analysis - all students with their current status
const getComprehensiveAttendance = asyncHandler(async (req, res) => {
  // Get all students
  const allStudents = await Student.find({});

  // Get the latest attendance record
  const latestAttendance = await Attendance.findOne().sort({ createdAt: -1 });

  // Create comprehensive attendance data
  const comprehensiveData = allStudents.map(student => {
    let attendanceStatus = "Hostel"; // Default status
    let lastUpdated = "Never";

    // Check if student has attendance record in latest attendance
    if (latestAttendance && latestAttendance.data) {
      const studentIdStr = student._id.toString();
      // Handle both Map and Object formats
      if (latestAttendance.data.has && typeof latestAttendance.data.has === 'function') {
        // It's a Map
        if (latestAttendance.data.has(studentIdStr)) {
          attendanceStatus = latestAttendance.data.get(studentIdStr);
          lastUpdated = latestAttendance.date;
        }
      } else if (latestAttendance.data[studentIdStr]) {
        // It's a regular object
        attendanceStatus = latestAttendance.data[studentIdStr];
        lastUpdated = latestAttendance.date;
      }
    }

    return {
      studentId: student._id,
      name: student.name,
      contact: student.contact,
      roomNo: student.roomNo,
      blockNo: student.blockNo,
      branch: student.branch,
      year: student.year,
      currentStatus: attendanceStatus,
      lastUpdated: lastUpdated,
    };
  });

  // Group by status for summary
  const statusSummary = comprehensiveData.reduce((acc, student) => {
    acc[student.currentStatus] = (acc[student.currentStatus] || 0) + 1;
    return acc;
  }, {});



  res.json({
    students: comprehensiveData,
    summary: statusSummary,
    totalStudents: allStudents.length,
    lastAttendanceDate: latestAttendance ? latestAttendance.date : null,
  });
});

export {
  getAttendanceByRoomNo,
  enterAttendanceByRoomNo,
  getAttendance,
  deleteAttendanceByDays,
  updateSelectiveAttendance,
  getComprehensiveAttendance,
};
