const API_URL = 'http://localhost:3000/api';
const ticketForm = document.getElementById('ticketForm');
const ticketsContainer = document.getElementById('ticketsContainer');

document.addEventListener('DOMContentLoaded', () => {
  loadTickets();
  ticketForm.addEventListener('submit', handleCreateTicket);
});

async function loadTickets() {
  try {
    const response = await fetch(`${API_URL}/tickets`);
    const tickets = await response.json();
    if (tickets.length === 0) {
      ticketsContainer.innerHTML = '<p>No tickets yet. Create one to get started!</p>';
      return;
    }
    ticketsContainer.innerHTML = tickets.map(ticket => createTicketCard(ticket)).join('');
  } catch (error) {
    console.error('Error loading tickets:', error);
    ticketsContainer.innerHTML = '<p>Error loading tickets. Please try again.</p>';
  }
}

function createTicketCard(ticket) {
  return `
    <div class="ticket-card">
      <h3>#${ticket.id} - ${ticket.title}</h3>
      <p><strong>Description:</strong> ${ticket.description}</p>
      <p><strong>Category:</strong> ${ticket.category}</p>
      <p><strong>Created:</strong> ${new Date(ticket.created_at).toLocaleDateString()}</p>
      <span class="ticket-status">${ticket.status}</span>
    </div>
  `;
}

async function handleCreateTicket(e) {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const description = document.getElementById('description').value;
  const category = document.getElementById('category').value;
  
  if (!title || !description || !category) {
    alert('Please fill in all fields');
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, category }),
    });
    
    if (response.ok) {
      alert('Ticket created successfully!');
      ticketForm.reset();
      loadTickets();
    } else {
      alert('Error creating ticket. Please try again.');
    }
  } catch (error) {
    console.error('Error creating ticket:', error);
    alert('Error creating ticket. Please try again.');
  }
}
