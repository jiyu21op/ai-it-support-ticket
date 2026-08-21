const AppError = require('../utils/AppError');

exports.suggestCategoryAndPriority = async (title, description) => {
  try {
    const text = `${title} ${description}`.toLowerCase();
    let category = 'other';
    let priority = 'medium';
    
    if (text.includes('crash') || text.includes('error') || text.includes('broken')) {
      category = 'software';
      priority = 'high';
    } else if (text.includes('printer') || text.includes('monitor') || text.includes('keyboard')) {
      category = 'hardware';
      priority = 'medium';
    } else if (text.includes('internet') || text.includes('wifi') || text.includes('connection')) {
      category = 'network';
      priority = 'high';
    }
    
    return { category, priority };
  } catch (error) {
    throw new AppError('AI service error', 500);
  }
};

exports.generateResponseSuggestion = async (ticketData) => {
  try {
    return 'Thank you for submitting your ticket. We are currently reviewing your issue and will get back to you shortly.';
  } catch (error) {
    throw new AppError('Failed to generate response', 500);
  }
};
