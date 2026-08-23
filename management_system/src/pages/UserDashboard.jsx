import { useNavigate } from "react-router-dom";

import {
  Car,
  Search,
  User,
  LogOut,
  ArrowRight
} from "lucide-react";

import { useAuth } from "../context/AuthContext";


function UserDashboard({ vehicles }) {

  const navigate = useNavigate();

  const { user, logout } = useAuth();


  // =========================================================
  // LOGOUT
  // =========================================================

  const handleLogout = () => {

    logout();

    navigate("/login");

  };


  // =========================================================
  // UI
  // =========================================================

  return (

    <div className="dashboard">


      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="page-header dashboard-header">

        <div>

          <h1>
            Welcome, {user?.name}
          </h1>

          <p>
            View and search vehicle information
          </p>

        </div>


        {/* LOGOUT */}

        <button
          className="dashboard-secondary-button"
          onClick={handleLogout}
        >

          <LogOut size={17} />

          Logout

        </button>

      </div>



      {/* =====================================================
          STATISTICS
      ===================================================== */}

      <div className="stats-grid">


        {/* TOTAL VEHICLES */}

        <div className="stat-card">

          <div>

            <span>
              Total Vehicles
            </span>

            <strong>
              {vehicles.length}
            </strong>

          </div>

          <Car size={25} />

        </div>



        {/* ACCOUNT TYPE */}

        <div className="stat-card">

          <div>

            <span>
              Account Type
            </span>

            <strong>
              User
            </strong>

          </div>

          <User size={25} />

        </div>

      </div>



      {/* =====================================================
          VEHICLE INFORMATION
      ===================================================== */}

      <div className="dashboard-card">

        <div className="dashboard-card-header">

          <div>

            <h2>
              Vehicle Information
            </h2>

            <p>
              Search and view registered vehicles
            </p>

          </div>

        </div>



        {/* SEARCH VEHICLES */}

        <div className="dashboard-quick-actions">

          <button
            onClick={() =>
              navigate("/vehicles")
            }
          >

            <Search size={20} />

            <div>

              <strong>
                Search Vehicles
              </strong>

              <span>
                Find registered vehicle information
              </span>

            </div>

            <ArrowRight size={18} />

          </button>

        </div>

      </div>


    </div>

  );

}


export default UserDashboard;