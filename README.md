# Activity Creator System

A full-stack application for managing activities with real-time updates using React, TypeScript, Node.js, Express, Sequelize, MySQL, and Socket.IO.

---

## Table of Contents
- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Features](#features)
- [License](#license)

---

## Project Overview
This project allows users to register, login, and create activities. All activities are listed on a dashboard and updates appear in real-time using Socket.IO.

It consists of a backend built with Node.js + Express + TypeScript + Sequelize (MySQL) and a frontend built with React + TypeScript + Vite.

---

## Tech Stack
**Backend:**
- Node.js
- TypeScript
- Express
- Sequelize
- MySQL
- bcrypt
- jsonwebtoken
- express-validator
- Socket.IO

**Frontend:**
- React
- TypeScript
- Vite
- React Router DOM
- Socket.IO Client

---

## Backend Setup

### Requirements
- Node.js (>=18)
- MySQL (Database: `activity_management`)
- npm or yarn

### Installation
```bash
cd backend
npm install
```

### Database Setup
Create a MySQL database named `activity_management`. Update the DB connection settings in `database/index.ts` if necessary.

### Environment
Currently, the backend uses hardcoded secrets (`secret`) for JWT. For production, create a `.env` file and store secrets securely.

### Running Backend
```bash
npm run dev  # for development with tsx
npm run build # compile to JS
npm start     # run compiled backend
```

---

## Frontend Setup

### Requirements
- Node.js (>=18)
- npm or yarn

### Installation
```bash
cd frontend
npm install
```

### Development
Vite development server with HMR:
```bash
npm run dev
```
This runs the frontend locally and supports real-time updates via Socket.IO.

### Production Build
```bash
npm run build
```
This generates a `dist` folder which can be served by any static file server.

### Vite Configuration
For development:
```ts
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: true // allow all hosts for dev
  }
})
```

For production, this config is irrelevant because the build output is static.

---

## Running the Application
1. Start the backend:
```bash
cd backend
npm run dev
```
2. Start the frontend:
```bash
cd frontend
npm run dev
```
3. Open your browser at `http://localhost:5173`

You can register a user, login, create activities, and see updates in real-time.

---

## Project Structure

**Backend:**
```
backend/
├─ app.ts            # Express app setup
├─ server.ts         # HTTP + Socket.IO server
├─ database/         # Sequelize models & DB connection
├─ routes/           # All routes/controllers
├─ services/         # Business logic
├─ middlewares/      # Auth, validation, error handling
├─ validation_rules/ # Validation rules for requests
├─ utils/            # Password hashing, JWT utils
└─ dto/              # DTOs for requests
```

**Frontend:**
```
frontend/
├─ src/
│  ├─ App.tsx          # Main router
│  ├─ pages/           # Dashboard, Login, Registration, CreateActivity
│  ├─ components/      # ProtectedRoute
│  ├─ socket.ts         # Socket.IO client
│  └─ index.tsx         # Entry point
├─ public/
└─ vite.config.ts      # Vite configuration
```

---

## Features
- **User Registration & Login**: Secure authentication with hashed passwords and JWT tokens.
- **Dashboard**: View all activities in a table.
- **Create Activity**: Submit new activities; data is validated.
- **Real-time Updates**: Socket.IO updates dashboard automatically when activities are created.
- **Protected Routes**: Only logged-in users can access the dashboard and activity creation page.

---

## License
MIT License

