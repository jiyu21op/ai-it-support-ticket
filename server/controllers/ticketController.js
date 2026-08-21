const ticketService = require('../services/ticketService');
const AppError = require('../utils/AppError');

exports.getAllTickets = async (req, res, next) => {
  try {
    const tickets = await ticketService.getAllTickets();
    res.json(tickets);
  } catch (error) {
    next(error);
  }
};

exports.getTicketById = async (req, res, next) => {
  try {
    const ticket = await ticketService.getTicketById(req.params.id);
    if (!ticket) throw new AppError('Ticket not found', 404);
    res.json(ticket);
  } catch (error) {
    next(error);
  }
};

exports.createTicket = async (req, res, next) => {
  try {
    const { title, description, category } = req.body;
    const ticket = await ticketService.createTicket({ title, description, category });
    res.status(201).json(ticket);
  } catch (error) {
    next(error);
  }
};

exports.updateTicket = async (req, res, next) => {
  try {
    const { title, description, category, status } = req.body;
    const ticket = await ticketService.updateTicket(req.params.id, { title, description, category, status });
    if (!ticket) throw new AppError('Ticket not found', 404);
    res.json(ticket);
  } catch (error) {
    next(error);
  }
};

exports.deleteTicket = async (req, res, next) => {
  try {
    const success = await ticketService.deleteTicket(req.params.id);
    if (!success) throw new AppError('Ticket not found', 404);
    res.json({ message: 'Ticket deleted successfully' });
  } catch (error) {
    next(error);
  }
};
