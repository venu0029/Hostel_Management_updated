import React, { useEffect, useState } from "react";
import { Table, Form, Button, Badge, Alert } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { postSelectiveAttendance } from "../actions/attendanceActions";
import { Link } from "react-router-dom";

const EnhancedAttendanceTable = ({
  students,
  attendance,
  roomNo,
}) => {
  const dispatch = useDispatch();
  const [currentStatus, setCurrentStatus] = useState({});
  const [originalStatus, setOriginalStatus] = useState({});
  const [changedStudents, setChangedStudents] = useState(new Set());

  useEffect(() => {
    if (students) {
      const statusMap = {};
      const originalMap = {};
      
      students.forEach((student) => {
        // Get previous status from attendance or default to "Hostel"
        const previousStatus = attendance?.data?.[student._id] || "Hostel";
        statusMap[student._id] = previousStatus;
        originalMap[student._id] = previousStatus;
      });
      
      setCurrentStatus(statusMap);
      setOriginalStatus(originalMap);
      setChangedStudents(new Set());
    }
  }, [students, attendance]);

  const handleStatusChange = (studentId, newStatus) => {
    const updatedStatus = { ...currentStatus };
    updatedStatus[studentId] = newStatus;
    setCurrentStatus(updatedStatus);

    // Track which students have changed
    const newChangedStudents = new Set(changedStudents);
    if (originalStatus[studentId] !== newStatus) {
      newChangedStudents.add(studentId);
    } else {
      newChangedStudents.delete(studentId);
    }
    setChangedStudents(newChangedStudents);
  };

  const updateAttendance = () => {
    if (changedStudents.size === 0) {
      alert("No changes to update!");
      return;
    }

    const changedStudentData = Array.from(changedStudents).map(studentId => {
      const student = students.find(s => s._id === studentId);
      return {
        studentId: studentId,
        status: currentStatus[studentId],
        name: student.name,
        contact: student.contact,
        roomNo: student.roomNo,
      };
    });

    dispatch(
      postSelectiveAttendance({
        roomNo: roomNo,
        changedStudents: changedStudentData,
        date: new Date().toString().substring(0, 15),
      })
    );

    // Reset changed students after update
    setChangedStudents(new Set());
    setOriginalStatus({ ...currentStatus });
  };

  const resetChanges = () => {
    setCurrentStatus({ ...originalStatus });
    setChangedStudents(new Set());
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Hostel":
        return "success";
      case "Home":
        return "primary";
      case "outside":
        return "warning";
      default:
        return "secondary";
    }
  };

  return (
    <>
      {changedStudents.size > 0 && (
        <Alert variant="info">
          <strong>{changedStudents.size}</strong> student(s) have status changes that need to be updated.
        </Alert>
      )}
      
      <Table striped bordered hover responsive className="table-sm">
        <thead>
          <tr>
            <th>NAME</th>
            <th>CURRENT STATUS</th>
            <th>NEW STATUS</th>
            <th>CHANGED</th>
            <th>CONTACT</th>
            <th>ROOM</th>
          </tr>
        </thead>
        <tbody>
          {students &&
            students.map((student) => {
              const isChanged = changedStudents.has(student._id);
              const originalStat = originalStatus[student._id];
              const currentStat = currentStatus[student._id];
              
              return (
                <tr key={student._id} className={isChanged ? "table-warning" : ""}>
                  <td>
                    <Link to={`/student/${student._id}`}>{student.name}</Link>
                  </td>
                  <td>
                    <Badge variant={getStatusColor(originalStat)}>
                      {originalStat}
                    </Badge>
                  </td>
                  <td>
                    <Form.Group controlId={`status-${student._id}`}>
                      <Form.Control
                        as="select"
                        size="sm"
                        value={currentStat}
                        onChange={(e) => handleStatusChange(student._id, e.target.value)}
                      >
                        <option value="Hostel">Hostel</option>
                        <option value="Home">Home</option>
                        <option value="outside">Outside</option>
                      </Form.Control>
                    </Form.Group>
                  </td>
                  <td>
                    {isChanged ? (
                      <Badge variant="warning">Changed</Badge>
                    ) : (
                      <Badge variant="light">No Change</Badge>
                    )}
                  </td>
                  <td>
                    <a href={`tel:${student.contact}`}>{student.contact}</a>
                  </td>
                  <td>{student.roomNo}</td>
                </tr>
              );
            })}
        </tbody>
      </Table>
      
      <div className="d-flex gap-2">
        <Button 
          variant="success" 
          onClick={updateAttendance}
          disabled={changedStudents.size === 0}
        >
          Update Attendance ({changedStudents.size} changes)
        </Button>
        
        {changedStudents.size > 0 && (
          <Button variant="secondary" onClick={resetChanges}>
            Reset Changes
          </Button>
        )}
      </div>
      
      <div className="mt-3">
        <small className="text-muted">
          Only students with changed status will be updated. Others will maintain their previous status.
        </small>
      </div>
    </>
  );
};

export default EnhancedAttendanceTable;