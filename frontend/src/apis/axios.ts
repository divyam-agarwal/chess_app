// src/api/axios.ts
import axios from "axios";

export class AxiosAPI {
  private static instance = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true // 🔑 REQUIRED for JWT cookies
  });

  public static getInstance() {
    return AxiosAPI.instance;
  }
}