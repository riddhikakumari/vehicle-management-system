import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

import {
  Car,
  Users,
  Activity,
  Plus,
  Search,
  ArrowRight
} from "lucide-react";


// =========================================================
// ADMIN DASHBOARD
// =========================================================

function Dashboard({ vehicles = [] }) {

  const navigate = useNavigate();


  // =========================================================
  // CALCULATE STATISTICS FROM BACKEND VEHICLES
  // =========================================================

  const statistics = useMemo(() => {

    const totalVehicles =
      vehicles.length;


    // -------------------------------------------------------
    // UNIQUE OWNERS
    // -------------------------------------------------------

    const ownerNames =
      vehicles
        .map(
          (vehicle) =>
            String(
              vehicle.ownerName || ""
            )
              .trim()
              .toLowerCase()
        )
        .filter(Boolean);


    const totalOwners =
      new Set(ownerNames).size;


    // -------------------------------------------------------
    // VEHICLE TYPES
    // -------------------------------------------------------

    const cars =
      vehicles.filter(
        (vehicle) =>
          String(
            vehicle.vehicleType || ""
          )
            .trim()
            .toLowerCase() === "car"
      ).length;


    const bikes =
      vehicles.filter(
        (vehicle) =>
          String(
            vehicle.vehicleType || ""
          )
            .trim()
            .toLowerCase() === "bike"
      ).length;


    const scooters =
      vehicles.filter(
        (vehicle) =>
          String(
            vehicle.vehicleType || ""
          )
            .trim()
            .toLowerCase() === "scooter"
      ).length;


    const autos =
      vehicles.filter(
        (vehicle) =>
          String(
            vehicle.vehicleType || ""
          )
            .trim()
            .toLowerCase() === "auto"
      ).length;


    const trucks =
      vehicles.filter(
        (vehicle) =>
          String(
            vehicle.vehicleType || ""
          )
            .trim()
            .toLowerCase() === "truck"
      ).length;


    const buses =
      vehicles.filter(
        (vehicle) =>
          String(
            vehicle.vehicleType || ""
          )
            .trim()
            .toLowerCase() === "bus"
      ).length;


    const vans =
      vehicles.filter(
        (vehicle) =>
          String(
            vehicle.vehicleType || ""
          )
            .trim()
            .toLowerCase() === "van"
      ).length;


    // -------------------------------------------------------
    // STATUS
    // -------------------------------------------------------

    const activeVehicles =
      vehicles.filter(
        (vehicle) =>
          String(
            vehicle.status || ""
          )
            .trim()
            .toLowerCase() === "active"
      ).length;


    const inactiveVehicles =
      vehicles.filter(
        (vehicle) =>
          String(
            vehicle.status || ""
          )
            .trim()
            .toLowerCase() === "inactive"
      ).length;


    return {

      totalVehicles,

      totalOwners,

      cars,

      bikes,

      scooters,

      autos,

      trucks,

      buses,

      vans,

      activeVehicles,

      inactiveVehicles

    };

  }, [vehicles]);


  // =========================================================
  // RECENT VEHICLES
  // =========================================================

  const recentVehicles =
    [...vehicles]
      .sort((a, b) => {

        const dateA =
          new Date(
            a.registrationDate || 0
          ).getTime();

        const dateB =
          new Date(
            b.registrationDate || 0
          ).getTime();

        return dateB - dateA;

      })
      .slice(0, 5);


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
            Dashboard
          </h1>

          <p>
            Overview of your vehicle management system
          </p>

        </div>


        <button
          className="add-vehicle-button"
          onClick={() =>
            navigate("/add-vehicle")
          }
        >

          <Plus size={17} />

          Add Vehicle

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
              {statistics.totalVehicles}
            </strong>

          </div>

          <Car size={25} />

        </div>


        {/* TOTAL OWNERS */}

        <div className="stat-card">

          <div>

            <span>
              Total Owners
            </span>

            <strong>
              {statistics.totalOwners}
            </strong>

          </div>

          <Users size={25} />

        </div>


        {/* CARS */}

        <div className="stat-card">

          <div>

            <span>
              Cars
            </span>

            <strong>
              {statistics.cars}
            </strong>

          </div>

          <Car size={25} />

        </div>


        {/* ACTIVE VEHICLES */}

        <div className="stat-card">

          <div>

            <span>
              Active Vehicles
            </span>

            <strong>
              {statistics.activeVehicles}
            </strong>

          </div>

          <Activity size={25} />

        </div>

      </div>


      {/* =====================================================
          VEHICLE TYPE SUMMARY
      ===================================================== */}

      <div className="dashboard-card">

        <div className="dashboard-card-header">

          <div>

            <h2>
              Vehicle Overview
            </h2>

            <p>
              Vehicle distribution by type
            </p>

          </div>

        </div>


        <div className="dashboard-quick-actions">


          <div>

            <strong>
              Cars
            </strong>

            <span>
              {statistics.cars}
            </span>

          </div>


          <div>

            <strong>
              Bikes
            </strong>

            <span>
              {statistics.bikes}
            </span>

          </div>


          <div>

            <strong>
              Scooters
            </strong>

            <span>
              {statistics.scooters}
            </span>

          </div>


          <div>

            <strong>
              Auto
            </strong>

            <span>
              {statistics.autos}
            </span>

          </div>


          <div>

            <strong>
              Trucks
            </strong>

            <span>
              {statistics.trucks}
            </span>

          </div>


          <div>

            <strong>
              Buses
            </strong>

            <span>
              {statistics.buses}
            </span>

          </div>


          <div>

            <strong>
              Vans
            </strong>

            <span>
              {statistics.vans}
            </span>

          </div>


        </div>

      </div>


      {/* =====================================================
          VEHICLE INFORMATION
      ===================================================== */}

      <div className="dashboard-card">

        <div className="dashboard-card-header">

          <div>

            <h2>
              Vehicle Management
            </h2>

            <p>
              Manage and search registered vehicles
            </p>

          </div>

        </div>


        <div className="dashboard-quick-actions">


          {/* SEARCH */}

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


          {/* ADD */}

          <button
            onClick={() =>
              navigate("/add-vehicle")
            }
          >

            <Plus size={20} />

            <div>

              <strong>
                Add Vehicle
              </strong>

              <span>
                Register a new vehicle
              </span>

            </div>

            <ArrowRight size={18} />

          </button>


        </div>

      </div>


      {/* =====================================================
          RECENT VEHICLES
      ===================================================== */}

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


          <button
            className="view-button"
            onClick={() =>
              navigate("/vehicles")
            }
          >

            View All

          </button>

        </div>


        <div className="recent-vehicles-table">

          {recentVehicles.length > 0 ? (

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

                {recentVehicles.map(
                  (vehicle) => (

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
                          className={`status ${
                            String(
                              vehicle.status || ""
                            ).toLowerCase()
                          }`}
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

                  )
                )}

              </tbody>

            </table>

          ) : (

            <div className="dashboard-empty">

              No vehicle records available.

            </div>

          )}

        </div>

      </div>


      {/* =====================================================
          STATUS SUMMARY
      ===================================================== */}

      <div className="dashboard-card">

        <div className="dashboard-card-header">

          <div>

            <h2>
              Vehicle Status
            </h2>

            <p>
              Current vehicle status summary
            </p>

          </div>

        </div>


        <div className="dashboard-quick-actions">

          <div>

            <strong>
              Active
            </strong>

            <span>
              {statistics.activeVehicles}
            </span>

          </div>


          <div>

            <strong>
              Inactive
            </strong>

            <span>
              {statistics.inactiveVehicles}
            </span>

          </div>


        </div>

      </div>


    </div>

  );

}


export default Dashboard;