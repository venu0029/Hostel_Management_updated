import React, { useEffect } from 'react'
import { Table, Button, Badge, Card, Row, Col } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { listComplaints, updateComplaintStatus } from '../actions/complaintActions'
import Message from '../components/message'
import Loader from '../components/loader'

const ComplaintListView = () => {
  const dispatch = useDispatch()

  const complaintList = useSelector((state) => state.complaintList)
  const { loading, error, complaints } = complaintList

  const complaintUpdateStatus = useSelector((state) => state.complaintUpdateStatus)
  const { success: updateSuccess } = complaintUpdateStatus

  const userLogin = useSelector((state) => state.userLogin)
  const { userInfo } = userLogin

  useEffect(() => {
    dispatch(listComplaints())
  }, [dispatch, updateSuccess])

  const handleStatusUpdate = (id, status) => {
    dispatch(updateComplaintStatus(id, status))
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'open':
        return <Badge variant="danger">Open</Badge>
      case 'in_progress':
        return <Badge variant="warning">In Progress</Badge>
      case 'completed':
        return <Badge variant="success">Completed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getTypeBadge = (type) => {
    switch (type) {
      case 'cleaning':
        return <Badge variant="info">Cleaning</Badge>
      case 'repair':
        return <Badge variant="primary">Repair</Badge>
      case 'other':
        return <Badge variant="secondary">Other</Badge>
      default:
        return <Badge variant="secondary">{type}</Badge>
    }
  }

  const canUpdateStatus = userInfo && (userInfo.userType === 'repair_staff' || userInfo.userType === 'admin')

  return (
    <>
      <Row className="align-items-center">
        <Col>
          <h1>Complaints Management</h1>
        </Col>
      </Row>

      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error}</Message>
      ) : (
        <Card>
          <Card.Body>
            <Table striped bordered hover responsive className="table-sm">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Type</th>
                  <th>Title</th>
                  <th>Room/Block</th>
                  <th>Submitted By</th>
                  <th>Status</th>
                  <th>Created</th>
                  {canUpdateStatus && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {complaints.map((complaint) => (
                  <tr key={complaint._id}>
                    <td>{complaint._id.substring(0, 8)}...</td>
                    <td>{getTypeBadge(complaint.type)}</td>
                    <td>
                      <strong>{complaint.title}</strong>
                      {complaint.description && (
                        <div className="text-muted small">
                          {complaint.description.substring(0, 100)}
                          {complaint.description.length > 100 && '...'}
                        </div>
                      )}
                    </td>
                    <td>
                      Room: {complaint.roomNo}<br />
                      Block: {complaint.blockNo}
                    </td>
                    <td>
                      {complaint.user?.name || 'Unknown'}
                      <div className="text-muted small">
                        {complaint.user?.email}
                      </div>
                    </td>
                    <td>{getStatusBadge(complaint.status)}</td>
                    <td>{new Date(complaint.createdAt).toLocaleDateString()}</td>
                    {canUpdateStatus && (
                      <td>
                        {complaint.status === 'open' && (
                          <Button
                            variant="warning"
                            size="sm"
                            onClick={() => handleStatusUpdate(complaint._id, 'in_progress')}
                            className="me-1"
                          >
                            Start Work
                          </Button>
                        )}
                        {complaint.status === 'in_progress' && (
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => handleStatusUpdate(complaint._id, 'completed')}
                          >
                            Complete
                          </Button>
                        )}
                        {complaint.status === 'completed' && (
                          <Button
                            variant="outline-warning"
                            size="sm"
                            onClick={() => handleStatusUpdate(complaint._id, 'in_progress')}
                          >
                            Reopen
                          </Button>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </Table>
            {complaints.length === 0 && (
              <div className="text-center py-4">
                <p>No complaints found.</p>
              </div>
            )}
          </Card.Body>
        </Card>
      )}
    </>
  )
}

export default ComplaintListView