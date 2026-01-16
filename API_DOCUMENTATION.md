# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "..."
  }
}
```

### Login
**POST** `/auth/login`

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Current User
**GET** `/auth/me`
*Protected*

---

## Items Endpoints

### Get All Items
**GET** `/items`
*Protected*

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search by name, SKU, or description
- `category` - Filter by category ID
- `location` - Filter by location ID
- `status` - Filter by status (in_stock, low_stock, out_of_stock, reserved)
- `sortBy` - Sort field (default: -createdAt)

### Get Single Item
**GET** `/items/:id`
*Protected*

### Create Item
**POST** `/items`
*Protected*

**Body:**
```json
{
  "name": "Laptop",
  "sku": "LAP-001",
  "description": "Dell Latitude 5420",
  "category": "category_id",
  "location": "location_id",
  "quantity": 10,
  "minQuantity": 2,
  "unit": "pcs",
  "price": 899.99,
  "supplier": {
    "name": "Tech Supplier Inc",
    "contact": "+1234567890",
    "email": "supplier@example.com"
  },
  "tags": ["electronics", "computers"]
}
```

### Update Item
**PUT** `/items/:id`
*Protected*

### Delete Item
**DELETE** `/items/:id`
*Protected - Admin/Manager only*

### Get Low Stock Items
**GET** `/items/alerts/low-stock`
*Protected*

---

## Categories Endpoints

### Get All Categories
**GET** `/categories`
*Protected*

### Get Single Category
**GET** `/categories/:id`
*Protected*

### Create Category
**POST** `/categories`
*Protected*

**Body:**
```json
{
  "name": "Electronics",
  "description": "Electronic items and devices",
  "parentCategory": "parent_category_id"
}
```

### Update Category
**PUT** `/categories/:id`
*Protected*

### Delete Category
**DELETE** `/categories/:id`
*Protected - Admin/Manager only*

---

## Locations Endpoints

### Get All Locations
**GET** `/locations`
*Protected*

**Query Parameters:**
- `type` - Filter by type (warehouse, shelf, bin, room, other)

### Get Single Location
**GET** `/locations/:id`
*Protected*

### Create Location
**POST** `/locations`
*Protected*

**Body:**
```json
{
  "name": "Warehouse A",
  "type": "warehouse",
  "address": "123 Storage St, City, State",
  "capacity": 1000,
  "parentLocation": "parent_location_id"
}
```

### Update Location
**PUT** `/locations/:id`
*Protected*

### Delete Location
**DELETE** `/locations/:id`
*Protected - Admin/Manager only*

---

## Transactions Endpoints

### Get All Transactions
**GET** `/transactions`
*Protected*

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)
- `item` - Filter by item ID
- `type` - Filter by type (in, out, transfer, adjustment)
- `startDate` - Filter from date
- `endDate` - Filter to date

### Get Single Transaction
**GET** `/transactions/:id`
*Protected*

### Create Transaction
**POST** `/transactions`
*Protected*

**Body:**
```json
{
  "item": "item_id",
  "type": "in",
  "quantity": 5,
  "toLocation": "location_id",
  "reason": "New stock arrival",
  "notes": "Additional information"
}
```

**Transaction Types:**
- `in` - Stock in (requires `toLocation`)
- `out` - Stock out (requires `fromLocation`)
- `transfer` - Transfer between locations (requires both)
- `adjustment` - Manual adjustment

### Get Item Transaction History
**GET** `/transactions/item/:itemId`
*Protected*

---

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message"
}
```

### Paginated Response
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

## Status Codes
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error
