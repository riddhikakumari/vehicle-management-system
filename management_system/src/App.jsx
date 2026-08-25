import ProtectedRoute from "./routes/ProtectedRoute";
import {
  getVehicles
} from "./services/vehicleService";

import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import UserDashboard from "./pages/UserDashboard";
import Vehicles from "./pages/Vehicles";
import AddVehicle from "./pages/AddVehicle";
import VehicleDetails from "./pages/VehicleDetails";
import EditVehicle from "./pages/EditVehicle";
import OwnerProfile from "./pages/OwnerProfile";
import Login from "./pages/Login";


// =========================================================
// BACKEND API URL
// =========================================================

const API_URL = "http://localhost:5000/api";


// =========================================================
// APP LAYOUT
// =========================================================

function AppLayout({ children }) {

  const location = useLocation();

  const isLoginPage =
    location.pathname === "/login";


  // =======================================================
  // LOGIN PAGE
  // No Sidebar
  // No Navbar
  // =======================================================

  if (isLoginPage) {

    return children;

  }


  // =======================================================
  // NORMAL APPLICATION
  // Sidebar + Navbar
  // =======================================================

  return (

    <div className="app">

      {/* SIDEBAR */}

      <Sidebar />


      {/* MAIN AREA */}

      <div className="main">

        {/* NAVBAR */}

        <Navbar />


        {/* PAGE CONTENT */}

        <main className="content">

          {children}

        </main>

      </div>

    </div>

  );

}


// =========================================================
// MAIN APP
// =========================================================

function App() {

  const [vehicles, setVehicles] =
    useState([]);


  const [loadingVehicles, setLoadingVehicles] =
    useState(true);


  const [vehicleError, setVehicleError] =
    useState("");


  // =======================================================
  // LOAD VEHICLES FROM BACKEND
  // =======================================================

  const loadVehicles = async () => {

  try {

    setLoadingVehicles(true);
    setVehicleError("");

    const data =
      await getVehicles();

    setVehicles(
      Array.isArray(data)
        ? data
        : []
    );

  }

  catch (error) {

    console.error(
      "Vehicle API error:",
      error
    );

    setVehicleError(
      error.message ||
      "Unable to connect to backend."
    );

  }

  finally {

    setLoadingVehicles(false);

  }

};

  // =======================================================
  // LOAD DATA WHEN APP STARTS
  // =======================================================

  useEffect(() => {

    loadVehicles();

  }, []);


  // =======================================================
  // VEHICLE ADDED
  // =======================================================

  const handleVehicleAdded = (
    updatedVehicles
  ) => {

    // -----------------------------------------------------
    // If a component sends a function
    // -----------------------------------------------------

    if (
      typeof updatedVehicles ===
      "function"
    ) {

      setVehicles(
        updatedVehicles
      );

      return;

    }


    // -----------------------------------------------------
    // If a component sends an array
    // -----------------------------------------------------

    if (
      Array.isArray(updatedVehicles)
    ) {

      setVehicles(
        updatedVehicles
      );

      return;

    }


    // -----------------------------------------------------
    // Otherwise reload from backend
    // -----------------------------------------------------

    loadVehicles();

  };


  // =======================================================
  // VEHICLE UPDATED
  // =======================================================

  const handleVehicleUpdated = () => {

    loadVehicles();

  };


  // =======================================================
  // VEHICLE DELETED
  // =======================================================

  const handleVehicleDeleted = () => {

    loadVehicles();

  };


  // =======================================================
  // ROUTER
  // =======================================================

  return (

    <BrowserRouter>

      <AppLayout>

        {/* =================================================
            LOGIN
        ================================================= */}

        <Routes>

          <Route
            path="/login"
            element={
              <Login />
            }
          />


          {/* =================================================
              BACKEND LOADING / ERROR
              
              IMPORTANT:
              Login is kept outside this condition.
          ================================================= */}

          <Route
            path="*"
            element={

              loadingVehicles ? (

                <div className="loading-page">

                  <h2>
                    Loading vehicle data...
                  </h2>

                  <p>
                    Connecting to backend server.
                  </p>

                </div>

              ) : vehicleError ? (

                <div className="loading-page">

                  <h2>
                    Unable to connect to backend
                  </h2>

                  <p>
                    {vehicleError}
                  </p>


                  <button
                    onClick={loadVehicles}
                    className="view-button"
                  >

                    Retry

                  </button>

                </div>

              ) : (

                <ApplicationRoutes
                  vehicles={vehicles}
                  setVehicles={setVehicles}
                  handleVehicleAdded={
                    handleVehicleAdded
                  }
                  handleVehicleUpdated={
                    handleVehicleUpdated
                  }
                  handleVehicleDeleted={
                    handleVehicleDeleted
                  }
                />

              )

            }
          />

        </Routes>

      </AppLayout>

    </BrowserRouter>

  );

}


// =========================================================
// APPLICATION ROUTES
// =========================================================

function ApplicationRoutes({

  vehicles,

  handleVehicleAdded,

  handleVehicleUpdated,

  handleVehicleDeleted,

  setVehicles

}) {

  return (

    <Routes>


      {/* ===================================================
          ADMIN DASHBOARD
      =================================================== */}

      <Route
        path="/"
        element={

          <ProtectedRoute
            allowedRoles={[
              "admin"
            ]}
          >

            <Dashboard
              vehicles={vehicles}
            />

          </ProtectedRoute>

        }
      />


      {/* ===================================================
          USER DASHBOARD
      =================================================== */}

      <Route
        path="/user"
        element={

          <ProtectedRoute
            allowedRoles={[
              "user"
            ]}
          >

            <UserDashboard
              vehicles={vehicles}
            />

          </ProtectedRoute>

        }
      />


      {/* ===================================================
          VEHICLES
          ADMIN + USER
      =================================================== */}

      <Route
        path="/vehicles"
        element={

          <ProtectedRoute
            allowedRoles={[
              "admin",
              "user"
            ]}
          >

            <Vehicles
              vehicles={vehicles}
              onVehiclesChange={setVehicles}
            />

          </ProtectedRoute>

        }
      />


      {/* ===================================================
          ADD VEHICLE
          ADMIN ONLY
      =================================================== */}

      <Route
        path="/add-vehicle"
        element={

          <ProtectedRoute
            allowedRoles={[
              "admin"
            ]}
          >

            <AddVehicle
              onVehicleAdded={
                handleVehicleAdded
              }
            />

          </ProtectedRoute>

        }
      />


      {/* ===================================================
          VEHICLE DETAILS
          ADMIN + USER
      =================================================== */}

      <Route
        path="/vehicle/:id"
        element={

          <ProtectedRoute
            allowedRoles={[
              "admin",
              "user"
            ]}
          >

            <VehicleDetails
              vehicles={vehicles}
              setVehicles={setVehicles}
              onVehicleDeleted={
                handleVehicleDeleted
              }
            />

          </ProtectedRoute>

        }
      />


      {/* ===================================================
          EDIT VEHICLE
          ADMIN ONLY
      =================================================== */}

      <Route
        path="/edit-vehicle/:id"
        element={

          <ProtectedRoute
            allowedRoles={[
              "admin"
            ]}
          >

            <EditVehicle
              vehicles={vehicles}
              setVehicles={setVehicles}
              onVehicleUpdated={
                handleVehicleUpdated
              }
            />

          </ProtectedRoute>

        }
      />


      {/* ===================================================
          OWNER PROFILE
          ADMIN + USER
      =================================================== */}

      <Route
        path="/owner/:owner"
        element={

          <ProtectedRoute
            allowedRoles={[
              "admin",
              "user"
            ]}
          >

            <OwnerProfile
              vehicles={vehicles}
            />

          </ProtectedRoute>

        }
      />


    </Routes>

  );

}


export default App;