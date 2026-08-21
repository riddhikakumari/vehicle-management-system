import ProtectedRoute from "./routes/ProtectedRoute";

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

import initialVehicles from "./data/vehicles.json";

import {
  initializeVehicles
} from "./services/vehicleService";


// =========================================================
// APP LAYOUT
// Controls Sidebar + Navbar visibility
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
  // NORMAL APPLICATION LAYOUT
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

  const [vehicles, setVehicles] = useState([]);


  // =======================================================
  // INITIALIZE VEHICLE DATA
  // =======================================================

  useEffect(() => {

    const data =
      initializeVehicles(initialVehicles);

    setVehicles(data);

  }, []);


  // =======================================================
  // ROUTER
  // =======================================================

  return (

    <BrowserRouter>

      <AppLayout>

        <Routes>


          {/* =================================================
              LOGIN
          ================================================= */}

          <Route
            path="/login"
            element={
              <Login />
            }
          />


          {/* =================================================
              ADMIN DASHBOARD
              ADMIN ONLY
          ================================================= */}

          <Route
            path="/"
            element={

              <ProtectedRoute
                allowedRoles={["admin"]}
              >

                <Dashboard
                  vehicles={vehicles}
                />

              </ProtectedRoute>

            }
          />


          {/* =================================================
              USER DASHBOARD
              USER ONLY
          ================================================= */}

          <Route
            path="/user"
            element={

              <ProtectedRoute
                allowedRoles={["user"]}
              >

                <UserDashboard
                  vehicles={vehicles}
                />

              </ProtectedRoute>

            }
          />


          {/* =================================================
              VEHICLES
              ADMIN + USER
          ================================================= */}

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
                />

              </ProtectedRoute>

            }
          />


          {/* =================================================
              ADD VEHICLE
              ADMIN ONLY
          ================================================= */}

          <Route
            path="/add-vehicle"
            element={

              <ProtectedRoute
                allowedRoles={["admin"]}
              >

                <AddVehicle
                  onVehicleAdded={
                    setVehicles
                  }
                />

              </ProtectedRoute>

            }
          />


          {/* =================================================
              VEHICLE DETAILS
              ADMIN + USER
          ================================================= */}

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
                />

              </ProtectedRoute>

            }
          />


          {/* =================================================
              EDIT VEHICLE
              ADMIN ONLY
          ================================================= */}

          <Route
            path="/edit-vehicle/:id"
            element={

              <ProtectedRoute
                allowedRoles={["admin"]}
              >

                <EditVehicle
                  vehicles={vehicles}
                />

              </ProtectedRoute>

            }
          />


          {/* =================================================
              OWNER PROFILE
              ADMIN + USER
          ================================================= */}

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

      </AppLayout>

    </BrowserRouter>

  );

}


export default App;