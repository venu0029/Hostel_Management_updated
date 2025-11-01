import express from 'express'
import { createComplaint, getComplaints, updateComplaintStatus, getComplaintSummary } from '../controllers/complaintController.js'
import { protect, admin, repairStaff } from '../middleware/authMiddleware.js'

const router = express.Router()

router.route('/')
  .post(protect, createComplaint) // Students can create complaints
  .get(protect, getComplaints)    // All authenticated users can view complaints (filtered by role)

router.get('/summary', protect, admin, getComplaintSummary) // Only admin can see summary

router.put('/:id/status', protect, repairStaff, updateComplaintStatus) // Repair staff and admin can update status

export default router




