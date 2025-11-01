import React, { useEffect, useState } from "react";
import { Table, Badge, Card, Row, Col, Form, InputGroup } from "react-bootstrap";
import { useSelector } from "react-redux";
import Loading from "./loader";
import Message from "./message";
import { CSVLink } from "react-csv";

const ComprehensiveAnalysisComponent = () => {
  const attendanceAnalysis = useSelector((state) => state.attendanceAnalysis);
  const { loading, error, attendance } = attendanceAnalysis;
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [roomFilter, setRoomFilter] = useState("");

  useEffect(() => {
    if (attendance && attendance.students && Array.isArray(attendance.students)) {
      let filtered = attendance.students;

      // Apply search filter
      if (searchTerm) {
        filtered = filtered.filter(student =>
          student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.contact.includes(searchTerm) ||
          student.roomNo.includes(searchTerm)
        );
      }

      // Apply status filter
      if (statusFilter !== "all") {
        filtered = filtered.filter(student => student.currentStatus === statusFilter);
      }

      // Apply room filter
      if (roomFilter) {
        filtered = filtered.filter(student => student.roomNo.includes(roomFilter));
      }

      setFilteredStudents(filtered);
    }
  }, [attendance, searchTerm, statusFilter, roomFilter]);

  const getStatusBadge = (status) => {
    switch (status) {
      case "Hostel":
        return <Badge variant="success">Hostel</Badge>;
      case "Home":
        return <Badge variant="primary">Home</Badge>;
      case "outside":
        return <Badge variant="warning">Outside</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const csvHeaders = [
    { label: "Name", key: "name" },
    { label: "Contact", key: "contact" },
    { label: "Room No", key: "roomNo" },
    { label: "Block No", key: "blockNo" },
    { label: "Branch", key: "branch" },
    { label: "Year", key: "year" },
    { label: "Current Status", key: "currentStatus" },
    { label: "Last Updated", key: "lastUpdated" },
  ];

  if (loading) return <Loading />;
  if (error) return <Message variant="danger">{error}</Message>;
  if (!attendance) return <div>No attendance data available</div>;

  return (
    <>
      {attendance && attendance.students && (
        <>
          {/* Summary Cards */}
          <Row className="mb-4">
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <Card.Title>Total Students</Card.Title>
                  <h3>{attendance.totalStudents || 0}</h3>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <Card.Title>In Hostel</Card.Title>
                  <h3 className="text-success">{(attendance.summary && attendance.summary.Hostel) || 0}</h3>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <Card.Title>At Home</Card.Title>
                  <h3 className="text-primary">{(attendance.summary && attendance.summary.Home) || 0}</h3>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <Card.Title>Outside</Card.Title>
                  <h3 className="text-warning">{(attendance.summary && attendance.summary.outside) || 0}</h3>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Filters */}
          <Card className="mb-4">
            <Card.Header>
              <h5>Filters</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={4}>
                  <Form.Group>
                    <Form.Label>Search Students</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Search by name, contact, or room..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>Filter by Status</Form.Label>
                    <Form.Control
                      as="select"
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                    >
                      <option value="all">All Status</option>
                      <option value="Hostel">Hostel</option>
                      <option value="Home">Home</option>
                      <option value="outside">Outside</option>
                    </Form.Control>
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>Filter by Room</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Room number..."
                      value={roomFilter}
                      onChange={(e) => setRoomFilter(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={2} className="d-flex align-items-end">
                  <CSVLink
                    data={filteredStudents}
                    headers={csvHeaders}
                    filename={`comprehensive_attendance_${new Date().toISOString().split('T')[0]}.csv`}
                    className="btn btn-primary w-100"
                  >
                    Download CSV
                  </CSVLink>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Results Info */}
          <div className="mb-3">
            <p className="text-muted">
              Showing {filteredStudents.length} of {attendance.totalStudents || 0} students
              {attendance.lastAttendanceDate && (
                <span> | Last attendance update: {attendance.lastAttendanceDate}</span>
              )}
            </p>
          </div>

          {/* Students Table */}
          <Table striped bordered hover responsive className="table-sm">
            <thead>
              <tr>
                <th>Name</th>
                <th>Contact</th>
                <th>Room</th>
                <th>Block</th>
                <th>Branch</th>
                <th>Year</th>
                <th>Current Status</th>
                <th>Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.studentId}>
                  <td><strong>{student.name}</strong></td>
                  <td>
                    <a href={`tel:${student.contact}`}>{student.contact}</a>
                  </td>
                  <td>{student.roomNo}</td>
                  <td>{student.blockNo}</td>
                  <td>{student.branch}</td>
                  <td>{student.year}</td>
                  <td>{getStatusBadge(student.currentStatus)}</td>
                  <td>
                    <small className="text-muted">{student.lastUpdated}</small>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          {filteredStudents.length === 0 && (
            <div className="text-center py-4">
              <p>No students found matching the current filters.</p>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default ComprehensiveAnalysisComponent;