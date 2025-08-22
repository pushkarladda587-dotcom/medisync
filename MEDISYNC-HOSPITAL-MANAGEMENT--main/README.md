# Medisync - MERN Hospital Management System

A comprehensive Hospital Management System (HMS) built with the MERN stack (MongoDB, Express.js, React.js, Node.js). It features role-based dashboards for patients, doctors, and administrators, appointment booking, a symptom checker powered by the Google Gemini API, and administrative analytics.

## Features

-   **Role-Based Access Control:** Separate, secure dashboards for Patients, Doctors, and Admins.
-   **JWT Authentication:** Secure login and session management using JSON Web Tokens.
-   **Patient Dashboard:** Find approved doctors, book appointments, and use an AI-powered Symptom Checker.
-   **Doctor Dashboard:** View incoming appointment requests and approve or reject them.
-   **Admin Dashboard:** Monitor key statistics (total patients, doctors, appointments) and manage doctor registrations (approve pending accounts).
-   **Real-time Data:** The frontend is fully connected to the backend for live data, removing all mock data.
-   **AI Symptom Checker:** Integrated with the Google Gemini API to provide preliminary specialization suggestions based on user-described symptoms.

## Tech Stack

-   **Frontend:** React.js, React Router, Tailwind CSS
-   **Backend:** Node.js, Express.js
-   **Database:** MongoDB with Mongoose
-   **Authentication:** JWT, bcryptjs
-   **AI:** Google Gemini API (`@google/genai`)

---

## Prerequisites

Before you begin, ensure you have the following installed on your local machine:

-   [Node.js](https://nodejs.org/) (v18 or later recommended) and npm
-   [MongoDB](https://www.mongodb.com/try/download/community) (must be running locally)
-   A **Google Gemini API Key**. You can get one from [Google AI Studio](https://aistudio.google.com/app/apikey).

---

## Installation & Setup

Follow these steps to get the application running locally.

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <repository-directory>
```

### 2. Backend Setup

The backend server connects to MongoDB and provides the API for the frontend.

1.  **Navigate to the server directory:**
    ```bash
    cd server
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env` file in the `server` directory by copying the example file:
    ```bash
    cp .env.example .env
    ```
    Now, open `server/.env` and fill in the required values:
    -   `PORT`: The port for the backend server (e.g., 5001).
    -   `MONGO_URI`: Your local MongoDB connection string (e.g., `mongodb://127.0.0.1:27017/medisync`).
    -   `JWT_SECRET`: A long, random, secret string for signing tokens.

4.  **Seed the Database:**
    This command will populate your database with initial sample data (users, doctors, appointments) for testing.
    ```bash
    npm run seed
    ```

5.  **Start the Backend Server:**
    ```bash
    npm start
    ```
    The server should now be running on the port you specified (e.g., `http://localhost:5001`).

### 3. Frontend Setup

The frontend requires a Gemini API key to power the Symptom Checker.

1.  **Navigate back to the project root:**
    ```bash
    cd ..
    ```

2.  **Configure Environment Variables:**
    Create an `env.js` file in the root directory by copying the example:
    ```bash
    cp env.js.example env.js
    ```
    Open `env.js` and **replace** `'YOUR_GEMINI_API_KEY_HERE'` with your actual Google Gemini API key.

### 4. Running the Application

Once the backend server is running, you can open the frontend.

The simplest way is to use a live server extension in your code editor (like "Live Server" for VS Code). Right-click on the `index.html` file in the root directory and choose "Open with Live Server".

This will open the application in your browser, and it will be able to communicate with the backend API.

---

## Usage

After starting the application, you will be on the login page. You can log in using the sample accounts created by the database seeder.

-   **Patient Login:**
    -   **Email:** `john.doe@example.com`
    -   **Password:** `password123`

-   **Doctor Login:**
    -   **Email:** `sarah.smith@medisync.health`
    -   **Password:** `password123`

-   **Admin Login:**
    -   **Email:** `admin@medisync.health`
    -   **Password:** `password123`
