import axios from "axios";

const API_URL = "http://localhost:4000";
const  authHeaders= (token: string) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const priorityService={

getPriorities: (token: string) => axios.get(`${API_URL}/priorities`, authHeaders(token)),

createPriority: (token: string, name: string) => axios.post(`${API_URL}/priorities`,{ name}, authHeaders(token)),
}