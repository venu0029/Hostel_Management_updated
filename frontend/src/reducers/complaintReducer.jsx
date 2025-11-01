import {
  COMPLAINT_CREATE_REQUEST,
  COMPLAINT_CREATE_SUCCESS,
  COMPLAINT_CREATE_FAIL,
  COMPLAINT_CREATE_RESET,
  COMPLAINT_LIST_REQUEST,
  COMPLAINT_LIST_SUCCESS,
  COMPLAINT_LIST_FAIL,
  COMPLAINT_UPDATE_STATUS_REQUEST,
  COMPLAINT_UPDATE_STATUS_SUCCESS,
  COMPLAINT_UPDATE_STATUS_FAIL,
  COMPLAINT_UPDATE_STATUS_RESET,
  COMPLAINT_SUMMARY_REQUEST,
  COMPLAINT_SUMMARY_SUCCESS,
  COMPLAINT_SUMMARY_FAIL,
} from '../constants/complaintConstants'

export const complaintCreateReducer = (state = {}, action) => {
  switch (action.type) {
    case COMPLAINT_CREATE_REQUEST:
      return { loading: true }
    case COMPLAINT_CREATE_SUCCESS:
      return { loading: false, success: true, complaint: action.payload }
    case COMPLAINT_CREATE_FAIL:
      return { loading: false, error: action.payload }
    case COMPLAINT_CREATE_RESET:
      return {}
    default:
      return state
  }
}

export const complaintListReducer = (state = { complaints: [] }, action) => {
  switch (action.type) {
    case COMPLAINT_LIST_REQUEST:
      return { loading: true, complaints: [] }
    case COMPLAINT_LIST_SUCCESS:
      return { loading: false, complaints: action.payload }
    case COMPLAINT_LIST_FAIL:
      return { loading: false, error: action.payload, complaints: [] }
    default:
      return state
  }
}

export const complaintUpdateStatusReducer = (state = {}, action) => {
  switch (action.type) {
    case COMPLAINT_UPDATE_STATUS_REQUEST:
      return { loading: true }
    case COMPLAINT_UPDATE_STATUS_SUCCESS:
      return { loading: false, success: true, complaint: action.payload }
    case COMPLAINT_UPDATE_STATUS_FAIL:
      return { loading: false, error: action.payload }
    case COMPLAINT_UPDATE_STATUS_RESET:
      return {}
    default:
      return state
  }
}

export const complaintSummaryReducer = (state = {}, action) => {
  switch (action.type) {
    case COMPLAINT_SUMMARY_REQUEST:
      return { loading: true }
    case COMPLAINT_SUMMARY_SUCCESS:
      return { loading: false, summary: action.payload }
    case COMPLAINT_SUMMARY_FAIL:
      return { loading: false, error: action.payload }
    default:
      return state
  }
}




