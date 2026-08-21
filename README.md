# AI IT Support Ticket System

An intelligent support ticket management system powered by AI to automate and streamline IT support workflows.

## Features

- **Smart Ticket Creation**: Create support tickets with AI-powered categorization
- **Automated Routing**: AI suggests the right department/team for each ticket
- **Intelligent Responses**: AI generates suggested responses for common issues
- **Ticket Management**: Track, update, and resolve support tickets
- **User-friendly Interface**: Clean and intuitive web interface

## Tech Stack

- **Backend**: Node.js + Express.js
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Database**: PostgreSQL
- **AI Integration**: OpenAI API

## Project Structure

```
ai-it-support-ticket/
├── public/              # Frontend assets
│   ├── index.html       # Main HTML file
│   ├── css/
│   │   └── styles.css   # Styling
│   └── js/
│       └── app.js       # Frontend logic
├── server/              # Backend code
│   ├── app.js           # Express app setup
│   ├── server.js        # Server entry point
│   ├── controllers/     # Request handlers
│   ├── services/        # Business logic
│   ├── routes/          # API routes
│   ├── middleware/      # Express middleware
│   ├── database/        # Database configuration
│   ├── validators/      # Input validation
│   └── utils/           # Utility functions
├── tests/               # Test files
├── package.json         # Dependencies
└── README.md            # This file
```

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/jiyu21op/ai-it-support-ticket.git
   cd ai-it-support-ticket
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Initialize the database**
   ```bash
   npm run init-db
   ```

5. **Start the server**
   ```bash
   npm start
   ```

6. **Open in browser**
   ```
   http://localhost:3000
   ```

## Available Scripts

- `npm start` - Start the development server
- `npm test` - Run the test suite
- `npm run init-db` - Initialize the database

## API Endpoints

### Tickets
- `GET /api/tickets` - Get all tickets
- `GET /api/tickets/:id` - Get ticket by ID
- `POST /api/tickets` - Create new ticket
- `PUT /api/tickets/:id` - Update ticket
- `DELETE /api/tickets/:id` - Delete ticket

## License

MIT License
