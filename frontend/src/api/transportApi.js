import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api"
});

export const createGraph = (data) => API.post("/graph", data);
export const findRoute = (data) => API.post("/route", data);
export const scheduleBuses = (data) => API.post("/schedule", data);
export const getFloydMatrix = () => API.get("/floyd");