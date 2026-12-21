# Expense Tracker

## Project Overview
Expense Tracker is a MERN stack web application that helps users manage their daily expenses. Users can add, view, edit, delete, and categorize their expenses.

## Technologies Used
- **Frontend:** React.js, HTML, CSS, JavaScript, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **ODM:** Mongoose

## Features
- Add new expenses.
- View all expenses.
- Edit existing expenses.
- Delete expenses.
- Categorize expenses.
- View total expenses.
- Validate required fields.
- Prevent zero or negative amounts.

## Project Structure
```text
client/
├── src/
│   ├── components/
│   │   ├── ExpenseForm.jsx
│   │   └── ExpenseList.jsx
│   ├── pages/
│   │   └── Home.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
└── package.json

server/
├── models/
│   └── Expense.js
├── routes/
│   └── expenseRoutes.js
└── server.js
```

## Installation and Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Aishwarya1026/expense-tracker.git
cd expense-tracker
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file inside the server folder:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expense_tracker
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup
Open another terminal:
```bash
cd client
npm install
npm run dev
```

Frontend URL: http://localhost:5173

Backend URL: http://localhost:5000

Make sure MongoDB is running before starting the backend.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/expenses | Get all expenses |
| POST | /api/expenses | Add an expense |
| PUT | /api/expenses/:id | Update an expense |
| DELETE | /api/expenses/:id | Delete an expense |

## GitHub Repository
https://github.com/Aishwarya1026/expense-tracker

## Author
Aishwarya Anjutagi