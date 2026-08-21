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


  const handleLogout = () => {

    logout();

    navigate("/login");

  };


  return (

    <div className="dashboard">

      {/* HEADER */}

      <div className="page-header dashboard-header">

        <div>

          <h1>
            Welcome, {user?.name}
          </h1>

          <p>
            View and search vehicle information
          </p>

        </div>


        <button
          className="dashboard-secondary-button"
          onClick={handleLogout}
        >

          <LogOut size={17} />

          Logout

        </button>

      </div>


      {/* STATISTICS */}

      <div className="stats-grid">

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


      {/* INFORMATION CARD */}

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


      {/* RECENT VEHICLES */}

      <div className="dashboard-card">

        <div className="dashboard-card-header">

          <div>

            <h2>
              Recently Registered Vehicles
            </h2>

            <p>
              Latest vehicle records
            </p>

          </div>

        </div>


        <div className="recent-vehicles-table">

          {vehicles.length > 0 ? (

            <table>

              <thead>

                <tr>

                  <th>
                    Owner
                  </th>

                  <th>
                    Vehicle Number
                  </th>

                  <th>
                    Type
                  </th>

                  <th>
                    Status
                  </th>

                  <th>
                    Action
                  </th>

                </tr>

              </thead>


              <tbody>

                {vehicles
                  .slice(0, 5)
                  .map((vehicle) => (

                    <tr
                      key={vehicle.id}
                    >

                      <td>
                        {vehicle.ownerName}
                      </td>

                      <td className="vehicle-number">
                        {vehicle.vehicleNumber}
                      </td>

                      <td>
                        {vehicle.vehicleType}
                      </td>

                      <td>

                        <span
                          className={`status ${vehicle.status.toLowerCase()}`}
                        >
                          {vehicle.status}
                        </span>

                      </td>

                      <td>

                        <button
                          className="view-button"
                          onClick={() =>
                            navigate(
                              `/vehicle/${vehicle.id}`
                            )
                          }
                        >
                          View
                        </button>

                      </td>

                    </tr>

                  ))}

              </tbody>

            </table>

          ) : (

            <div className="dashboard-empty">

              No vehicle records available.

            </div>

          )}

        </div>

      </div>

    </div>

  );

}

export default UserDashboard;