import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

export const fetchImages = (page, search) =>
  API.get(`/images?page=${page}&limit=12&search=${search}`);