# MEAN Stack E-Commerce API Server

A modern, class-based Node.js backend API for an e-commerce platform built with Express, MySQL, and MongoDB.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Architecture](#architecture)
- [Key Features](#key-features)

## 🎯 Project Overview

This is a RESTful API server for an e-commerce application that manages:
- **User Authentication** (Registration, Login, Identity verification)
- **Products** (CRUD operations with MongoDB)
- **Categories** (Organization of products)
- **Orders** (User order management)
- **Addresses** (User shipping addresses)
- **Users** (Admin user management)
- **Weather Data** (Integration with external weather API)

The server uses a hybrid database approach:
- **MySQL** via Knex.js for relational data (users, orders, addresses)
- **MongoDB** via Mongoose for document data (products, categories)

## 🛠 Tech Stack

### Core Framework
- **Express.js** (v5.1.0) - Web framework
- **Node.js** - Runtime environment

### Databases
- **MySQL** (via Knex.js v3.1.0) - Relational database
- **MongoDB** (via Mongoose v8.19.3) - Document database

### Authentication & Security
- **JWT** (jsonwebtoken v9.0.2) - Token-based authentication
- **bcryptjs** (v3.0.3) - Password hashing

### Utilities
- **Joi** (v18.0.1) - Request validation
- **CORS** (v2.8.5) - Cross-origin resource sharing
- **dotenv** (v17.2.3) - Environment configuration
- **dayjs** (v1.11.19) - Date/time utilities
- **express-cache-controller** (v1.1.0) - HTTP caching
- **multer** (v2.0.2) - File upload handling
- **axios** (v1.13.2) - HTTP client

### Development Tools
- **nodemon** (v3.1.10) - Auto-restart on file changes
- **prettier** (v3.6.2) - Code formatting

## 📁 Project Structure

```
server/
├── src/
│   ├── config/
│   │   ├── knex.js              # MySQL/Knex configuration
│   │   └── mongo.js             # MongoDB/Mongoose connection
│   ├── controllers/
│   │   ├── login.controller.js   # Authentication endpoints
│   │   ├── address.controller.js # Address CRUD operations
│   │   ├── category.controller.js# Category management
│   │   ├── order.controller.js   # Order management
│   │   ├── product.controller.js # Product management
│   │   └── user.controller.js    # User management
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── models/
│   │   └── Product.js           # Product MongoDB schema
│   ├── routes/
│   │   ├── index.js             # Main router
│   │   ├── auth.routes.js       # Authentication routes
│   │   ├── products.routes.js   # Product routes
│   │   ├── orders.routes.js     # Order routes
│   │   ├── users.routes.js      # User routes
│   │   ├── addresses.routes.js  # Address routes
│   │   └── weather.routes.js    # Weather API routes
│   ├── services/
│   │   ├── auth.service.js      # Authentication business logic
│   │   ├── address.service.js   # Address business logic
│   │   ├── category.service.js  # Category business logic
│   │   ├── order.service.js     # Order business logic
│   │   ├── product.service.js   # Product business logic
│   │   └── user.service.js      # User business logic
│   ├── utils/
│   │   ├── crypto.js            # Password hashing utilities
│   │   ├── response.js          # Standard response formatting
│   │   ├── pagination.js        # Pagination utilities
│   │   ├── upload.js            # File upload handling
│   │   ├── url.js               # URL utilities
│   │   └── caps-cache.js        # In-memory capability caching
│   └── models/
│       └── Product.js           # MongoDB product model
├── public/
│   └── uploads/
│       ├── products/            # Product image uploads
│       └── profiles/            # User profile uploads
├── app.js                        # Express app entry point
├── package.json                  # Dependencies & scripts
├── .env                          # Environment variables (local)
└── README.md                     # This file
```

## ✅ Prerequisites

Before you begin, ensure you have installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **MySQL Server** (v5.7 or higher) - [Download](https://dev.mysql.com/downloads/mysql/)
- **MongoDB** (local or cloud) - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

## 📦 Installation

### 1. Clone or Navigate to the Project

```bash
cd /var/www/html/my_practice/mean-test/server
```

### 2. Install Dependencies

```bash
npm install
```

This will install all packages listed in `package.json`.

### 3. Create/Update Environment File

Copy or create `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=4000
NODE_ENV=development

# JWT Secret (use a strong secret in production)
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# MySQL Configuration
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=root
MYSQL_DB=mean_cap

# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/mean_cap

# API Configuration
API_URI=http://localhost:4000

# External APIs
WEATHER_API_KEY=your-weather-api-key-here
```

**Important:** Update `JWT_SECRET` with a strong, unique value for production environments.

### 4. Database Setup

#### MySQL Database Creation

**Option A: Using MySQL Command Line**

```bash
# Connect to MySQL
mysql -u root -p

# Then run the following SQL commands
```

```sql
-- Adminer 4.8.1 MySQL 8.0.42-0ubuntu0.20.04.1 dump
SET NAMES utf8;
SET time_zone = '+00:00';
SET foreign_key_checks = 0;
SET sql_mode = 'NO_AUTO_VALUE_ON_ZERO';

SET NAMES utf8mb4;

-- Create database
CREATE DATABASE `mean_cap` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `mean_cap`;

-- Users table
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','user') NOT NULL DEFAULT 'user',
  `profile_image` varchar(255) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Orders table
DROP TABLE IF EXISTS `orders`;
CREATE TABLE `orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `total_amount` decimal(12,2) NOT NULL DEFAULT '0.00',
  `status` enum('pending','paid','shipped','completed','cancelled') NOT NULL DEFAULT 'pending',
  `notes` varchar(255) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_orders_user` (`user_id`),
  KEY `ix_orders_status` (`status`),
  CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Addresses table (if using addresses)
DROP TABLE IF EXISTS `addresses`;
CREATE TABLE `addresses` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `line1` varchar(255) NOT NULL,
  `line2` varchar(255),
  `city` varchar(100) NOT NULL,
  `state` varchar(100) NOT NULL,
  `pin` varchar(20) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `ix_addresses_user` (`user_id`),
  CONSTRAINT `fk_addresses_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

SET foreign_key_checks = 1;
```

**Option B: Using SQL Import File (Recommended)**

Use the provided setup script in the repository:

```bash
# Create database and tables
mysql -u root -p < database/setup.sql

# Verify the database was created
mysql -u root -p -e "USE mean_cap; SHOW TABLES;"
```

**Or manually:**

1. Create a file `database/setup.sql` with the SQL from the repo
2. Run:
```bash
mysql -u root -p mean_cap < database/setup.sql
```

**Option C: Verify Database Creation**

```bash
# Connect to MySQL and verify
mysql -u root -p -e "USE mean_cap; SHOW TABLES;"

# Expected output:
# +-------------------+
# | Tables_in_mean_cap |
# +-------------------+
# | addresses         |
# | orders            |
# | users             |
# +-------------------+
```

**Table Schemas:**

- **users**: Stores user authentication and profile data
  - `id`: Auto-increment primary key
  - `username`: Unique username (varchar 100)
  - `password`: Hashed password (varchar 255)
  - `role`: User role (admin or user)
  - `profile_image`: Optional profile image path
  - `created_at`, `updated_at`: Timestamps

- **orders**: Stores user orders
  - `id`: Auto-increment primary key
  - `user_id`: Foreign key to users table
  - `total_amount`: Order total (decimal 12,2)
  - `status`: Order status (pending, paid, shipped, completed, cancelled)
  - `notes`: Optional order notes
  - `created_at`, `updated_at`: Timestamps
  - Indexes on user_id and status for fast queries

- **addresses**: Stores user shipping addresses
  - `id`: Auto-increment primary key
  - `user_id`: Foreign key to users table
  - `line1`, `line2`: Address lines
  - `city`, `state`, `pin`: Location info
  - `created_at`, `updated_at`: Timestamps
  - Index on user_id for fast queries

#### MongoDB Configuration

MongoDB collections will be created automatically when the application runs. 

**Option A: Local MongoDB Installation**

```bash
# On Linux/Mac - Start MongoDB
mongod

# On Windows (if installed as service)
# MongoDB service should start automatically
```

**Option B: MongoDB Atlas Cloud (Recommended for Production)**

1. Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster and get the connection string
3. Update `.env`:
```env
MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/mean_cap?retryWrites=true&w=majority
```

**Option C: Verify MongoDB Connection**

```bash
# Test MongoDB connection with mongo shell
mongosh "mongodb://localhost:27017/mean_cap"

# Inside mongo shell, check collections
use mean_cap
show collections

# Expected collections to be created:
# - products
# - categories (if used)
```

**MongoDB Collections:**

- **products**: Stores product information
  ```json
  {
    "_id": ObjectId,
    "name": String,
    "price": Number,
    "description": String,
    "category": String,
    "image": String (filename),
    "createdAt": Date,
    "updatedAt": Date
  }
  ```

- **categories**: Stores product categories
  ```json
  {
    "_id": ObjectId,
    "name": String,
    "description": String,
    "createdAt": Date,
    "updatedAt": Date
  }
  ```

**Quick Verification After Installation:**

```bash
# 1. Start the server
npm run dev

# 2. In another terminal, test a registration request
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"pass1234"}'

# 3. Expected response:
# {
#   "settings": {
#     "success": 1,
#     "message": "User registered successfully"
#   },
#   "data": {
#     "id": 1,
#     "username": "testuser",
#     "role": "user"
#   }
# }
```

## 🚀 Running the Application

### Development Mode (with auto-reload)

```bash
npm run dev
```

The server will start on `http://localhost:4000` with **nodemon** watching for file changes.

### Production Mode

```bash
node app.js
```

### Expected Output

```
Mongo connected
API running on :4000
```

## 🔌 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|----------------|
| POST | `/login` | User login | ❌ |
| POST | `/register` | User registration | ❌ |
| GET | `/identity` | Get current user info | ✅ |

**Example Requests:**

```bash
# Register
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"john_doe","password":"password123"}'

# Login
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john_doe","password":"password123"}'

# Get Identity (requires JWT token)
curl -X GET http://localhost:4000/api/auth/identity \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Products Routes (`/api/products`) ✅ *Auth Required*

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | List all products (cached) |
| GET | `/:id` | Get product by ID (cached) |
| POST | `/` | Create new product |
| PUT | `/:id` | Update product |
| DELETE | `/:id` | Delete product |

### Categories Routes (`/api/categories`) ✅ *Auth Required*

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | List all categories (cached) |
| GET | `/:id` | Get category by ID (cached) |
| POST | `/` | Create new category |
| PUT | `/:id` | Update category |
| DELETE | `/:id` | Delete category |

### Orders Routes (`/api/orders`) ✅ *Auth Required*

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | List user orders (cached) |
| GET | `/:id` | Get order by ID (cached) |
| POST | `/` | Create new order |
| PUT | `/:id` | Update order |
| DELETE | `/:id` | Delete order |

### Addresses Routes (`/api/addresses`) ✅ *Auth Required*

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | List user addresses (cached) |
| GET | `/:id` | Get address by ID (cached) |
| POST | `/` | Create new address |
| PUT | `/:id` | Update address |
| DELETE | `/:id` | Delete address |

### Users Routes (`/api/users`) ✅ *Auth Required*

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | List all users (cached) |
| GET | `/:id` | Get user by ID (cached) |
| POST | `/` | Create new user |
| PUT | `/:id` | Update user |
| DELETE | `/:id` | Delete user |

### Weather Routes (`/api/weather`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|----------------|
| GET | `/` | Get weather data | ❌ |

## 🏗 Architecture

### Class-Based Structure

All controllers and services are implemented as ES6 classes with instance exports:

#### Service Example (`src/services/auth.service.js`)
```javascript
class AuthService {
  async registerUser({ username, password, role = 'user' }) { ... }
  async loginUser({ username, password }) { ... }
  async identity(userId) { ... }
}

export default new AuthService();
```

#### Controller Example (`src/controllers/login.controller.js`)
```javascript
class LoginController {
  async register(req, res) { ... }
  async login(req, res) { ... }
  async identity(req, res) { ... }
}

export default new LoginController();
```

### Middleware

#### Authentication Middleware (`src/middleware/auth.js`)
- Extracts JWT token from `Authorization: Bearer <token>` header
- Verifies token using JWT_SECRET
- Attaches decoded token to `req.token`
- Returns 401 if token is invalid or missing

### Response Format

All API responses follow a consistent format:

```json
{
  "settings": {
    "success": 1,
    "message": "Success message",
    "page": 1,
    "pageSize": 10,
    "total": 100
  },
  "data": [ ... ]
}
```

Error responses:
```json
{
  "settings": {
    "success": 0,
    "message": "Error message"
  },
  "data": []
}
```

### Caching

**GET endpoints** use `express-cache-controller` for response caching:
- List endpoints: cached for **30 seconds**
- Single item endpoints: cached for **60 seconds**

Cache is automatically invalidated when data is modified (POST, PUT, DELETE).

## 🔐 Authentication Flow

1. **User Registration**
   - POST `/api/auth/register` with username & password
   - Password is hashed with bcryptjs
   - User created in MySQL database

2. **User Login**
   - POST `/api/auth/login` with credentials
   - Password verified against stored hash
   - JWT token generated with user info

3. **Protected Routes**
   - Include `Authorization: Bearer <jwt_token>` in request headers
   - Middleware verifies token
   - Request proceeds with `req.token` containing user info

## 📝 Request Validation

All user inputs are validated using **Joi** schema validation:

```javascript
const schema = Joi.object({
  username: Joi.string().min(3).required(),
  password: Joi.string().min(4).required()
});

const { error } = schema.validate(req.body);
```

## 📤 File Uploads

The application supports file uploads via **multer** in `/public/uploads/`:
- `/public/uploads/products/` - Product images
- `/public/uploads/profiles/` - User profile images

Static files are served at `/public/*`

## 🐛 Common Issues & Troubleshooting

### Issue: "Cannot connect to MySQL"
**Solution:**
- Ensure MySQL is running: `mysql -u root -p`
- Check `.env` credentials match MySQL setup
- Verify database `mean_cap` exists

### Issue: "Cannot connect to MongoDB"
**Solution:**
- Ensure MongoDB is running: `mongod`
- Check MONGO_URI in `.env`
- For MongoDB Atlas, ensure IP whitelist includes your machine

### Issue: "JWT verification failed"
**Solution:**
- Ensure `JWT_SECRET` in `.env` matches token generation
- Token may have expired (8 hour limit)
- Re-login to get a fresh token

### Issue: "Port 4000 already in use"
**Solution:**
```bash
# Kill process using port 4000 (Linux/Mac)
lsof -ti:4000 | xargs kill -9

# Or change PORT in .env
PORT=4001
```

## 📊 Database Schema

### Users Table
```sql
- id (INT, PK)
- username (VARCHAR, UNIQUE)
- password (VARCHAR, hashed)
- role (ENUM: 'user' | 'admin')
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Addresses Table
```sql
- id (INT, PK)
- user_id (INT, FK → users.id)
- line1, line2 (VARCHAR)
- city, state, pin (VARCHAR)
- created_at, updated_at (TIMESTAMP)
```

### Orders Table
```sql
- id (INT, PK)
- user_id (INT, FK → users.id)
- product_ids (JSON)
- total_amount (DECIMAL)
- created_at, updated_at (TIMESTAMP)
```

### MongoDB Collections

**Products:**
```javascript
{
  _id: ObjectId,
  name: String,
  price: Number,
  description: String,
  category: String,
  image: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔄 Development Workflow

### Code Formatting
```bash
npm run format
```

Runs Prettier on all files in `src/` directory.

### Adding a New Route

1. Create controller in `src/controllers/`
2. Create service in `src/services/`
3. Add route file in `src/routes/`
4. Register route in `src/routes/index.js`
5. Add middleware if auth required

## 📚 Dependencies Overview

| Package | Version | Purpose |
|---------|---------|---------|
| express | 5.1.0 | Web framework |
| mongoose | 8.19.3 | MongoDB ODM |
| knex | 3.1.0 | SQL query builder |
| jsonwebtoken | 9.0.2 | JWT authentication |
| bcryptjs | 3.0.3 | Password hashing |
| joi | 18.0.1 | Schema validation |
| cors | 2.8.5 | CORS support |
| express-cache-controller | 1.1.0 | HTTP caching |
| multer | 2.0.2 | File uploads |
| dotenv | 17.2.3 | Environment config |

## 🚀 Production Deployment Checklist

- [ ] Change `JWT_SECRET` to a strong random value
- [ ] Set `NODE_ENV=production`
- [ ] Use a production MongoDB database (MongoDB Atlas recommended)
- [ ] Use a production MySQL database
- [ ] Enable HTTPS/TLS
- [ ] Set up environment variables securely
- [ ] Configure CORS whitelist for allowed domains
- [ ] Set up logging and monitoring
- [ ] Use a process manager (PM2, systemd, etc.)
- [ ] Configure proper error handling
- [ ] Set up database backups

## 📞 Support & Documentation

For issues or questions:
1. Check this README for common issues
2. Review code comments in relevant files
3. Check Express, Mongoose, and Knex documentation
4. Review Git logs for recent changes

## 📄 License

ISC License

---

**Last Updated:** November 2025  
**Server Version:** 1.0.0
