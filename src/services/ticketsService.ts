import axios from "axios";
import type { Ticket, TicketCreate, TicketUpdate } from "../types/TicketsData";

const API_URL = "http://localhost:4000/tickets";

const authHeaders = (token: string) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const ticketsService = {
  getAllTickets: (token: string) => {
    return axios.get<Ticket[]>(API_URL, authHeaders(token));
  },

  getTicketById: (token: string, ticketId: number) => {
    return axios.get<Ticket>(`${API_URL}/${ticketId}`, authHeaders(token));
  },

  createTicket: (token: string, data: TicketCreate) => {
    return axios.post<Ticket>(API_URL, data, authHeaders(token));
  },

  deleteTicket: (token: string, ticketId: number) => {
    return axios.delete(`${API_URL}/${ticketId}`, authHeaders(token));
  },

  patchTicket: (token: string, ticketId: number, data: TicketUpdate) => {
    return axios.patch<Ticket>(
      `${API_URL}/${ticketId}`,
      data,
      authHeaders(token)
    );
  },

};
