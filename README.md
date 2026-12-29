# 📚 Smart Study Planner

A full-stack web application designed to help students organize their academic activities, manage study schedules, track learning sessions, and improve productivity through an intuitive dashboard.

## 🚀 Project Overview

Smart Study Planner is a MERN stack application that provides students with a centralized platform to plan and manage their study activities. It helps users organize their learning schedules, monitor their study progress, and maintain a consistent study routine.

## ✨ Features

- **User Authentication** – Secure user registration and login.
- **Dashboard** – View and manage study activities in one place.
- **Study Session Management** – Create, organize, and manage study sessions.
- **Task Management** – Organize academic tasks and activities.
- **Progress Tracking** – Monitor study progress and productivity.
- **User Logout** – Securely log out of the application.
- **Responsive Interface** – User-friendly interface for convenient navigation.
- **Theme Support** – Light and dark mode options.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- React Router DOM

### Backend
- Node.js
- Express.js
- REST API
- JWT Authentication

### Database
- MongoDB
- Mongoose

### Development Tools
- Visual Studio Code
- Git and GitHub
- Postman
- MongoDB Atlas

## 📁 Project Structure

```text
Smart-Study-Planner/
│
├── client/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── server/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Smart-Study-Planner.git
cd Smart-Study-Planner
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Replace the placeholder values with your own MongoDB connection string and a secure JWT secret.

### 4. Start the Backend Server

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔐 Security

- Password-based user authentication.
- JWT-based authentication.
- Environment variables for sensitive configuration.
- Database credentials and secret keys are not stored in the public repository.

## 🌐 Deployment

The application is planned for deployment using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

Deployment links will be added after successful deployment.

## 🎯 Objective

The main objective of Smart Study Planner is to help students develop effective study habits, manage their academic workload efficiently, and improve their overall learning productivity through a simple digital platform.

