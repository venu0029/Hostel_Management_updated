# Hostel Management Application

Created using MERN Stack with Redux

## Tech Stack & Methods

### Backend
- Node.js, Express (ES Modules)
- MongoDB with Mongoose
- JWT for auth, bcrypt for password hashing
- Middleware: `protect` (JWT), `admin` (role guard), error handler
- Logging: `morgan` in development
- Config: `dotenv` with `server/.env`

### Frontend
- React (CRA), React Router
- Redux + Redux Thunk
- Axios for HTTP
- React-Bootstrap for UI

### APIs & Data Flow
- REST routes: `/users`, `/student`, `/attendance`, `/complaints`
- Controllers with async handlers
- Auth flow: register/login → JWT → `Authorization: Bearer <token>`

### Tooling & Scripts
- CRA proxy to backend
- Scripts: `server/scripts/createAdmin.js`, `server/scripts/seedStudents.js`, `server/scripts/migrateCategoryToBranch.js`

## Features

### Role-Based Access Control
- [x] **Three User Types**: Student, Repair Staff, Admin (Warden)
- [x] **Role-Based Navigation** - Different menus for each user type
- [x] **Secure Authentication** - JWT-based with role verification

### Student Features
- [x] Register/Login with student details (Student ID, Room, Block)
- [x] **Submit Complaints** - Report cleaning, repair, or other issues
- [x] **Track Complaint Status** - View progress of submitted complaints
- [x] **Student Dashboard** - Quick access to complaint features

### Repair Staff Features
- [x] **Complaint Management** - View all student complaints
- [x] **Status Updates** - Mark complaints as in-progress or completed
- [x] **Work Queue** - Organized view of pending and active work
- [x] **Staff Dashboard** - Overview of current workload

### Admin (Warden) Features
- [x] **Full System Access** - All student and repair staff features
- [x] Student Management (Add/Edit/Delete)
- [x] **Smart Attendance Management** - Only update students with changed status
- [x] **Enhanced Attendance Interface** - Visual change tracking
- [x] **Comprehensive Analysis** - View ALL students' current attendance status
- [x] **Advanced Filtering** - Search and filter students by status, room, name
- [x] **Complaint Analytics** - Summary and statistics
- [x] User Management (Create repair staff, manage roles)
- [x] **Admin Dashboard** - System overview with key metrics
- [x] Download CSV reports with complete student data
- [x] Delete old attendance records

### System Features
- [x] **Complaint System** - End-to-end complaint management
- [x] **Smart Attendance Updates** - Only update students whose status changed
- [x] **Comprehensive Student Analysis** - View all students' current status at once
- [x] **Advanced Search & Filtering** - Find students by multiple criteria
- [x] **Visual Change Tracking** - See which students have modified status
- [x] **Efficient Data Management** - Preserve previous attendance data
- [x] **Real-time Status Updates** - Live complaint status tracking
- [x] **Responsive Design** - Works on desktop and mobile
- [x] **Data Security** - Role-based data access control

## Role-Based System

### User Types and Permissions

| Feature | Student | Repair Staff | Admin |
|---------|---------|--------------|-------|
| Submit Complaints | ✅ | ❌ | ✅ |
| View Own Complaints | ✅ | ❌ | ✅ |
| View All Complaints | ❌ | ✅ | ✅ |
| Update Complaint Status | ❌ | ✅ | ✅ |
| Student Management | ❌ | ❌ | ✅ |
| Attendance Management | ❌ | ❌ | ✅ |
| User Management | ❌ | ❌ | ✅ |
| System Analytics | ❌ | ❌ | ✅ |

### Navigation Structure

**Student Menu:**
- Submit Complaint
- My Complaints

**Repair Staff Menu:**
- Manage Complaints

**Admin Menu:**
- All Student/Repair Staff features
- Attendance Management
- Student Management
- User Management
- System Analytics

## Enhanced Attendance System

The new attendance system is designed for efficiency - only students whose status has changed need to be updated, while others maintain their previous status automatically.

### Key Features

- **Smart Change Detection**: Visual indicators show which students have modified status
- **Selective Updates**: Only changed students are sent to the database
- **Previous Status Preservation**: Students not modified keep their last recorded status
- **Visual Feedback**: Color-coded interface shows current vs. new status
- **Bulk Efficiency**: Update multiple changed students in a single operation

### How It Works

1. **Load Students**: Enter room number to load students with their previous attendance status
2. **Modify Status**: Change status only for students who need updates
3. **Visual Tracking**: Changed students are highlighted with badges and row colors
4. **Selective Update**: Only students with changes are updated in the database
5. **Status Preservation**: Unchanged students automatically maintain previous status

### API Usage
```bash
POST /attendance/selective
Authorization: Bearer <JWT_TOKEN>

{
  "date": "Mon Aug 26 2024",
  "roomNo": "101",
  "changedStudents": [
    {
      "studentId": "64f8a1b2c3d4e5f6a7b8c9d0",
      "status": "Home",
      "name": "John Doe",
      "contact": "1234567890",
      "roomNo": "101"
    }
  ]
}
```

## Comprehensive Student Analysis

The analysis system now shows ALL students and their current attendance status, not just those from a specific date or room.

### Key Features

- **Complete Overview**: See every student's current attendance status in one view
- **Status Summary**: Quick statistics showing how many students are in hostel, home, or outside
- **Advanced Filtering**: Search by name, contact, room number, or filter by status
- **Real-time Data**: Shows the most recent attendance status for each student
- **Export Capability**: Download complete student data with current status as CSV
- **Dual View**: Switch between comprehensive view and date-specific analysis

### How It Works

1. **Comprehensive View**: Shows all students with their latest attendance status
2. **Smart Defaults**: Students without recent attendance records show as "Hostel" (default)
3. **Status Tracking**: Displays when each student's status was last updated
4. **Filtering Options**: Search and filter to find specific students or groups
5. **Export Data**: Download filtered results for external analysis

### API Usage
```bash
GET /attendance/comprehensive
Authorization: Bearer <JWT_TOKEN>

Response:
{
  "students": [
    {
      "studentId": "64f8a1b2c3d4e5f6a7b8c9d0",
      "name": "John Doe",
      "contact": "1234567890",
      "roomNo": "101",
      "blockNo": "A",
      "branch": "CSE",
      "year": "2023",
      "currentStatus": "Hostel",
      "lastUpdated": "Mon Aug 26 2024"
    }
  ],
  "summary": {
    "Hostel": 150,
    "Home": 25,
    "outside": 5
  },
  "totalStudents": 180,
  "lastAttendanceDate": "Mon Aug 26 2024"
}
```

## Legacy Bulk Attendance Update

The original bulk update system is still available for compatibility:

### API Usage
```bash
POST /attendance/bulk
Authorization: Bearer <JWT_TOKEN>

{
  "date": "Mon Aug 26 2024",
  "attendanceData": [
    {
      "studentId": "64f8a1b2c3d4e5f6a7b8c9d0",
      "status": "present",
      "details": "On time"
    },
    {
      "studentId": "64f8a1b2c3d4e5f6a7b8c9d1", 
      "status": "absent",
      "details": "Sick leave"
    }
  ]
}
```

### Frontend Action
```javascript
import { bulkUpdateAttendance } from '../actions/attendanceActions'

// Update multiple students at once
dispatch(bulkUpdateAttendance({
  date: 'Mon Aug 26 2024',
  attendanceData: [
    { studentId: '123', status: 'present' },
    { studentId: '456', status: 'absent' }
  ]
}))
```

## Installation

```bash
npm install
cd frontend && npm install
```

### Configure .env file

```env
NODE_ENV = development/production
PORT = 5001
MONGO_URI= Mongo Uri
JWT_SECRET= JWT Key
```

### Setup Database and Users

```bash
# Run migration to update existing users with new role system
cd server
node scripts/migrateUserTypes.js

# Create test users for development (optional)
node scripts/createTestUsers.js
```

### Test Users (created by createTestUsers.js)

- **Student**: student@test.com / 123456
- **Repair Staff**: repair@test.com / 123456  
- **Admin**: admin@test.com / 123456

## User Registration

### Student Registration
- Select "Student" user type
- Provide Student ID (required)
- Optionally provide Room and Block numbers

### Repair Staff Registration
- Select "Repair Staff" user type
- Only name, email, and password required

### Admin Registration
- Select "Admin (Warden)" user type
- Full system access upon registration

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

Please make sure to update tests as appropriate.
