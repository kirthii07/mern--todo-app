# MERN To-Do Application

A full-stack To-Do list application built using the MERN stack (MongoDB, Express.js, React.js, Node.js).

## 🚀 Features

- Create, read, update, and delete (CRUD) tasks.
- Keep track of completed and pending tasks.
- RESTful API backend built with Node.js and Express.
- Responsive and interactive frontend built with React.
- Database storage using MongoDB and Mongoose.

## 🛠️ Technology Stack

**Frontend:**
- [React.js](https://reactjs.org/)
- HTML, CSS

**Backend:**
- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/) (with Mongoose)
- CORS for cross-origin requests

## 📁 Project Structure

This project is divided into two main directories:
- `todo-frontend`: Contains the React.js frontend application.
- `to-do backend`: Contains the Node.js/Express REST API.

## 🏃‍♂️ Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/) installed and running locally, or a MongoDB Atlas URI.

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd "to-do backend"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root of the backend directory (if not present) and add your MongoDB connection string (and other necessary environment variables).
4. Start the server:
   ```bash
   node server.js
   ```
   *The backend should now be running on port 5000 (or whichever port is configured).*

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd todo-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
   *The frontend should now be running on `http://localhost:3000`.*

## 📝 License

This project is open-source and available under the [ISC License](LICENSE).
