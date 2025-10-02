import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';

export const registerUser = (data) => axios.post(`${API_BASE}/host/register`, data);
export const getSessionPollsHost = (sessionId, token) =>
  axios.get(`${API_BASE}/host/sessions/${sessionId}/polls`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const loginUser = (data) => axios.post(`${API_BASE}/host/login`, data);
export const getHostSessions = (token) => axios.get(`${API_BASE}/host/sessions`, { headers: { Authorization: `Bearer ${token}` } });
export const createSession = (data, token) => axios.post(`${API_BASE}/host/sessions`, data, { headers: { Authorization: `Bearer ${token}` } });
export const createPoll = (sessionId, data, token) => axios.post(`${API_BASE}/host/sessions/${sessionId}/polls`, data, { headers: { Authorization: `Bearer ${token}` } });
export const makePollLive = (sessionId, pollId, token) => axios.patch(`${API_BASE}/host/sessions/${sessionId}/polls/${pollId}/live`, {}, { headers: { Authorization: `Bearer ${token}` } });
export const deletePoll = (sessionId, pollId, token) => axios.delete(`${API_BASE}/host/sessions/${sessionId}/polls/${pollId}`, { headers: { Authorization: `Bearer ${token}` } });

export const joinSession = (sessionCode, data) => axios.post(`${API_BASE}/participant/sessions/${sessionCode}/join`, data);
export const getSessionPolls = (sessionCode) => axios.get(`${API_BASE}/participant/sessions/${sessionCode}/polls`);
export const submitPollResponse = (pollId, data) => axios.post(`${API_BASE}/participant/polls/${pollId}/submit`, data);
