# Wedding Suit Reservation Backend API

Backend API built with Node.js, Express, and MySQL for the Wedding Suit Reservation Manager.

## Prerequisites

- Node.js (v18 or higher)
- MySQL Server (v8.0 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
cd backend
npm install
```

2. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the database credentials in `.env`

3. Create the MySQL database:
```bash
mysql -u root -p < database.sql
```

Or manually:
```bash
mysql -u root -p
source database.sql
```

## Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm run build
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Reservations
- `GET /api/reservations` - Get all reservations
- `GET /api/reservations/:id` - Get a specific reservation
- `POST /api/reservations` - Create a new reservation
- `PUT /api/reservations/:id` - Update a reservation
- `DELETE /api/reservations/:id` - Delete a reservation

### Transactions
- `GET /api/transactions` - Get all transactions
- `POST /api/transactions` - Create a new transaction
- `DELETE /api/transactions/:id` - Delete a transaction

### Inventory
- `GET /api/inventory` - Get all inventory (suit types, sizes, shoe sizes)
- `PUT /api/inventory` - Update inventory

### Settings
- `GET /api/settings` - Get application settings
- `PUT /api/settings` - Update settings

### Health Check
- `GET /api/health` - Check server status

## Database Schema

The database includes the following tables:
- `reservations` - Store reservation data
- `transactions` - Store financial transactions
- `inventory` - Store suit types, sizes, and shoe sizes
- `settings` - Store application settings

## Environment Variables

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=suit_reservation_db
DB_PORT=3306
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

## Testing the API

You can test the API using curl, Postman, or any HTTP client:

```bash
# Health check
curl http://localhost:5000/api/health

# Get all reservations
curl http://localhost:5000/api/reservations

# Get inventory
curl http://localhost:5000/api/inventory
```

## Troubleshooting

### Database Connection Issues
- Ensure MySQL server is running
- Verify database credentials in `.env`
- Check if the database exists: `SHOW DATABASES;`
- Ensure the user has proper permissions

### Port Already in Use
- Change the PORT in `.env` file
- Or kill the process using the port: `lsof -ti:5000 | xargs kill`
