# 🍽️ ShareBite Server - Community Food Sharing Platform API

## 🚀 Project Purpose

**ShareBite Server** is the backend API for the ShareBite community food sharing and surplus reduction platform. Built with Node.js, Express, MongoDB, and Firebase Authentication, this robust RESTful API empowers users to donate, request, and manage surplus food, helping to reduce waste and support local communities.

#### **Live API URL**: [https://sharebite-server.vercel.app](https://sharebite-server.vercel.app)

#### **Live Frontend URL**: [https://flow-better.web.app/](https://flow-better.web.app/)

---

## 🌟 Key Features .

- 🍲 **Food Management**
  - Full CRUD operations for food items
  - Filter and search foods by name and expiry date
  - Food status management (available/requested)
  - Donor-based food ownership and management

- 🔐 **Authentication & Security**
  - Firebase Authentication integration
  - JWT token-based authorization for private routes
  - Protected endpoints for authenticated users
  - Environment variable protection for sensitive data

- 🛒 **Food Request System**
  - Request available foods
  - Track all requests made by a user
  - Prevent duplicate requests for the same food
  - Change food status to "requested" upon request

- 📊 **Advanced Filtering & Search**
  - Search foods by name (regex)
  - Sort foods by expiry date
  - Pagination support for large datasets

- 🛠️ **Server Configuration**
  - Firebase Admin SDK integration
  - MongoDB native driver
  - CORS enabled for cross-origin requests
  - Comprehensive error handling and validation

---

## 🔧 Used Technologies

| Package          | Purpose                         |
| ---------------- | ------------------------------- |
| `express`        | Web server framework            |
| `mongodb`        | MongoDB native driver           |
| `firebase-admin` | Firebase authentication service |
| `jsonwebtoken`   | JWT token management            |
| `cors`           | Cross-origin resource sharing   |
| `dotenv`         | Environment variable management |

---

## 📝 API Endpoints

### 🍲 Food Routes

| Method | Endpoint             | Description                        | Access    |
| ------ | -------------------- | ---------------------------------- | --------- |
| GET    | `/foods`             | Get all available foods            | Public    |
| POST   | `/foods`             | Add new food                       | Private   |
| GET    | `/foods/:id`         | Get food details by ID             | Public    |
| PUT    | `/foods/:id`         | Update food by ID                  | Private   |
| DELETE | `/foods/:id`         | Delete food by ID                  | Private   |
| GET    | `/my/foods`          | Get foods added by logged-in user  | Private   |

### 🛒 Request Routes

| Method | Endpoint             | Description                        | Access    |
| ------ | -------------------- | ---------------------------------- | --------- |
| POST   | `/requests`          | Request a food                     | Private   |
| GET    | `/my/requests`       | Get all requests by logged-in user | Private   |

### 👤 Auth & User Routes

| Method | Endpoint             | Description                        | Access    |
| ------ | -------------------- | ---------------------------------- | --------- |
| POST   | `/auth/register`     | Register a new user                | Public    |
| POST   | `/auth/login`        | Login user                         | Public    |
| GET    | `/auth/me`           | Get current user info              | Private   |
| GET    | `/users`             | Get all users (admin/testing)      | Private   |
| PUT    | `/users/:email`      | Update user profile                | Private   |

---

## 📊 Data Structure

### Food Document

```json
{
  "_id": "ObjectId",
  "name": "String",
  "image": "String",
  "quantity": "Number",
  "pickupLocation": "String",
  "expireDate": "Date",
  "additionalNotes": "String",
  "donor": {
    "name": "String",
    "email": "String",
    "photoURL": "String"
  },
  "status": "available" | "requested",
  "createdAt": "Date"
}
```

### Request Document

```json
{
  "_id": "ObjectId",
  "foodId": "ObjectId",
  "foodName": "String",
  "foodImage": "String",
  "donorEmail": "String",
  "donorName": "String",
  "requesterEmail": "String",
  "requesterName": "String",
  "requestDate": "Date",
  "pickupLocation": "String",
  "expireDate": "Date",
  "additionalNotes": "String"
}
```

### User Document

```json
{
  "_id": "ObjectId",
  "name": "String",
  "email": "String",
  "photoURL": "String",
  "password": "String (hashed)",
  "role": "user" | "admin"
}
```

---

## 🔐 Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/sharebite
JWT_SECRET=your_jwt_secret_key

# Firebase Admin SDK Configuration
TYPE=service_account
PROJECT_ID=your_project_id
PRIVATE_KEY_ID=your_private_key_id
PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
CLIENT_EMAIL=your_client_email
CLIENT_ID=your_client_id
AUTH_URI=https://accounts.google.com/o/oauth2/auth
TOKEN_URI=https://oauth2.googleapis.com/token
AUTH_PROVIDER_CERT_URL=https://www.googleapis.com/oauth2/v1/certs
CLIENT_CERT_URL=your_client_cert_url
UNIVERSE_DOMAIN=googleapis.com
```

---

## 📝 How to Run Locally

```bash
# Clone the repository
git clone https://github.com/yourusername/sharebite-server.git

# Navigate to project directory
cd sharebite-server

# Install dependencies
npm install

# Create environment file
touch .env

# Configure environment variables (see above section)
# Add all required Firebase and MongoDB credentials

# Start the development server
npm start
# or
node server.js
```

---

## 🚀 Deployment

### Prerequisites

- MongoDB Atlas account with database setup
- Firebase project with Authentication enabled
- Environment variables configured on hosting platform

### Vercel/Render Deployment

```bash
# Install Vercel CLI (if using Vercel)
npm install -g vercel

# Deploy to Vercel
vercel

# Or deploy to Render/Heroku as per their docs

# Set environment variables in dashboard
# Configure MongoDB and Firebase credentials
```

---

## 🔒 Security Features

- **Firebase Token Verification**: All protected routes verify Firebase ID tokens
- **JWT Authorization**: Private routes require valid JWT
- **User Authorization**: Users can only modify their own foods/requests
- **Environment Protection**: All sensitive data stored in environment variables

---

## 🎯 Assignment Requirements Fulfilled

- ✅ **Authentication**: Firebase authentication with JWT integration
- ✅ **CRUD Operations**: Complete food management system
- ✅ **Filtering & Search**: MongoDB-based filtering and search functionality
- ✅ **Private Routes**: Protected endpoints with token verification
- ✅ **User Management**: Track foods and requests per user
- ✅ **Data Validation**: Input sanitization and error handling
- ✅ **Responsive API**: RESTful design with proper status codes

---

## 📱 Frontend Integration

This API is designed to work with a React-based frontend featuring:

- Food creation and management interfaces
- User authentication with Firebase
- Food discovery with filtering and search
- Responsive design for mobile, tablet, and desktop
- Real-time updates and notifications

---

**Made with ❤️ for the community. Reduce food waste, share a bite!**

---

**Edit the repo links, API URLs, and any custom features as needed!**  
Let me know if you want a shorter version or want to add/change any section.