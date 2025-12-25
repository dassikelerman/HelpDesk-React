import type {User, CreateUser} from "../types/AuthData"
import axios from "axios";

const API_URL = "http://localhost:4000/users";

const authHeaders = (token: string) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const usersService = {
  getAll: (token: string) => {
    return axios.get<User[]>(`${API_URL}`, authHeaders(token));
  },
  getUserById: (token: string, userId: number) => {
    return axios.get<User>(`${API_URL}/${userId}`, authHeaders(token));
  },
  createUser: (token: string, data: CreateUser) => {
      return axios.post<User>(`${API_URL}`, data, authHeaders(token));
  }
};
