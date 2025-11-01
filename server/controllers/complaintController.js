import asyncHandler from 'express-async-handler'
import Complaint from '../models/complaint.js'

// @desc    Create a complaint (student only)
// @route   POST /complaints
// @access  Private (student)
const createComplaint = asyncHandler(async (req, res) => {
  // Only students can create complaints
  if (req.user.userType !== "student" && req.user.userType !== "admin") {
    res.status(403)
    throw new Error("Only students can create complaints")
  }

  const { type, title, description, roomNo, blockNo, student } = req.body
  
  // Use user's room info if available, otherwise use provided data
  const complaintData = {
    user: req.user._id,
    student: student || undefined,
    type,
    title,
    description,
    roomNo: roomNo || req.user.roomNo,
    blockNo: blockNo || req.user.blockNo,
  }

  const complaint = await Complaint.create(complaintData)
  const populatedComplaint = await Complaint.findById(complaint._id)
    .populate('user', 'name email userType')
  
  res.status(201).json(populatedComplaint)
})

// @desc    Get complaints (student sees own, repair staff/admin see all)
// @route   GET /complaints
// @access  Private
const getComplaints = asyncHandler(async (req, res) => {
  let filter = {}
  
  // Students can only see their own complaints
  if (req.user.userType === "student") {
    filter = { user: req.user._id }
  }
  // Repair staff and admin can see all complaints
  // No filter needed for repair_staff and admin
  
  const complaints = await Complaint.find(filter)
    .populate('user', 'name email userType')
    .sort({ createdAt: -1 })
  res.json(complaints)
})

// @desc    Update status (staff/admin)
// @route   PUT /complaints/:id/status
// @access  Private (staff/admin)
const updateComplaintStatus = asyncHandler(async (req, res) => {
  const { status } = req.body
  const complaint = await Complaint.findById(req.params.id)
  if (!complaint) {
    res.status(404)
    throw new Error('Complaint not found')
  }
  complaint.status = status
  complaint.completedAt = status === 'completed' ? new Date() : undefined
  const updated = await complaint.save()
  res.json(updated)
})

// @desc    Analytics for complaints
// @route   GET /complaints/summary
// @access  Private (admin)
const getComplaintSummary = asyncHandler(async (req, res) => {
  const [byStatus, byType] = await Promise.all([
    Complaint.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    Complaint.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 } } },
    ]),
  ])
  res.json({ byStatus, byType })
})

export { createComplaint, getComplaints, updateComplaintStatus, getComplaintSummary }




