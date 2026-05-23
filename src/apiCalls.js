import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

export const loginCall = async (userCredential) => {
  try {
    const res = await API.post("/auth/login", userCredential);
    return res.data;
  } catch (err) {
    return err;
  }
};