const Joi = require('joi');

const validateTicketInput = Joi.object({
  title: Joi.string().required().min(5).max(255),
  description: Joi.string().required().min(10),
  category: Joi.string().required().valid('hardware', 'software', 'network', 'other'),
  priority: Joi.string().valid('low', 'medium', 'high'),
  status: Joi.string().valid('open', 'in-progress', 'closed'),
});

module.exports = { validateTicketInput };
