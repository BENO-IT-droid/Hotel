# Grand Luxe Hotel — MERN Stack

Full-stack hotel management system built with MongoDB, Express, React, and Node.js.

---

## Quick Start

### 1. Start MongoDB
Make sure MongoDB is running locally:
```bash
mongod
```

### 2. Seed the database
```bash
cd backend
npm run seed
```

### 3. Start the backend
```bash
cd backend
npm run dev
```
Runs on **http://localhost:5000**

### 4. Start the frontend (new terminal)
```bash
cd frontend
npm run dev
```
Runs on **http://localhost:3000**

---

## Login Credentials (after seeding)

| Role  | Email                  | Password  |
|-------|------------------------|-----------|
| Admin | admin@grandluxe.com    | admin123  |
| User  | john@example.com       | user123   |

---

## Features

### Guest / Public
- Browse rooms with filters (type, price, availability)
- Browse restaurant tables with filters (location, availability)
- View room and table details
- Register & login

### Logged-in Users
- Book rooms (select check-in/check-out, guests, special requests)
- Reserve tables (select date, time slot, guests)
- View and manage own reservations
- Cancel pending reservations
- Edit profile and change password

### Admin Panel (`/admin`)
- **Dashboard** — stats cards (rooms, tables, reservations, users), revenue, monthly bar chart, recent reservations table
- **Rooms** — create, edit, delete rooms with full details
- **Tables** — create, edit, delete restaurant tables
- **Reservations** — view all reservations, filter by status/type, change status (pending → confirmed → completed / cancelled)
- **Users** — view all users, edit roles, delete accounts

---

## Project Structure

```
hotel-management/
├── backend/
│   ├── controllers/      # Business logic
│   ├── middleware/        # JWT auth middleware
│   ├── models/            # Mongoose schemas
│   ├── routes/            # Express routes
│   ├── seed.js            # Database seeder
│   ├── server.js          # Entry point
│   └── .env               # Environment variables
└── frontend/
    └── src/
        ├── components/    # Navbar, Footer, Cards, Modal, etc.
        ├── context/       # AuthContext
        ├── pages/         # All pages
        └── utils/         # Axios instance
```

---

## API Endpoints

| Method | Endpoint                        | Auth     | Description              |
|--------|---------------------------------|----------|--------------------------|
| POST   | /api/auth/register              | Public   | Register user            |
| POST   | /api/auth/login                 | Public   | Login                    |
| GET    | /api/auth/me                    | User     | Get current user         |
| GET    | /api/rooms                      | Public   | List rooms (filterable)  |
| GET    | /api/rooms/:id                  | Public   | Get room details         |
| POST   | /api/rooms                      | Admin    | Create room              |
| PUT    | /api/rooms/:id                  | Admin    | Update room              |
| DELETE | /api/rooms/:id                  | Admin    | Delete room              |
| GET    | /api/tables                     | Public   | List tables              |
| POST   | /api/tables                     | Admin    | Create table             |
| PUT    | /api/tables/:id                 | Admin    | Update table             |
| DELETE | /api/tables/:id                 | Admin    | Delete table             |
| POST   | /api/reservations               | User     | Create reservation       |
| GET    | /api/reservations/my            | User     | My reservations          |
| GET    | /api/reservations               | Admin    | All reservations         |
| PUT    | /api/reservations/:id/status    | Admin    | Update status            |
| DELETE | /api/reservations/:id           | User     | Cancel reservation       |
| GET    | /api/users                      | Admin    | All users                |
| PUT    | /api/users/:id                  | User     | Update user              |
| DELETE | /api/users/:id                  | Admin    | Delete user              |
| GET    | /api/dashboard/stats            | Admin    | Dashboard statistics     |
# Hotel
