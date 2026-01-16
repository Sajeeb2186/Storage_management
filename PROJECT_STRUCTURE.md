# Project Structure

```
Storage-Management-System/
│
├── config/                      # Configuration files
│   ├── database.js             # MongoDB connection setup
│   └── constants.js            # Application constants and configs
│
├── models/                      # Database models (Mongoose schemas)
│   ├── User.js                 # User model with authentication
│   ├── Category.js             # Category model for item organization
│   ├── Location.js             # Storage location model
│   ├── Item.js                 # Item/Product model
│   └── Transaction.js          # Transaction/Stock movement model
│
├── controllers/                 # Business logic layer
│   ├── authController.js       # Authentication logic (register, login)
│   ├── itemController.js       # Item CRUD operations
│   ├── categoryController.js   # Category CRUD operations
│   ├── locationController.js   # Location CRUD operations
│   └── transactionController.js # Transaction management
│
├── routes/                      # API route definitions
│   ├── index.js                # Main route aggregator
│   ├── authRoutes.js           # Authentication routes
│   ├── itemRoutes.js           # Item management routes
│   ├── categoryRoutes.js       # Category routes
│   ├── locationRoutes.js       # Location routes
│   └── transactionRoutes.js    # Transaction routes
│
├── middleware/                  # Custom middleware
│   ├── auth.js                 # JWT authentication & authorization
│   ├── errorHandler.js         # Global error handling
│   └── notFound.js             # 404 handler
│
├── validators/                  # Input validation
│   ├── validationHandler.js    # Validation error handler
│   ├── itemValidator.js        # Item input validation
│   ├── categoryValidator.js    # Category input validation
│   ├── locationValidator.js    # Location input validation
│   └── transactionValidator.js # Transaction input validation
│
├── utils/                       # Utility functions
│   ├── responseFormatter.js    # Response formatting helpers
│   └── helpers.js              # General helper functions
│
├── .env                         # Environment variables (not in git)
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore rules
├── server.js                   # Application entry point
├── package.json                # Dependencies and scripts
├── README.md                   # Project documentation
└── API_DOCUMENTATION.md        # API documentation

```

## Module Breakdown

### 1. Config Module
- **Purpose:** Centralize configuration and constants
- **Files:** `database.js`, `constants.js`
- **Responsibilities:** Database connection, app-wide constants

### 2. Models Module
- **Purpose:** Define data structure and business rules
- **Files:** User, Category, Location, Item, Transaction models
- **Responsibilities:** Schema definition, data validation, hooks

### 3. Controllers Module
- **Purpose:** Handle business logic
- **Files:** Separate controller for each entity
- **Responsibilities:** Process requests, interact with models, return responses

### 4. Routes Module
- **Purpose:** Define API endpoints
- **Files:** Route files for each feature
- **Responsibilities:** Map URLs to controller functions, apply middleware

### 5. Middleware Module
- **Purpose:** Request/response processing
- **Files:** auth, errorHandler, notFound
- **Responsibilities:** Authentication, error handling, validation

### 6. Validators Module
- **Purpose:** Input validation
- **Files:** Validators for each entity
- **Responsibilities:** Validate request data before processing

### 7. Utils Module
- **Purpose:** Reusable utility functions
- **Files:** responseFormatter, helpers
- **Responsibilities:** Common functions used across the application

## Key Design Patterns

### 1. Modular Architecture
- Separation of concerns
- Each module has a single responsibility
- Easy to maintain and scale

### 2. MVC Pattern
- **Models:** Data layer (MongoDB schemas)
- **Views:** API responses (JSON)
- **Controllers:** Business logic

### 3. Middleware Pattern
- Authentication
- Validation
- Error handling

### 4. Repository Pattern
- Models act as repositories
- Controllers use models to access data
- Clean separation between business logic and data access
