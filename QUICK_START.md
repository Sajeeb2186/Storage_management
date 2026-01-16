# Quick Start Guide

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory (already created for you):
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/storage_management
JWT_SECRET=storage_management_secret_key_2026
JWT_EXPIRE=7d
CORS_ORIGIN=*
```

**For MongoDB Atlas:**
Replace `MONGODB_URI` with your Atlas connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/storage_management
```

### 3. Start MongoDB (if using local MongoDB)
```bash
# On Linux/Mac
sudo systemctl start mongod
# or
mongod

# On Windows
net start MongoDB
```

### 4. Run the Application

**Development Mode (with auto-reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

The server will start on http://localhost:5000

## Testing the API

### 1. Health Check
```bash
curl http://localhost:5000/
```

### 2. Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }'
```

### 3. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

**Save the token from the response!**

### 4. Create a Category (Protected Route)
```bash
curl -X POST http://localhost:5000/api/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Electronics",
    "description": "Electronic items and devices"
  }'
```

### 5. Create a Location
```bash
curl -X POST http://localhost:5000/api/locations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Warehouse A",
    "type": "warehouse",
    "address": "123 Storage Street"
  }'
```

### 6. Create an Item
```bash
curl -X POST http://localhost:5000/api/items \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Laptop",
    "sku": "LAP-001",
    "description": "Dell Latitude 5420",
    "category": "CATEGORY_ID",
    "location": "LOCATION_ID",
    "quantity": 10,
    "minQuantity": 2,
    "unit": "pcs",
    "price": 899.99
  }'
```

## Using Postman or Thunder Client

1. Import the base URL: `http://localhost:5000/api`
2. Set up authentication:
   - Type: Bearer Token
   - Token: (paste your JWT token)
3. Test all endpoints from `API_DOCUMENTATION.md`

## Common Issues

### MongoDB Connection Error
- Ensure MongoDB is running
- Check your `MONGODB_URI` in `.env`
- For Atlas, check your IP whitelist and credentials

### Port Already in Use
- Change `PORT` in `.env` to another port (e.g., 3000, 8000)
- Or kill the process using port 5000:
  ```bash
  # Linux/Mac
  lsof -i :5000
  kill -9 <PID>
  
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

### JWT Token Invalid
- Make sure you're including `Bearer` before the token
- Token expires after 7 days by default

## Project Structure
See `PROJECT_STRUCTURE.md` for detailed architecture

## API Documentation
See `API_DOCUMENTATION.md` for complete API reference

## Features Implemented

✅ User Authentication (JWT)
✅ Role-based Authorization (Admin, Manager, User)
✅ Item Management (CRUD)
✅ Category Management (CRUD)
✅ Location Management (CRUD)
✅ Transaction Tracking
✅ Low Stock Alerts
✅ Search & Filter
✅ Pagination
✅ Input Validation
✅ Error Handling
✅ Modular Architecture

## Next Steps

1. **Add Testing:** Unit tests with Jest, integration tests
2. **Add Logging:** Winston or Morgan for detailed logging
3. **Add File Upload:** For item images
4. **Add Reports:** Generate inventory reports
5. **Add Email Notifications:** For low stock alerts
6. **Add Swagger:** API documentation with Swagger UI
7. **Add Docker:** Containerization for easy deployment
8. **Add Redis:** Caching for better performance

## Support

For issues or questions, please refer to the documentation or create an issue in the repository.
