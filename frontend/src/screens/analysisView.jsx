import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Row, Col, Button, Modal, Form, Card, Nav } from "react-bootstrap";
import DatePicker from "react-datepicker";
import { useDispatch, useSelector } from "react-redux";
import "react-datepicker/dist/react-datepicker.css";
import {
  deleteAttendanceByDate,
  getAnalysisByDate,
  getComprehensiveAttendance,
} from "../actions/attendanceActions";
import AnalysisComponent from "../components/analysisComponent";
import ComprehensiveAnalysisComponent from "../components/comprehensiveAnalysisComponent";
import Loading from "../components/loader";
import Message from "../components/message";

const AnalysisView = () => {
  const dispatch = useDispatch();
  const [modal, setModal] = useState(false);
  const [days, setDays] = useState(0);
  const [idList, setIdList] = useState([]);
  const [startDate, setStartDate] = useState(new Date());
  const [activeTab, setActiveTab] = useState("comprehensive");
  const attendanceAnalysis = useSelector((state) => state.attendanceAnalysis);
  const { attendance } = attendanceAnalysis;
  const attendanceDelete = useSelector((state) => state.attendanceDelete);
  const {
    loading: loadingDelete,
    success: successDelete,
    error: errorDelete,
  } = attendanceDelete;
  useEffect(() => {
    // Load comprehensive attendance by default
    if (activeTab === "comprehensive") {
      dispatch(getComprehensiveAttendance());
    } else {
      dispatch(getAnalysisByDate(startDate.toString().substring(0, 15)));
    }
  }, [dispatch, activeTab]);

  useEffect(() => {
    // Handle attendance data for date-specific view
    if (activeTab === "date-specific" && attendance && attendance.details) {
      var temp = [];
      Object.entries(attendance.details).map((at) => {
        temp.push(at[0]);
      });
      setIdList(temp);
    }
  }, [attendance, activeTab]);

  const changeDate = (date) => {
    dispatch(getAnalysisByDate(date.toString().substring(0, 15)));
    setStartDate(date);
  };
  const showModal = () => {
    setModal(true);
  };
  const closeModal = () => {
    setModal(false);
  };

  const startDelete = () => {
    setModal(false);
    dispatch(deleteAttendanceByDate(days));
  };

  return (
    <>
      <Row className="flex justify-content-between mb-3">
        <Col>
          <Link to="/" className="btn btn-light">
            Go Back
          </Link>
        </Col>
        <Col className="text-right">
          <Button variant="outline-danger" size="sm" onClick={showModal}>
            Delete Old Attendance
          </Button>
        </Col>
      </Row>

      {loadingDelete && <Loading />}
      {errorDelete && <Message variant="danger">{errorDelete}</Message>}
      {successDelete && <Message variant="success">Attendance Deleted</Message>}

      <Card>
        <Card.Header>
          <Nav variant="tabs" activeKey={activeTab} onSelect={setActiveTab}>
            <Nav.Item>
              <Nav.Link eventKey="comprehensive">All Students Current Status</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="date-specific">Date-Specific Analysis</Nav.Link>
            </Nav.Item>
          </Nav>
        </Card.Header>
        <Card.Body>
          {activeTab === "comprehensive" ? (
            <>
              <div className="mb-3">
                <h4>Current Attendance Status - All Students</h4>
                <p className="text-muted">
                  This shows the current attendance status of all students based on the latest attendance records.
                </p>
              </div>
              <ComprehensiveAnalysisComponent />
            </>
          ) : (
            <>
              <Row className="mb-3">
                <Col md={6}>
                  <h4>Analysis for {startDate.toISOString().toString().substring(0, 10)}</h4>
                </Col>
                <Col md={6} className="text-right">
                  <DatePicker
                    selected={startDate}
                    onChange={(date) => changeDate(date)}
                    className="form-control"
                  />
                </Col>
              </Row>
              <AnalysisComponent />
            </>
          )}
        </Card.Body>
      </Card>

      <Modal show={modal} animation={true} onHide={closeModal}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Old Attendance Records</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="days">
              <Form.Label>Delete attendance records older than (days):</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter number of days"
                value={days}
                onChange={(e) => setDays(e.target.value)}
                min="1"
              />
              <Form.Text className="text-muted">
                This will permanently delete attendance records older than the specified number of days.
              </Form.Text>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeModal}>
            Cancel
          </Button>
          <Button variant="danger" onClick={startDelete} disabled={!days || days <= 0}>
            Delete Records
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AnalysisView;
