import React, { useEffect, useState } from 'react'
import { Form, Button } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import FormContainer from '../components/formContainer'
import Message from '../components/message'
import Loader from '../components/loader'
import { createComplaint } from '../actions/complaintActions'
import { COMPLAINT_CREATE_RESET } from '../constants/complaintConstants'

const ComplaintCreateView = ({ history }) => {
  const [type, setType] = useState('cleaning')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [roomNo, setRoomNo] = useState('')
  const [blockNo, setBlockNo] = useState('')

  const dispatch = useDispatch()

  const { userInfo } = useSelector((state) => state.userLogin)
  const complaintCreate = useSelector((state) => state.complaintCreate)
  const { loading, error, success } = complaintCreate

  useEffect(() => {
    if (!userInfo) {
      history.push('/login')
    }
    if (success) {
      dispatch({ type: COMPLAINT_CREATE_RESET })
      history.push('/profile')
    }
  }, [history, userInfo, success, dispatch])

  const submitHandler = (e) => {
    e.preventDefault()
    dispatch(createComplaint({ type, title, description, roomNo, blockNo }))
  }

  return (
    <FormContainer>
      <h1>New Complaint</h1>
      {error && <Message variant="danger">{error}</Message>}
      {loading && <Loader />}
      <Form onSubmit={submitHandler}>
        <Form.Group controlId="type">
          <Form.Label>Type</Form.Label>
          <Form.Control as="select" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="cleaning">Cleaning</option>
            <option value="repair">Repair</option>
            <option value="other">Other</option>
          </Form.Control>
        </Form.Group>
        <Form.Group controlId="title">
          <Form.Label>Title</Form.Label>
          <Form.Control value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Short title" />
        </Form.Group>
        <Form.Group controlId="description">
          <Form.Label>Description</Form.Label>
          <Form.Control as="textarea" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
        </Form.Group>
        <Form.Group controlId="roomNo">
          <Form.Label>Room No</Form.Label>
          <Form.Control value={roomNo} onChange={(e) => setRoomNo(e.target.value)} placeholder="e.g., 203" />
        </Form.Group>
        <Form.Group controlId="blockNo">
          <Form.Label>Block No</Form.Label>
          <Form.Control value={blockNo} onChange={(e) => setBlockNo(e.target.value)} placeholder="e.g., B" />
        </Form.Group>
        <Button type="submit" variant="primary">Submit</Button>
      </Form>
    </FormContainer>
  )
}

export default ComplaintCreateView




