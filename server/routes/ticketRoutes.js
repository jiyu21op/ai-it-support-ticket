const express = require('express');
const ticketController = require('../controllers/ticketController');
const validate = require('../middleware/validate');
const { validateTicketInput } = require('../validators/ticketValidators');

const router = express.Router();

router.get('/', ticketController.getAllTickets);
router.get('/:id', ticketController.getTicketById);
router.post('/', validate(validateTicketInput), ticketController.createTicket);
router.put('/:id', validate(validateTicketInput), ticketController.updateTicket);
router.delete('/:id', ticketController.deleteTicket);

module.exports = router;
