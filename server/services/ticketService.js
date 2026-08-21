const db = require('../database/db');
const aiService = require('./aiService');
const AppError = require('../utils/AppError');

exports.getAllTickets = async () => {
  try {
    const query = 'SELECT * FROM tickets ORDER BY created_at DESC';
    const result = await db.query(query);
    return result.rows;
  } catch (error) {
    throw new AppError('Failed to fetch tickets', 500);
  }
};

exports.getTicketById = async (id) => {
  try {
    const query = 'SELECT * FROM tickets WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0];
  } catch (error) {
    throw new AppError('Failed to fetch ticket', 500);
  }
};

exports.createTicket = async (ticketData) => {
  try {
    const { title, description, category } = ticketData;
    const aiSuggestion = await aiService.suggestCategoryAndPriority(title, description);
    
    const query = 'INSERT INTO tickets (title, description, category, priority, status, created_at) VALUES ($1, $2, $3, $4, $5, NOW()) RETURNING *';
    const result = await db.query(query, [
      title,
      description,
      aiSuggestion.category || category,
      aiSuggestion.priority || 'medium',
      'open'
    ]);
    return result.rows[0];
  } catch (error) {
    throw new AppError('Failed to create ticket', 500);
  }
};

exports.updateTicket = async (id, updates) => {
  try {
    const { title, description, category, status } = updates;
    const query = 'UPDATE tickets SET title = COALESCE($1, title), description = COALESCE($2, description), category = COALESCE($3, category), status = COALESCE($4, status), updated_at = NOW() WHERE id = $5 RETURNING *';
    const result = await db.query(query, [title, description, category, status, id]);
    return result.rows[0];
  } catch (error) {
    throw new AppError('Failed to update ticket', 500);
  }
};

exports.deleteTicket = async (id) => {
  try {
    const query = 'DELETE FROM tickets WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rowCount > 0;
  } catch (error) {
    throw new AppError('Failed to delete ticket', 500);
  }
};
