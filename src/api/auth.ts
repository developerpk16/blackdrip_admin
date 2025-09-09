import axios from "axios";
import API from "./axios";
import { IUser } from "../models";
const BASE_URL = `http://127.0.0.1:4000`;

export const loginWithPassword = async (email: string, password: string) => {
  try {
    const res = await axios.post(`${BASE_URL}/login`, { email, password });
    return res.data.token; // Return the data to the caller
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || "Login failed";
      throw new Error(message);
    } else {
      throw new Error("An unexpected error occurred");
    }
  }
};

export const getUser = async () => {
  try {
    const response = await API.get("/user"); // replace with your actual endpoint
    return response.data.data as IUser;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch user data"
    );
  }
};
