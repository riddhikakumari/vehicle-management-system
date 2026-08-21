# Vehicle Management System

A modern, responsive **Vehicle Management System** built with **React + Vite**.  
The application allows users to register, search, edit, delete, filter, and manage vehicle records and their owners through a clean dashboard interface.

> **Storage:** This project is frontend-only and uses the browser's `localStorage` for persistent vehicle data. No backend or database server is required.

---

## Features

### Dashboard
- Total vehicle count
- Total unique owners
- Cars count
- Active/inactive vehicle statistics
- Vehicle-type statistics
- Recent vehicle information
- Responsive charts

### Vehicle Management
- View all registered vehicles
- Add a new vehicle
- Edit existing vehicle details
- Delete vehicles with confirmation
- View detailed vehicle information
- Detect duplicate vehicle numbers
- Search across:
  - Owner name
  - Phone number
  - Vehicle number
  - Address
- Filter by vehicle type
- Filter by active/inactive status
- Pagination

### Owner Management
- Owner profile pages
- View all vehicles belonging to an owner
- Display owner phone number and address
- View/edit vehicles from the owner profile

### CSV Data Management
- Export vehicle records to CSV
- Import vehicle records from CSV
- Automatically skip duplicate vehicle numbers during import
- CSV validation for required columns

### UI
- Responsive layout
- Sidebar navigation
- Mobile-friendly tables and forms
- Empty/no-result states
- Form validation
- Clean dashboard cards and charts

---

## Tech Stack

- **React 19**
- **Vite 8**
- **React Router**
- **Recharts**
- **Lucide React**
- **JavaScript (ES Modules)**
- **CSS**
- **Browser LocalStorage**

Vite 8 requires Node.js **20.19+ or 22.12+**.  
Official Vite documentation: https://vite.dev/guide/

---

## Requirements

Before running the project, install:

1. **Node.js 20.19+ or 22.12+**
2. **npm**
3. A modern web browser such as Chrome, Edge, Firefox, or Safari

Check your installed versions:

```bash
node --version
npm --version
```

---

## Installation

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with the URL of this repository.

For example:

```bash
git clone https://github.com/your-username/vehicle-management-system.git
```

### 2. Open the project folder

```bash
cd vehicle-management-system
```

### 3. Install dependencies

```bash
npm install
```

You do **not** need to manually install React, Vite, Recharts, React Router, or Lucide React. They are already listed in `package.json`.

### 4. Start the development server

```bash
npm run dev
```

Vite will display a local URL, normally similar to:

```text
http://localhost:5173/
```

Open that URL in your browser.

---

## Available Commands

### Start development server

```bash
npm run dev
```

### Create production build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Run ESLint

```bash
npm run lint
```

---

## Project Structure

```text
vehicle-management-system/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Confirmdialogue.jsx
│   │   ├── Navbar.jsx
│   │   ├── Ownercard.jsx
│   │   ├── Pagination.jsx
│   │   ├── Searchbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Statcard.jsx
│   │   ├── Vehiclecard.jsx
│   │   ├── vehicleform.jsx
│   │   └── Vehicletable.jsx
│   │
│   ├── data/
│   │   └── vehicles.json
│   │
│   ├── pages/
│   │   ├── AddVehicle.jsx
│   │   ├── Dashboard.jsx
│   │   ├── EditVehicle.jsx
│   │   ├── OwnerProfile.jsx
│   │   ├── VehicleDetails.jsx
│   │   └── Vehicles.jsx
│   │
│   ├── services/
│   │   ├── storageService.js
│   │   └── vehicleService.js
│   │
│   ├── utils/
│   │   ├── csvUtils.js
│   │   ├── exportimport.js
│   │   └── validation.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## How Data Storage Works

This project does not use MySQL, MongoDB, Firebase, or another external database.

Vehicle records are stored in the browser's:

```text
localStorage
```

using the storage key:

```text
vehicle_management_data
```

This means:

- Data remains after refreshing the page.
- Data is specific to the browser/device.
- Different browsers/devices have separate data.
- Cloning the GitHub repository does not copy another user's LocalStorage data.

---

## Initial Vehicle Data

The project contains an initial dataset at:

```text
src/data/vehicles.json
```

When the application starts for the first time, the initial data is loaded into LocalStorage.

After data has already been stored in LocalStorage, the application keeps the existing browser data instead of replacing it with the JSON dataset.

---

## Adding a Vehicle

Go to:

```text
Add Vehicle
```

Enter:

- Owner Name
- Phone Number
- Address
- Vehicle Type
- Vehicle Number
- Registration Date
- Status

The application validates the required fields before saving.

### Duplicate Vehicle Numbers

Vehicle numbers are checked case-insensitively.

For example:

```text
WB12AB1234
```

and

```text
wb12ab1234
```

are treated as the same vehicle number.

A duplicate vehicle number cannot be registered.

---

## CSV Import

The application supports importing vehicle records from a `.csv` file.

The CSV must contain these columns:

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

### Import behavior

During import:

- Invalid/missing CSV columns are rejected.
- Existing vehicle numbers are skipped.
- Duplicate vehicle numbers within the CSV are also skipped.
- New valid vehicles are added to the application.

---

## CSV Export

Click:

```text
Export CSV
```

The application downloads:

```text
vehicle_management_data.csv
```

The exported file contains the vehicle records currently available in the application.

---

## Resetting All Data

Because the application uses LocalStorage, you can reset the locally stored vehicle data from the browser.

### Option 1 — Browser DevTools

Open the application and press:

```text
F12
```

Then go to:

```text
Application
→ Local Storage
→ http://localhost:5173
```

Find:

```text
vehicle_management_data
```

Delete that entry and refresh the application.

### Option 2 — Browser Console

Open the browser console and run:

```javascript
localStorage.removeItem("vehicle_management_data");
location.reload();
```

The initial `vehicles.json` data will then be loaded again.

---

## Important GitHub Note

**Do not upload `node_modules`.**

The repository already contains a `.gitignore` that excludes:

```text
node_modules
dist
*.local
```

A person cloning the repository should run:

```bash
npm install
```

instead of receiving your `node_modules` folder.

The `package-lock.json` file should be committed because it helps reproduce the dependency installation.

---

## Troubleshooting

### `npm` is not recognized

Install Node.js and restart your terminal/VS Code.

Then check:

```bash
node --version
npm --version
```

### Node.js version is too old

Check:

```bash
node --version
```

For this Vite 8 project, use Node.js **20.19+ or 22.12+**.

### Blank page after installation

Run:

```bash
npm install
npm run dev
```

Then check the browser console with:

```text
F12 → Console
```

### Port 5173 is already in use

Vite may automatically choose another available port. Use the URL shown in the terminal.

### Imported CSV fails

Make sure the CSV contains exactly these required columns:

```text
Owner Name
Phone
Address
Vehicle Type
Vehicle Number
Registration Date
Status
```

---

## Production Build

To create a production build:

```bash
npm run build
```

The generated files will be placed in:

```text
dist/
```

You can preview the production build with:

```bash
npm run preview
```

---

## Future Enhancements

Possible future improvements include:

- Backend API
- MySQL/MongoDB database
- User authentication
- Role-based access
- Cloud data storage
- Vehicle document uploads
- Advanced reports
- PDF report generation
- Deployment to Vercel/Netlify
- Multi-user access

---

## Author

**Riddhika Kumari**

Vehicle Management System — React Frontend Project

---

## License

This project is intended for educational and project demonstration purposes.
