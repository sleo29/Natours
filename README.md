# Natours API

A RESTful API built with Node.js, Express, and MongoDB for a fictional tour booking application. This project was developed as a comprehensive exercise in backend development, focusing on robust architecture, security, and data modeling.

## 🌟 Features

- **Authentication & Authorization:**
  - Secure user signup and login using JSON Web Tokens (JWT).
  - Password reset functionality with email notifications (Nodemailer).
  - Role-based access control (Admin, Lead Guide, Guide, User).
- **Tour Management:**
  - Complete CRUD operations for tours.
  - Advanced querying (filtering, sorting, field limiting, pagination).
  - Alias routes (e.g., Top 5 cheapest tours).
- **User Management:**
  - Profile updates and management.
  - Secure password hashing using `bcryptjs`.
- **Review System:**
  - Nested routes for tours and reviews.
  - Virtual population to link reviews to tours without modifying the database schema.
- **Security:**
  - HTTP header security with `helmet`.
  - Rate limiting to prevent brute-force attacks (`express-rate-limit`).
  - Protection against HTTP parameter pollution (`hpp`).
- **Error Handling:**
  - Comprehensive global error handling middleware.
  - Catching unhandled rejections and uncaught exceptions.

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js 5.x
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JSON Web Token (JWT)
- **Email:** Nodemailer

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB (Local instance or MongoDB Atlas)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/Natours.git
   cd Natours
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Environment Variables:
   Create a `config.env` file in the root directory and add the following variables (refer to `config.env` if present):
   ```env
   NODE_ENV=development
   PORT=3000
   DATABASE=<your_mongodb_connection_string>
   DATABASE_PASSWORD=<your_mongodb_password>
   JWT_SECRET=<your_jwt_secret_key>
   JWT_EXPIRES_IN=90d
   JWT_COOKIE_EXPIRES_IN=90
   
   # Email Configuration (e.g., Mailtrap for development)
   EMAIL_USERNAME=<your_email_username>
   EMAIL_PASSWORD=<your_email_password>
   EMAIL_HOST=<your_email_host>
   EMAIL_PORT=<your_email_port>
   ```

### Running the App

- **Development Mode:**
  ```bash
  npm start
  ```
  The server will start using `nodemon` for automatic restarts.

- **Production Mode:**
  ```bash
  npm run start:prod
  ```

## 📁 Project Structure

```text
├── controllers/      # Route handlers (auth, tour, user, review, error)
├── dev-data/         # Sample data for testing and database seeding
├── models/           # Mongoose schemas and models
├── public/           # Static assets
├── routes/           # Express route definitions
├── utils/            # Utility classes and functions (e.g., Email, AppError)
├── app.js            # Express application configuration and middleware
├── server.js         # Entry point, server setup, and database connection
└── package.json      # Project metadata and dependencies
```

## 🔗 API Routes (Overview)

### Tours (`/api/v1/tours`)
- `GET /` - Get all tours
- `POST /` - Create a new tour
- `GET /:id` - Get a specific tour
- `PATCH /:id` - Update a tour
- `DELETE /:id` - Delete a tour
- `GET /top-5-cheap` - Get top 5 cheapest tours

### Users (`/api/v1/users`)
- `POST /signup` - Register a new user
- `POST /login` - Log in a user
- `POST /forgotPassword` - Send password reset email
- `PATCH /resetPassword/:token` - Reset password
- `PATCH /updateMyPassword` - Update current user's password
- `PATCH /updateMe` - Update user details

### Reviews (`/api/v1/reviews`)
- `GET /` - Get all reviews
- `POST /` - Create a review
- `GET /:id` - Get a specific review
- `PATCH /:id` - Update a review
- `DELETE /:id` - Delete a review

## 📄 License

This project is licensed under the ISC License.
