# SplitEasy

SplitEasy is a MERN-based expense management application that helps users manage group members, record shared expenses, and track balances.

## Features

- Add and remove group members
- Add new expenses
- View all expenses
- Edit existing expenses
- Delete expenses
- Select who paid for an expense
- Select participants sharing an expense
- Automatically calculate balances
- Store data in MongoDB Atlas
- Data persists after page refresh
- Loading and error handling for API requests

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- CORS
- dotenv

## Project Structure

```text
SplitEasy/
├── src/
│   ├── components/
│   ├── services/
│   ├── utils/
│   └── App.jsx
├── public/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SplitEasy
```

### 2. Frontend Setup

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

### 3. Backend Setup

Open a new terminal:

```bash
cd server
npm install
```

### 4. Environment Variables

Create a `.env` file inside the `server` folder.

Add the following:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Replace the MongoDB connection string with your own MongoDB Atlas URI.

**Important:** Never upload your actual `.env` file or MongoDB credentials to GitHub.

### 5. Start Backend

Inside the `server` folder, run:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

## API Endpoints

### People API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/people` | Get all people |
| POST | `/api/people` | Add a person |
| DELETE | `/api/people/:id` | Delete a person |

### Expenses API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Get all expenses |
| POST | `/api/expenses` | Add an expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

## Running the Project

You need two terminals:

**Terminal 1 — Frontend**

```bash
npm run dev
```

**Terminal 2 — Backend**

```bash
cd server
npm run dev
```

Open `http://localhost:5173` in your browser.

## Database

SplitEasy uses MongoDB Atlas to store people and expense records.

Data is retrieved from the backend API and remains available after refreshing the application.

## License

This project is developed as part of a learning and internship assignment.
