# Storage Management System

A modular backend system for managing storage inventory built with Node.js, Express.js, and MongoDB.

## Features

- User authentication and authorization
- Storage item management (CRUD operations)
- Category management
- Stock tracking and transactions
- Location-based storage organization
- Search and filter capabilities
- RESTful API design

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Project Structure

```
├── config/              # Configuration files
├── models/              # Database models
├── controllers/         # Business logic
├── routes/              # API routes
├── middleware/          # Custom middleware
├── utils/               # Utility functions
├── validators/          # Input validation
├── server.js            # Application entry point
└── package.json         # Dependencies
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file based on `.env.example`
4. Configure your MongoDB connection string
5. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Storage Items
- GET `/api/items` - Get all items
- GET `/api/items/:id` - Get single item
- POST `/api/items` - Create new item
- PUT `/api/items/:id` - Update item
- DELETE `/api/items/:id` - Delete item

### Categories
- GET `/api/categories` - Get all categories
- POST `/api/categories` - Create category
- PUT `/api/categories/:id` - Update category
- DELETE `/api/categories/:id` - Delete category

### Locations
- GET `/api/locations` - Get all locations
- POST `/api/locations` - Create location
- PUT `/api/locations/:id` - Update location
- DELETE `/api/locations/:id` - Delete location

### Transactions
- GET `/api/transactions` - Get all transactions
- POST `/api/transactions` - Create transaction
- GET `/api/transactions/:id` - Get transaction details

## License

ISC
