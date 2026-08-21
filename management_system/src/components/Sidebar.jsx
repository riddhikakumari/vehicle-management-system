import {
  LayoutDashboard,
  Car,
  PlusCircle,
  LogOut
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";


function Sidebar() {

  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const isAdmin = user?.role === "admin";


  const handleLogout = () => {

    logout();

    navigate("/login");

  };


  return (

    <aside className="sidebar">

      {/* LOGO */}

      <div className="sidebar-logo">

        <Car size={30} />

        <span>
          VehicleMS
        </span>

      </div>


      {/* MENU */}

      <nav className="sidebar-menu">


        {/* DASHBOARD */}

        <NavLink
          to={isAdmin ? "/" : "/user"}
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >

          <LayoutDashboard size={20} />

          <span>
            Dashboard
          </span>

        </NavLink>


        {/* VEHICLES */}

        <NavLink
          to="/vehicles"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >

          <Car size={20} />

          <span>
            Vehicles
          </span>

        </NavLink>


        {/* ADD VEHICLE — ADMIN ONLY */}

        {isAdmin && (

          <NavLink
            to="/add-vehicle"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >

            <PlusCircle size={20} />

            <span>
              Add Vehicle
            </span>

          </NavLink>

        )}


        {/* LOGOUT — BOTH ROLES */}

        <button
          type="button"
          className="sidebar-menu-item sidebar-logout"
          onClick={handleLogout}
        >

          <LogOut size={20} />

          <span>
            Logout
          </span>

        </button>


      </nav>

    </aside>

  );

}


export default Sidebar;