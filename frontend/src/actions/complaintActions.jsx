import axios from 'axios'
import {
  COMPLAINT_CREATE_REQUEST,
  COMPLAINT_CREATE_SUCCESS,
  COMPLAINT_CREATE_FAIL,
  COMPLAINT_LIST_REQUEST,
  COMPLAINT_LIST_SUCCESS,
  COMPLAINT_LIST_FAIL,
  COMPLAINT_UPDATE_STATUS_REQUEST,
  COMPLAINT_UPDATE_STATUS_SUCCESS,
  COMPLAINT_UPDATE_STATUS_FAIL,
  COMPLAINT_SUMMARY_REQUEST,
  COMPLAINT_SUMMARY_SUCCESS,
  COMPLAINT_SUMMARY_FAIL,
} from '../constants/complaintConstants'

export const createComplaint = (payload) => async (dispatch, getState) => {
  try {
    dispatch({ type: COMPLAINT_CREATE_REQUEST })
    const {
      userLogin: { userInfo },
    } = getState()
    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userInfo.token}`,
      },
    }
    const { data } = await axios.post('/complaints', payload, config)
    dispatch({ type: COMPLAINT_CREATE_SUCCESS, payload: data })
  } catch (error) {
    dispatch({
      type: COMPLAINT_CREATE_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    })
  }
}

export const listComplaints = () => async (dispatch, getState) => {
  try {
    dispatch({ type: COMPLAINT_LIST_REQUEST })
    const {
      userLogin: { userInfo },
    } = getState()
    const config = {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    }
    const { data } = await axios.get('/complaints', config)
    dispatch({ type: COMPLAINT_LIST_SUCCESS, payload: data })
  } catch (error) {
    dispatch({
      type: COMPLAINT_LIST_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    })
  }
}

export const updateComplaintStatus = (id, status) => async (dispatch, getState) => {
  try {
    dispatch({ type: COMPLAINT_UPDATE_STATUS_REQUEST })
    const {
      userLogin: { userInfo },
    } = getState()
    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userInfo.token}`,
      },
    }
    const { data } = await axios.put(`/complaints/${id}/status`, { status }, config)
    dispatch({ type: COMPLAINT_UPDATE_STATUS_SUCCESS, payload: data })
  } catch (error) {
    dispatch({
      type: COMPLAINT_UPDATE_STATUS_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    })
  }
}

export const getComplaintSummary = () => async (dispatch, getState) => {
  try {
    dispatch({ type: COMPLAINT_SUMMARY_REQUEST })
    const {
      userLogin: { userInfo },
    } = getState()
    const config = {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    }
    const { data } = await axios.get('/complaints/summary', config)
    dispatch({ type: COMPLAINT_SUMMARY_SUCCESS, payload: data })
  } catch (error) {
    dispatch({
      type: COMPLAINT_SUMMARY_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    })
  }
}




