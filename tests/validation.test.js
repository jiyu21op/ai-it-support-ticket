const { validateTicketInput } = require('../server/validators/ticketValidators');

describe('Ticket Validators', () => {
  test('should validate correct ticket input', () => {
    const ticketData = {
      title: 'System crash on startup',
      description: 'The system crashes immediately after startup. Need urgent assistance.',
      category: 'software',
    };

    const { error } = validateTicketInput.validate(ticketData);
    expect(error).toBeUndefined();
  });

  test('should reject missing required fields', () => {
    const ticketData = { title: 'System crash' };
    const { error } = validateTicketInput.validate(ticketData);
    expect(error).toBeDefined();
  });

  test('should reject invalid category', () => {
    const ticketData = {
      title: 'System crash on startup',
      description: 'The system crashes immediately after startup.',
      category: 'invalid_category',
    };
    const { error } = validateTicketInput.validate(ticketData);
    expect(error).toBeDefined();
  });
});
