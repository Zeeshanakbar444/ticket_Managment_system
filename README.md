# 🎫 MERN Ticket System

A full-stack ticket management system built with MongoDB, Express, React, and Node.js (MERN Stack).

## ✨ Features

- **User Authentication** - JWT-based authentication with secure login/register
- **Role-Based Access Control** - User and Admin roles with different permissions
- **Ticket Management** - Create, view, and manage support tickets
- **Modern UI** - Built with Tailwind CSS and DaisyUI for a clean, responsive design
- **Status Tracking** - Track tickets as Pending, Answered, or Closed
- **Search & Filter** - Search tickets and filter by status
- **Pagination** - Efficient data loading with pagination

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React 18 (Vite)
- React Router v6
- Tailwind CSS
- DaisyUI
- Axios
- React Hot Toast

## 📁 Project Structure

```
ticket/
├── backend/
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── ticket.controller.js
│   ├── middleware/
│   │   └── auth.middleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Ticket.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── ticket.routes.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Layout.jsx
    │   │   ├── LoadingSpinner.jsx
    │   │   └── StatusBadge.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── TicketTable.jsx
    │   │   ├── TicketDetail.jsx
    │   │   └── CreateTicket.jsx
    │   ├── services/
    │   │   ├── api.js
    │   │   ├── auth.service.js
    │   │   └── ticket.service.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── .env
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (copy from `.env.example`):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ticket-system
   JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
   JWT_EXPIRE=7d
   NODE_ENV=development
   CLIENT_URL=http://localhost:5173
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:5173`

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| POST | `/api/auth/logout` | Logout user | Private |
| GET | `/api/auth/me` | Get current user | Private |

### Tickets
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/tickets` | Get all tickets | Private |
| GET | `/api/tickets/:id` | Get single ticket | Private |
| POST | `/api/tickets` | Create ticket | Private |
| PUT | `/api/tickets/:id` | Update ticket status | Admin |
| DELETE | `/api/tickets/:id` | Delete ticket | Admin |

## 👥 User Roles & Permissions

### User
- ✅ View own tickets
- ✅ Create new tickets
- ✅ View ticket status
- ❌ Cannot update ticket status

### Admin
- ✅ View all tickets
- ✅ Create new tickets
- ✅ Update ticket status (pending/answered/closed)
- ✅ Delete tickets

## 🎨 Status Colors

| Status | Color |
|--------|-------|
| Pending | 🟡 Yellow |
| Answered | 🟢 Green |
| Closed | 🔴 Red |

## 🔐 Authentication Flow

1. User registers → Redirected to Login page
2. User logs in → Redirected to Ticket Table
3. Invalid credentials → Option to register
4. Unauthorized access → Redirected to Login

## 📝 Ticket Schema

```javascript
{
  ticketNumber: Number,      // Auto-generated
  title: String,             // Required
  description: String,       // Required
  status: String,            // 'pending' | 'answered' | 'closed'
  tokenNumber: String,       // Auto-generated (TKT-YYYYMMDD-XXXX)
  seatNumber: String,        // Auto-generated (S-XXX)
  createdBy: ObjectId,       // Reference to User
  createdAt: Date,
  updatedAt: Date
}
```

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ticket-system
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 📦 Dependencies

### Backend
- express
- mongoose
- jsonwebtoken
- bcryptjs
- cors
- cookie-parser
- dotenv

### Frontend
- react
- react-dom
- react-router-dom
- axios
- react-hot-toast
- react-icons
- tailwindcss
- daisyui

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.
