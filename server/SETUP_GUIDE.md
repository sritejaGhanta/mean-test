# 🚀 Quick Setup Guide - MEAN Stack E-Commerce API

Complete step-by-step setup instructions for the MEAN Stack E-Commerce backend server.

## ⏱️ Setup Time: ~15-20 minutes

---

## 📋 Pre-Installation Checklist

Before you begin, verify you have:

- [ ] Node.js v14+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] MySQL Server running (`mysql --version`)
- [ ] MongoDB running locally or MongoDB Atlas account
- [ ] Text editor or IDE (VS Code recommended)
- [ ] Terminal/Command Prompt access

---

## 🔧 Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd /var/www/html/my_practice/mean-test/server
```

### Step 2: Install Node Dependencies

```bash
npm install
```

**What gets installed:**
- Express.js (web framework)
- Mongoose (MongoDB ODM)
- Knex.js (MySQL query builder)
- JWT (authentication)
- bcryptjs (password hashing)
- Joi (validation)
- And 10+ other dependencies

### Step 3: Create Environment Configuration

```bash
# Copy the example file
cp .env.example .env

# Edit .env with your credentials
nano .env  # or use your preferred editor
```

**Example .env file:**
```env
PORT=4000
NODE_ENV=development
JWT_SECRET=your-super-secret-key-here

MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=root
MYSQL_DB=mean_cap

MONGO_URI=mongodb://localhost:27017/mean_cap
API_URI=http://localhost:4000
WEATHER_API_KEY=your-api-key
```

### Step 4: Set Up MySQL Database

**Option A: Using provided SQL script (Recommended)**

```bash
# Run the setup script
mysql -u root -p < database/setup.sql

# Verify
mysql -u root -p -e "USE mean_cap; SHOW TABLES;"
```

**Option B: Manual setup**

```bash
# Connect to MySQL
mysql -u root -p

# Run these commands:
CREATE DATABASE mean_cap;
USE mean_cap;
```

Then copy-paste all SQL from the README MySQL section.

**Tables created:**
- ✅ users (authentication & profile)
- ✅ orders (order management)
- ✅ addresses (shipping addresses)

### Step 5: Ensure MongoDB is Running

**Local MongoDB:**

```bash
# On Linux/Mac
mongod

# On Windows
# Start MongoDB Service from Services app or:
net start MongoDB
```

**MongoDB Atlas (Cloud):**

1. Visit [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create a free cluster
3. Get connection string
4. Update MONGO_URI in .env:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/mean_cap?retryWrites=true&w=majority
```

### Step 6: Start the Development Server

```bash
npm run dev
```

**Expected output:**
```
Mongo connected
API running on :4000
```

If you see this, you're ready to go! ✅

---

## 🧪 Quick Test

### Test 1: Register a User

```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

**Expected response:**
```json
{
  "settings": {
    "success": 1,
    "message": "User registered successfully"
  },
  "data": {
    "id": 1,
    "username": "testuser",
    "role": "user"
  }
}
```

### Test 2: Login

```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

**Expected response:**
```json
{
  "settings": {
    "success": 1,
    "message": "User login successfully"
  },
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "id": 1,
    "username": "testuser",
    "role": "user"
  }
}
```

### Test 3: Get User Identity (Protected Route)

```bash
# Replace TOKEN with the token from login response
curl -X GET http://localhost:4000/api/auth/identity \
  -H "Authorization: Bearer TOKEN"
```

**Expected response:**
```json
{
  "settings": {
    "success": 1,
    "message": "User details found."
  },
  "data": {
    "user": {
      "id": 1,
      "username": "testuser",
      "role": "user"
    }
  }
}
```

---

## ❌ Troubleshooting

### Issue: "Cannot connect to MySQL"

**Error:** `Error: connect ECONNREFUSED 127.0.0.1:3306`

**Solutions:**
1. Verify MySQL is running:
   ```bash
   mysql -u root -p -e "SELECT 1"
   ```
2. Check `.env` credentials are correct
3. Ensure database exists:
   ```bash
   mysql -u root -p -e "SHOW DATABASES LIKE 'mean_cap';"
   ```

### Issue: "Cannot connect to MongoDB"

**Error:** `MongoNetworkError: connect ECONNREFUSED 127.0.0.1:27017`

**Solutions:**
1. Start MongoDB:
   ```bash
   mongod  # Linux/Mac
   # or Windows Service
   ```
2. Verify it's running:
   ```bash
   mongosh  # or: mongo
   ```
3. Check MONGO_URI in `.env` is correct

### Issue: "Port 4000 already in use"

**Error:** `Error: listen EADDRINUSE :::4000`

**Solutions:**
1. Kill the process using port 4000:
   ```bash
   # Linux/Mac
   lsof -ti:4000 | xargs kill -9
   
   # Windows
   netstat -ano | findstr :4000
   taskkill /PID <PID> /F
   ```
2. Or change port in `.env`:
   ```env
   PORT=4001
   ```

### Issue: "JWT verification failed"

**Error:** `Error: jwt malformed` or `JsonWebTokenError`

**Solutions:**
1. Verify JWT_SECRET in `.env` is set
2. Check token wasn't modified
3. Get a fresh token by logging in again
4. Token expires in 8 hours

### Issue: "Username already taken"

**Error:** `Error: Username taken`

**Solutions:**
1. Use a different username
2. Or delete the user from MySQL:
   ```bash
   mysql -u root -p -e "DELETE FROM mean_cap.users WHERE username='testuser';"
   ```

---

## 📁 Project Structure Summary

```
server/
├── src/
│   ├── controllers/   # Request handlers (class-based)
│   ├── services/      # Business logic (class-based)
│   ├── routes/        # API endpoints
│   ├── middleware/    # Auth middleware
│   ├── models/        # MongoDB schemas
│   ├── config/        # DB connections
│   └── utils/         # Helper functions
├── public/            # Static files
├── database/
│   └── setup.sql      # Database creation script
├── .env               # Environment variables
├── package.json       # Dependencies
└── app.js             # Entry point
```

---

## 🔌 API Endpoints Overview

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/api/auth/register` | ❌ | Register new user |
| POST | `/api/auth/login` | ❌ | Login user |
| GET | `/api/auth/identity` | ✅ | Get current user |
| GET | `/api/products` | ✅ | List products |
| POST | `/api/products` | ✅ | Create product |
| GET | `/api/orders` | ✅ | List orders |
| POST | `/api/orders` | ✅ | Create order |
| GET | `/api/users` | ✅ | List users |

See full documentation in README.md

---

## 🎓 Next Steps

1. **Read Full Documentation:** Open `README.md` for complete API reference
2. **Explore Code:** Check `src/` directory to understand structure
3. **Test APIs:** Use Postman or curl to test endpoints
4. **Add Features:** Follow the class-based pattern to add new endpoints
5. **Deploy:** See production checklist in README.md

---

## 💡 Pro Tips

- Use `npm run format` to format code with Prettier
- Keep JWT_SECRET secure - change in production!
- Use environment-specific .env files
- MongoDB collections are auto-created
- GET requests are cached for 30-60 seconds
- Always include JWT token in Authorization header for protected routes

---

## 📞 Support Resources

- Express.js Docs: https://expressjs.com
- Mongoose Docs: https://mongoosejs.com
- Knex.js Docs: http://knexjs.org
- JWT Docs: https://jwt.io
- MySQL Docs: https://dev.mysql.com/doc

---

**Setup Complete!** 🎉

Your MEAN Stack API is now ready for development. Happy coding!
