# Saraha - Anonymous Messaging Platform

A production-ready REST API for Saraha, an anonymous messaging platform built with Node.js, Express.js, and MongoDB.

## Features

- User registration and authentication with JWT
- Anonymous message sending
- Password hashing with bcryptjs
- Input validation with Joi
- MVC architecture
- Error handling middleware

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Joi** - Validation
- **bcryptjs** - Password hashing
- **dotenv** - Environment variables

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/sarahaDB
   JWT_SECRET=your_jwt_secret_key_here
   ```
4. Start MongoDB service
5. Run the application:
   ```bash
   npm start
   ```
   For development:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/saraha/auth/register` - Register a new user
- `POST /api/saraha/auth/login` - Login user

### Messages
- `POST /api/saraha/messages/:receiverId` - Send anonymous message
- `GET /api/saraha/messages` - Get user's messages (protected)

## Project Structure

```
saraha/
├── config/
│   └── db.js
├── controllers/
│   ├── sarahaAuthController.js
│   └── sarahaMessageController.js
├── middleware/
│   ├── sarahaAuthMiddleware.js
│   └── errorMiddleware.js
├── models/
│   ├── User.js
│   └── SarahaMessage.js
├── routes/
│   ├── sarahaAuthRoutes.js
│   └── sarahaMessageRoutes.js
├── validation/
│   └── sarahaValidation.js
├── .env
├── package.json
├── server.js
└── README.md
```

## Usage

1. Register a user with name, email, and password
2. Login to get JWT token
3. Use the token in Authorization header for protected routes
4. Send anonymous messages to other users
5. View received messages

## License

ISC