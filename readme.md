````md
# JWT Authentication Practice API

A backend authentication project built using **Node.js**, **Express.js**, **MongoDB**, **Mongoose**, **JWT**, and **bcrypt**. This project demonstrates user authentication, password hashing, JWT-based authorization, and role-based access control.

## Features

- User Registration
- User Login
- Password Hashing with bcrypt
- JWT Authentication
- Faculty-only Protected Routes
- Role-based Authorization
- MongoDB Integration using Mongoose
- Environment Variable Support using dotenv

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcrypt
- dotenv

## Project Structure

```
src
│
├── controller
│   └── usercontroller.js
│
├── middlewear
│   └── authmiddlewear.js
│
├── Models
│   └── usermodel.js
│
├── routes
│   └── userroutes.js
│
└── server.js
```

## API Endpoints

### Register User

**POST** `/register`

#### Request Body

```json
{
  "username": "John",
  "email": "john@example.com",
  "password": "password123",
  "role": "faculty"
}
```

---

### Login User

**POST** `/login`

#### Request Body

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Response

```json
{
  "message": "User logged in successfully",
  "token": "<JWT_TOKEN>"
}
```

---

### Get All Students (Faculty Only)

**GET** `/students`

#### Headers

```
Authorization: Bearer <JWT_TOKEN>
```

Only users with the **faculty** role can access this endpoint.

## Environment Variables

Create a `.env` file in the project root.

```env
PORT=4000

MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING

JWT_SECRET_KEY=YOUR_SECRET_KEY
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd JWT-Practice
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Current Learning Objectives

- Password hashing using bcrypt
- JWT generation and verification
- Authentication middleware
- Authorization middleware
- Protected routes
- MongoDB CRUD operations
- Express routing and middleware

## Future Improvements

- Separate Authentication and Authorization middleware
- Student-only routes
- Update user profile
- Delete users
- Refresh Tokens
- Password Reset
- Role-based middleware for multiple roles
- Input validation middleware
- Centralized error handling
- Study material management
- Assignment submission system

## Author

Built as a backend practice project to strengthen understanding of JWT authentication, Express.js, and MongoDB.
````
