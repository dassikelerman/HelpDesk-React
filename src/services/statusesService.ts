import axios from "axios";

const API_URL = "http://localhost:4000";
const  authHeaders= (token: string) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const statusesService={

getStatuses: (token: string) => axios.get(`${API_URL}/statuses`, authHeaders(token)),

createStatus: (token: string, name: string) => axios.post(`${API_URL}/statuses`,{ name}, authHeaders(token)),
}