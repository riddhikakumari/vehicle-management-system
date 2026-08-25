# Vehicle Management System

A full-stack Vehicle Management System built with React and Node.js. It provides a simple dashboard for managing vehicles and owners, with search, filtering, authentication, CSV import/export, and role-based access.

## Features

### Dashboard

* Total vehicles
* Total owners
* Cars and other vehicle types
* Active/inactive vehicle statistics
* Vehicle type statistics
* Recent vehicle records
* Responsive charts

### Vehicle Management

* Add vehicles
* Edit vehicle details
* Delete vehicles with confirmation
* View complete vehicle details
* Search by:

  * Owner name
  * Phone number
  * Vehicle number
  * Address
* Filter by vehicle type and status
* Pagination
* Duplicate vehicle number checking

### Owner Management

* View owner profiles
* See all vehicles belonging to an owner
* View owner contact information
* Add and edit vehicles from the owner profile

### Authentication

* User login and registration
* Protected routes
* Authentication middleware
* Role-based access

### CSV Management

* Import vehicle records from CSV
* Export vehicle records to CSV
* Skip duplicate vehicle numbers during import
* Validate required CSV fields

### UI

* Responsive dashboard
* Sidebar navigation
* Mobile-friendly pages
* Form validation
* Search and filter controls
* Empty and no-result states
* Confirmation dialogs

---

## Tech Stack

### Frontend

* React
* Vite
* React Router
* Recharts
* Lucide React
* JavaScript
* CSS

### Backend

* Node.js
* Express.js
* REST API
* Authentication middleware

### Data Storage

* JSON files for the current backend data storage

---

## Project Structure

```text
vehicle-management-system/
│
├── management_system/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── controllers/
│   ├── data/
│   ├── middleware/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

---

## Requirements

Before running the project, make sure you have:

* Node.js installed
* npm installed
* A modern browser such as Chrome, Edge, or Firefox

Check your versions:

```bash
node --version
npm --version
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/riddhikakumari/vehicle-management-system.git
```

### 2. Open the project

```bash
cd vehicle-management-system
```

The project contains two parts:

```text
management_system/   → Frontend
backend/              → Backend
```

---

## Run the Frontend

Open a terminal inside the frontend folder:

```bash
cd management_system
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will show the local URL in the terminal, usually:

```text
http://localhost:5173
```

---

## Run the Backend

Open another terminal and go to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start the backend server:

```bash
node server.js
```

The backend will start on the port configured in `server.js`.

---

## Backend Structure

The backend is organized into separate parts:

```text
backend/
│
├── controllers/
│   ├── authController.js
│   └── vehicleController.js
│
├── data/
│   ├── users.json
│   └── vehicles.json
│
├── middleware/
│   └── authMiddleware.js
│
├── routes/
│   ├── authRoutes.js
│   └── vehicleRoutes.js
│
├── package.json
└── server.js
```

* **controllers** — handles application logic
* **routes** — defines API endpoints
* **middleware** — handles authentication and protected routes
* **data** — stores the current user and vehicle data
* **server.js** — starts the Express server

---

## Vehicle Data

Vehicle records contain information such as:

* Owner name
* Phone number
* Address
* Vehicle type
* Vehicle number
* Registration date
* Status

Vehicle numbers are checked without considering letter case. For example:

```text
WB12AB1234
wb12ab1234
```

are treated as the same vehicle number.

---

## CSV Import

The application supports importing vehicle data from CSV files.

Required columns:

```text
Owner Name
Phone
Address
Vehicle Type
Vehicle Number
Registration Date
Status
```

Example:

```csv
Owner Name,Phone,Address,Vehicle Type,Vehicle Number,Registration Date,Status
Riddhika Kumari,9876543210,Kolkata,Car,WB12AB1234,2026-01-15,Active
Rahul Das,9876543211,Durgapur,Bike,WB20CD5678,2026-02-10,Active
```

During import:

* Required columns are checked
* Invalid records are rejected
* Existing vehicle numbers are skipped
* Duplicate vehicle numbers inside the CSV are skipped
* Valid new records are added

---

## CSV Export

Click **Export CSV** from the Vehicles page to download the current vehicle records.

The exported file contains the vehicle information available in the system.

---

## Development Commands

### Frontend

```bash
npm run dev
```

Build the frontend:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

### Backend

```bash
node server.js
```

---

## Important Note

Do not upload `node_modules` to GitHub.

The repository already contains a `.gitignore` to prevent unnecessary files from being committed.

After cloning the project, run:

```bash
npm install
```

inside both the `management_system` and `backend` folders.

---

## Troubleshooting

### `npm` is not recognized

Install Node.js and restart your terminal or VS Code.

Then check:

```bash
node --version
npm --version
```

### Frontend is not starting

Make sure you are inside:

```text
management_system/
```

Then run:

```bash
npm install
npm run dev
```

### Backend is not starting

Make sure you are inside:

```text
backend/
```

Then run:

```bash
npm install
node server.js
```

### Port already in use

If the selected port is already being used, change the port or stop the process using it.

---

## Future Improvements

Some possible improvements for the project:

* MySQL or MongoDB database
* Cloud deployment
* Vehicle document uploads
* PDF reports
* Advanced analytics
* Email notifications
* Multi-user management
* Cloud data storage

---

## Author

**Riddhika Kumari**

Vehicle Management System — Full-Stack Project

---

## License

This project was developed for educational and project demonstration purposes.
