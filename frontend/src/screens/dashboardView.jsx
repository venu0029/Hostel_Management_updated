import React, { useEffect } from 'react'
import { Card, Row, Col, Button } from 'react-bootstrap'
import { useSelector, useDispatch } from 'react-redux'
import { LinkContainer } from 'react-router-bootstrap'
import { listComplaints, getComplaintSummary } from '../actions/complaintActions'
import Message from '../components/message'
import Loader from '../components/loader'

const DashboardView = () => {
  const dispatch = useDispatch()

  const userLogin = useSelector((state) => state.userLogin)
  const { userInfo } = userLogin

  const complaintList = useSelector((state) => state.complaintList)
  const { complaints, loading: complaintsLoading } = complaintList

  const complaintSummary = useSelector((state) => state.complaintSummary)
  const { summary, loading: summaryLoading } = complaintSummary

  useEffect(() => {
    if (userInfo) {
      dispatch(listComplaints())
      if (userInfo.userType === 'admin' || userInfo.isAdmin) {
        dispatch(getComplaintSummary())
      }
    }
  }, [dispatch, userInfo])

  if (!userInfo) {
    return <Message variant="info">Please log in to access the dashboard.</Message>
  }

  const renderStudentDashboard = () => (
    <>
      <Row>
        <Col md={12}>
          <h2>Student Dashboard</h2>
          <p>Welcome, {userInfo.name}! You can submit and track your complaints here.</p>
        </Col>
      </Row>
      
      <Row>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Submit New Complaint</Card.Title>
              <Card.Text>
                Report cleaning, repair, or other issues in your room or common areas.
              </Card.Text>
              <LinkContainer to="/complaints/new">
                <Button variant="primary">Submit Complaint</Button>
              </LinkContainer>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>My Complaints</Card.Title>
              <Card.Text>
                View the status of your submitted complaints.
              </Card.Text>
              <LinkContainer to="/complaints">
                <Button variant="outline-primary">View My Complaints</Button>
              </LinkContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col md={12}>
          <Card>
            <Card.Header>
              <h5>Recent Complaints</h5>
            </Card.Header>
            <Card.Body>
              {complaintsLoading ? (
                <Loader />
              ) : complaints && complaints.length > 0 ? (
                <div>
                  {complaints.slice(0, 3).map((complaint) => (
                    <div key={complaint._id} className="border-bottom pb-2 mb-2">
                      <strong>{complaint.title}</strong>
                      <span className={`badge ms-2 ${
                        complaint.status === 'completed' ? 'bg-success' :
                        complaint.status === 'in_progress' ? 'bg-warning' : 'bg-danger'
                      }`}>
                        {complaint.status}
                      </span>
                      <div className="text-muted small">
                        {new Date(complaint.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No complaints submitted yet.</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  )

  const renderRepairStaffDashboard = () => (
    <>
      <Row>
        <Col md={12}>
          <h2>Repair Staff Dashboard</h2>
          <p>Welcome, {userInfo.name}! Manage and update complaint statuses here.</p>
        </Col>
      </Row>
      
      <Row>
        <Col md={12}>
          <Card>
            <Card.Body>
              <Card.Title>Manage Complaints</Card.Title>
              <Card.Text>
                View all complaints and update their status as you work on them.
              </Card.Text>
              <LinkContainer to="/complaints">
                <Button variant="primary">View All Complaints</Button>
              </LinkContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col md={12}>
          <Card>
            <Card.Header>
              <h5>Recent Complaints</h5>
            </Card.Header>
            <Card.Body>
              {complaintsLoading ? (
                <Loader />
              ) : complaints && complaints.length > 0 ? (
                <div>
                  {complaints.slice(0, 5).map((complaint) => (
                    <div key={complaint._id} className="border-bottom pb-2 mb-2">
                      <strong>{complaint.title}</strong>
                      <span className={`badge ms-2 ${
                        complaint.status === 'completed' ? 'bg-success' :
                        complaint.status === 'in_progress' ? 'bg-warning' : 'bg-danger'
                      }`}>
                        {complaint.status}
                      </span>
                      <div className="text-muted small">
                        Room {complaint.roomNo}, Block {complaint.blockNo} - 
                        {new Date(complaint.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No complaints found.</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  )

  const renderAdminDashboard = () => (
    <>
      <Row>
        <Col md={12}>
          <h2>Admin Dashboard</h2>
          <p>Welcome, {userInfo.name}! You have full access to all hostel management features.</p>
        </Col>
      </Row>
      
      {summaryLoading ? (
        <Loader />
      ) : summary && (
        <Row>
          <Col md={3}>
            <Card className="text-center">
              <Card.Body>
                <Card.Title>Open Complaints</Card.Title>
                <h3 className="text-danger">
                  {summary.byStatus?.find(s => s._id === 'open')?.count || 0}
                </h3>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center">
              <Card.Body>
                <Card.Title>In Progress</Card.Title>
                <h3 className="text-warning">
                  {summary.byStatus?.find(s => s._id === 'in_progress')?.count || 0}
                </h3>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center">
              <Card.Body>
                <Card.Title>Completed</Card.Title>
                <h3 className="text-success">
                  {summary.byStatus?.find(s => s._id === 'completed')?.count || 0}
                </h3>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center">
              <Card.Body>
                <Card.Title>Total Complaints</Card.Title>
                <h3>
                  {summary.byStatus?.reduce((total, s) => total + s.count, 0) || 0}
                </h3>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      <Row className="mt-4">
        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>Student Management</Card.Title>
              <Card.Text>Add, edit, and manage student records.</Card.Text>
              <LinkContainer to="/addStudent">
                <Button variant="primary" className="me-2">Add Student</Button>
              </LinkContainer>
              <LinkContainer to="/">
                <Button variant="outline-primary">View Students</Button>
              </LinkContainer>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>Attendance</Card.Title>
              <Card.Text>Take attendance with smart change tracking and view analysis.</Card.Text>
              <LinkContainer to="/attendance">
                <Button variant="primary" className="me-2">Take Attendance</Button>
              </LinkContainer>
              <LinkContainer to="/analysis">
                <Button variant="outline-primary">View All Students Status</Button>
              </LinkContainer>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>Complaints</Card.Title>
              <Card.Text>Manage all complaints and users.</Card.Text>
              <LinkContainer to="/complaints">
                <Button variant="primary" className="me-2">All Complaints</Button>
              </LinkContainer>
              <LinkContainer to="/userList">
                <Button variant="outline-primary">Manage Users</Button>
              </LinkContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  )

  const renderDashboard = () => {
    switch (userInfo.userType) {
      case 'student':
        return renderStudentDashboard()
      case 'repair_staff':
        return renderRepairStaffDashboard()
      case 'admin':
        return renderAdminDashboard()
      default:
        // Fallback for legacy users
        if (userInfo.isAdmin) {
          return renderAdminDashboard()
        }
        return renderStudentDashboard()
    }
  }

  return (
    <div>
      {renderDashboard()}
    </div>
  )
}

export default DashboardView