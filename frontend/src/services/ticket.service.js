import api from './api';

export const ticketService = {
  // Get all tickets with optional filters
  getTickets: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/tickets?${queryString}`);
    return response.data;
  },

  // Get single ticket by ID
  getTicket: async (id) => {
    const response = await api.get(`/tickets/${id}`);
    return response.data;
  },

  // Create new ticket
  createTicket: async (ticketData) => {
    const response = await api.post('/tickets', ticketData);
    return response.data;
  },

  // Update ticket status (admin only)
  updateTicketStatus: async (id, status) => {
    const response = await api.put(`/tickets/${id}`, { status });
    return response.data;
  },

  // Delete ticket (admin only)
  deleteTicket: async (id) => {
    const response = await api.delete(`/tickets/${id}`);
    return response.data;
  }
};
