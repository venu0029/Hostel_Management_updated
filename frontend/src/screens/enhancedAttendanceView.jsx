import React, { useState, useEffect } from "react";
import { Form, Button, Card, Row, Col, Alert } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { getStudentsByRoomNo } from "../actions/studentActions";
import EnhancedAttendanceTable from "../components/enhancedAttendanceTable";
import Message from "../components/message";
import Loader from "../components/loader";

const EnhancedAttendanceView = () => {
  const [roomNo, setRoomNo] = useState("");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  
  const dispatch = useDispatch();

  const getStudentsByRoomNoState = useSelector((state) => state.getStudentsByRoomNo);
  const { loading, error, students, attendance } = getStudentsByRoomNoState;

  const attendanceDataEnter = useSelector((state) => state.attendanceDataEnter);
  const {
    loading: loadingAttendance,
    error: errorAttendance,
    success: successAttendance,
  } = attendanceDataEnter;

  const submitHandler = (e) => {
    e.preventDefault();
    if (roomNo.trim()) {
      dispatch(getStudentsByRoomNo(roomNo));
    }
  };

  const changeRoomNo = (e) => {
    setRoomNo(e.target.value);
  };

  return (
    <>
      <Row>
        <Col md={12}>
          <h2>Enhanced Attendance Management</h2>
          <p className="text-muted">
            Only update students whose status has changed. Others will maintain their previous status.
          </p>
        </Col>
      </Row>

      <Card className="mb-4">
        <Card.Header>
          <h5>Select Room and Date</h5>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={submitHandler}>
            <Row>
              <Col md={6}>
                <Form.Group controlId="roomNo">
                  <Form.Label>Room Number</Form.Label>
                  <Form.Control
                    type="text"
                    value={roomNo}
                    name="roomNo"
                    placeholder="Enter Room Number"
                    onChange={changeRoomNo}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="date">
                  <Form.Label>Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col md={2} className="d-flex align-items-end">
                <Button type="submit" variant="primary" className="w-100">
                  Get Students
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      {successAttendance && (
        <Alert variant="success" dismissible>
          Attendance updated successfully! Only changed students were updated.
        </Alert>
      )}

      {error && <Message variant="danger">{error}</Message>}
      {errorAttendance && <Message variant="danger">{errorAttendance}</Message>}

      {loading || loadingAttendance ? (
        <Loader />
      ) : (
        students && students.length > 0 && (
          <Card>
            <Card.Header>
              <h5>
                Attendance for Room {roomNo} - {selectedDate}
              </h5>
              <small className="text-muted">
                {students.length} students found
              </small>
            </Card.Header>
            <Card.Body>
              <EnhancedAttendanceTable
                students={students}
                attendance={attendance}
                roomNo={roomNo}
              />
            </Card.Body>
          </Card>
        )
      )}

      {students && students.length === 0 && !loading && (
        <Alert variant="info">
          No students found for room {roomNo}. Please check the room number.
        </Alert>
      )}
    </>
  );
};

export default EnhancedAttendanceView;