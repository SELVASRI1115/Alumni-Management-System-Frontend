# Alumni Management System - Frontend

## Project Overview

The Alumni Management System Frontend is a web application that provides an interactive user interface for alumni, students, and administrators. It allows users to manage alumni information, view profiles, connect with alumni, and access various alumni-related services.

This frontend application communicates with the backend REST API to perform all data operations.

---

## Features

- User Registration and Login
- Alumni Profile Management
- View Alumni Directory
- Search Alumni
- Dashboard Interface
- Responsive User Interface
- Integration with Backend APIs

---

## Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Bootstrap / Tailwind CSS (if used)
- Axios
- React Router DOM

---

## Project Structure

```
frontend/
│
├── public/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── assets/
│   ├── App.js
│   └── index.js
│
├── package.json
└── README.md
```

---

## Prerequisites

Before running the project, ensure the following are installed:

- Node.js
- npm

Check versions:

```bash
node -v
npm -v
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

---

## Running the Application

Start the development server:

```bash
npm start
```

The application will run at:

```
http://localhost:3000
```

---

## Building for Production

```bash
npm run build
```

The optimized build files will be generated in the build folder.

---

## Backend Integration

Configure the backend API URL inside the service or API configuration files.

Example:

```javascript
const BASE_URL = "http://localhost:8080";
```

Ensure the backend server is running before accessing frontend features.

---

## Future Enhancements

- Alumni Event Management
- Job Portal
- Alumni Networking Features
- Email Notifications
- Admin Analytics Dashboard

---

## Author

Developed as part of the Alumni Management System project.