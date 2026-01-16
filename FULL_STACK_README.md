# Storage Management System - Complete Full-Stack Application

A comprehensive, modular full-stack application for managing inventory, storage locations, and stock transactions.

## 🚀 Features

### Backend (Node.js + Express + MongoDB)
- ✅ RESTful API with JWT authentication
- ✅ Role-based access control (Admin, Manager, User)
- ✅ Complete CRUD operations for all entities
- ✅ Transaction tracking with audit trail
- ✅ Low stock alerts
- ✅ Advanced search and filtering
- ✅ Input validation and error handling
- ✅ Modular architecture

### Frontend (React)
- ✅ Modern, responsive UI
- ✅ Dashboard with statistics
- ✅ Items management (CRUD)
- ✅ Categories management
- ✅ Locations management
- ✅ Transaction history and recording
- ✅ Authentication (Login/Register)
- ✅ Real-time notifications

## 📁 Project Structure

```
Storage-Management-System/
├── client/                    # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── context/          # React Context (Auth)
│   │   ├── pages/            # Page components
│   │   ├── services/         # API services
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── config/                    # Backend configuration
├── controllers/               # Request handlers
├── models/                    # MongoDB schemas
├── routes/                    # API routes
├── middleware/               # Custom middleware
├── validators/               # Input validation
├── utils/                    # Utility functions
├── server.js                 # Backend entry point
├── package.json
└── README.md
```

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Validation:** express-validator
- **Security:** bcryptjs for password hashing

### Frontend
- **Framework:** React 18
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Icons:** React Icons
- **Notifications:** React Toastify
- **Date Handling:** date-fns

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Step 1: Clone & Install

```bash
# Clone the repository
cd Storage-Management-System

# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### Step 2: Configure Environment

Create `.env` file in the root directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/storage_management
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

### Step 3: Start MongoDB

```bash
# On Linux
sudo systemctl start mongod

# On macOS
brew services start mongodb-community

# On Windows
net start MongoDB
```

### Step 4: Run the Application

**Option 1: Run Both (Recommended)**

```bash
# Terminal 1 - Backend
npm run dev

# Terminal 2 - Frontend
cd client
npm start
```

**Option 2: Production Build**

```bash
# Build frontend
cd client
npm run build
cd ..

# Serve from backend
npm start
```

## 🌐 Access Points

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **API Health Check:** http://localhost:5000

## 📖 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user (Protected) |

### Items Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Get all items (with pagination) |
| GET | `/api/items/:id` | Get single item |
| POST | `/api/items` | Create new item |
| PUT | `/api/items/:id` | Update item |
| DELETE | `/api/items/:id` | Delete item (Admin/Manager) |
| GET | `/api/items/alerts/low-stock` | Get low stock items |

### Categories Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | Get all categories |
| POST | `/api/categories` | Create category |
| PUT | `/api/categories/:id` | Update category |
| DELETE | `/api/categories/:id` | Delete category |

### Locations Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/locations` | Get all locations |
| POST | `/api/locations` | Create location |
| PUT | `/api/locations/:id` | Update location |
| DELETE | `/api/locations/:id` | Delete location |

### Transactions Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/transactions` | Get all transactions |
| GET | `/api/transactions/:id` | Get single transaction |
| POST | `/api/transactions` | Create transaction |
| GET | `/api/transactions/item/:itemId` | Get item history |

## 🎯 Usage Guide

### 1. Register/Login
- Navigate to http://localhost:3000
- Click "Sign up" to create an account
- Or login with existing credentials

### 2. Setup Categories
- Go to "Categories" in the sidebar
- Click "Add Category" to create categories like Electronics, Furniture, etc.

### 3. Setup Locations
- Go to "Locations"
- Create storage locations (Warehouse A, Shelf 1, etc.)

### 4. Add Items
- Go to "Items"
- Click "Add Item"
- Fill in item details (name, SKU, category, location, quantity, etc.)

### 5. Record Transactions
- Go to "Transactions"
- Click "New Transaction"
- Record stock IN/OUT or transfers

### 6. Monitor Dashboard
- View statistics and low stock alerts
- Quick access to critical information

## 🔐 Default User Roles

- **User:** Basic access (view items, create transactions)
- **Manager:** Moderate access (CRUD on items, categories, locations)
- **Admin:** Full access (all operations including user management)

## 📊 Key Features Explained

### Items Management
- Track inventory with SKU, quantity, price
- Set minimum stock thresholds
- Attach supplier information
- Add tags for better organization

### Categories
- Hierarchical category structure
- Parent-child relationships supported

### Locations
- Multiple location types (warehouse, shelf, bin, room)
- Track storage capacity
- Organize items by physical location

### Transactions
- **Stock IN:** Receive new inventory
- **Stock OUT:** Remove/sell items
- **Transfer:** Move between locations
- **Adjustment:** Manual corrections
- Complete audit trail with timestamps

## 🚧 Future Enhancements

- [ ] Barcode scanning support
- [ ] Email notifications for low stock
- [ ] Generate reports (PDF/Excel)
- [ ] Image upload for items
- [ ] Advanced analytics dashboard
- [ ] Multi-warehouse support
- [ ] Mobile app (React Native)
- [ ] Bulk import/export (CSV)

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
```
**Solution:** Ensure MongoDB is running

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution:** Kill the process or change port in `.env`

### CORS Error
**Solution:** Check `CORS_ORIGIN` in `.env` matches frontend URL

## 📝 License

ISC

## 👤 Author

Created with ❤️ using Node.js, Express.js, MongoDB, and React

---

For detailed API documentation, see [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

For project structure details, see [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)

For quick start guide, see [QUICK_START.md](./QUICK_START.md)
