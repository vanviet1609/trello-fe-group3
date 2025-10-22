import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  // baseURL: "https://trello-be-goup3.onrender.com/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const registerUser = (data) => api.post("/auth/register", data);
export const loginUser = (data) => api.post("/auth/login", data);
export const getUser = () => api.get("auth/me");

// Board APIs
export const getAllBoard = () => api.get("dashboard/getBoards");
export const getBoard = (bid) => api.get(`dashboard/getBoard?bid=${bid}`);
export const createBoard = (data) => api.post("/dashboard/addBoard", data);

export const deleteBoard = (id) => api.post(`/dashboard/removeBoard?bid=${id}`);
// export const renameBoard = (id, data) =>
//   api.put(`/dashboard/renameBoard/${id}`, data);
// export const getBoards = () => api.get("/dashboard/getBoards");
// List APIs
export const createList = (data) => api.post("/board/newList", data);
export const getList = (bid) => api.get(`/board/getLists?bid=${bid}`);
export const getCard = (cid) => api.get("/board/getCard", cid);
// export const updateList = (id, data) => api.put(`/dashboard/lists/${id}`, data);
// export const deleteList = (id) => api.delete(`/dashboard/lists/${id}`);

// Card APIs
// export const createCard = (listId, data) =>
//   api.post(`/dashboard/lists/${listId}/cards`, data);
// export const updateCard = (id, data) => api.put(`/dashboard/cards/${id}`, data);
// export const deleteCard = (id) => api.delete(`/auth/cards/${id}`);
// export const moveCard = (id, data) => api.patch(`/auth/cards/${id}/move`, data);

export default { registerUser, loginUser, getAllBoard, createBoard, getList, getCard };
