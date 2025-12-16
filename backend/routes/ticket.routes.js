const express = require('express');
const router = express.Router();
const {
  getTickets,
  getTicket,
  createTicket,
  updateTicketStatus,
  deleteTicket
} = require('../controllers/ticket.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// All routes are protected
router.use(protect);

// Routes accessible by all authenticated users
router.get('/', getTickets);
router.get('/:id', getTicket);
router.post('/', createTicket);

// Admin only routes
router.put('/:id', authorize('admin'), updateTicketStatus);
router.delete('/:id', authorize('admin'), deleteTicket);

module.exports = router;
