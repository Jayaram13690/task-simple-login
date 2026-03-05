# Full-Stack Authentication App

This is a full-stack web application featuring a secure user authentication flow (Login/Logout). It consists of a React frontend built with Vite and TypeScript, and a backend powered by Node.js and Express.

## 🚀 Technologies Used

### Frontend
* **React 19** - UI Library
* **TypeScript** - Static typing
* **Vite** - Lightning-fast build tool and development server
* **CSS** - Styling

### Backend
* **Node.js & Express** - Server framework
* **CORS & Body-Parser** - Middleware for cross-origin requests and JSON parsing

---

## 📂 Project Structure

```text
Task/
├── backend/          # Node.js + Express server
│   ├── index.js      # Main server entry point
│   └── package.json  # Backend dependencies
├── frontend/         # React + Vite client
│   ├── src/          # React components (App, Login, Welcome, etc.)
│   ├── public/       # Static assets
│   ├── tsconfig.json # TypeScript configuration
│   └── package.json  # Frontend dependencies
└── .gitignore        # Git ignore rules
```

---

## 🛠️ Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites
* [Node.js](https://nodejs.org/) (v16 or higher recommended)
* npm (comes with Node.js)

### 1. Start the Backend Server

Open your terminal and navigate to the backend directory:

```bash
cd backend
```

Install the required dependencies:

```bash
npm install
```

Start the Express server:

```bash
npm start
```
The server will start running (usually on `http://localhost:3000` or the port specified in your `index.js`).

### 2. Start the Frontend Development Server

Open a **new terminal window/tab** and navigate to the frontend directory:

```bash
cd frontend
```

Install the frontend dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend will typically be accessible at `http://localhost:5173`. Open this URL in your browser to view the app!

---

## ✨ Features

* **User Authentication:** Simple and secure login flow.
* **Protected Views:** Users are redirected to a personalized `Welcome` page upon successful login.
* **Logout Functionality:** Users can safely sign out, clearing their active session data and returning to the login screen.
* **Modern Tooling:** Built using the latest fast-refresh capabilities offered by React 19 + Vite.

---

## 📜 Available Scripts

### In the `frontend` directory:
* `npm run dev` - Starts the Vite development server.
* `npm run build` - Compiles TypeScript and builds the app for production.
* `npm run preview` - Boots up a local web server to preview the production build.

### In the `backend` directory:
* `npm start` - Runs the Node.js backend server.
