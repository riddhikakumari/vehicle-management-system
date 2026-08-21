import {
  Car,
  Users,
  Activity,
  XCircle,
  Bike,
  Bus,
  Truck,
  Plus,
  ArrowRight
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import StatCard from "../components/StatCard";

import { getVehicleStatistics } from "../services/vehicleService";


function Dashboard({ vehicles }) {

  const navigate = useNavigate();

  const statistics = getVehicleStatistics(vehicles);


  // =========================================================
  // VEHICLE TYPE STATISTICS
  // =========================================================

  const vehicleTypes = [
    "Car",
    "Bike",
    "Scooter",
    "Auto",
    "Truck",
    "Bus",
    "Van"
  ];


  const vehicleTypeCounts = vehicleTypes.map(
    (type) => {

      const count = vehicles.filter(
        (vehicle) =>
          vehicle.vehicleType === type
      ).length;

      return {
        type,
        count
      };

    }
  );


  // Remove types that have 0 vehicles

  const activeVehicleTypes =
    vehicleTypeCounts.filter(
      (item) => item.count > 0
    );


  // =========================================================
  // MAXIMUM VALUE
  // Used to calculate progress bar width
  // =========================================================


  // =========================================================
  // RECENT VEHICLES
  // =========================================================

  const recentVehicles = [...vehicles]
    .sort(
      (a, b) =>
        new Date(b.registrationDate) -
        new Date(a.registrationDate)
    )
    .slice(0, 5);


  // =========================================================
  // INACTIVE VEHICLES
  // =========================================================

  const inactiveVehicles =
    vehicles.filter(
      (vehicle) =>
        vehicle.status === "Inactive"
    ).length;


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


        {/* QUICK ACTIONS */}

        <div className="dashboard-actions">

          <button
            className="dashboard-secondary-button"
            onClick={() =>
              navigate("/vehicles")
            }
          >

            View Vehicles

            <ArrowRight size={17} />

          </button>


          <button
            className="dashboard-primary-button"
            onClick={() =>
              navigate("/add-vehicle")
            }
          >

            <Plus size={17} />

            Add Vehicle

          </button>

        </div>

      </div>



      {/* =====================================================
          STAT CARDS
      ===================================================== */}

      <div className="stats-grid">


        <StatCard
          title="Total Vehicles"
          value={statistics.totalVehicles}
          icon={Car}
        />


        <StatCard
          title="Total Owners"
          value={statistics.totalOwners}
          icon={Users}
        />


        <StatCard
          title="Cars"
          value={statistics.cars}
          icon={Car}
        />


        <StatCard
          title="Active Vehicles"
          value={statistics.activeVehicles}
          icon={Activity}
        />


        {/* INACTIVE */}

        <StatCard
          title="Inactive Vehicles"
          value={inactiveVehicles}
          icon={XCircle}
        />

      </div>



      {/* =====================================================
          DASHBOARD CONTENT
      ===================================================== */}

      <div className="dashboard-content">


        {/* ===================================================
            VEHICLE TYPE STATISTICS
        =================================================== */}

        <div className="dashboard-card vehicle-statistics-card">

  <div className="dashboard-card-header">

    <div>

      <h2>
        Vehicle Statistics
      </h2>

      <p>
        Number of vehicles by type
      </p>

    </div>

  </div>


  {activeVehicleTypes.length > 0 ? (

    <div className="vehicle-chart">

      <ResponsiveContainer
        width="100%"
        height={320}
      >

        <BarChart
          data={activeVehicleTypes}
          margin={{
            top: 10,
            right: 20,
            left: 0,
            bottom: 10
          }}
        >

          <CartesianGrid
            strokeDasharray="3 3"
          />

          <XAxis
            dataKey="type"
          />

          <YAxis
            allowDecimals={false}
          />

          <Tooltip
            formatter={(value) => [
              value,
              "Vehicles"
            ]}
          />

          <Bar
            dataKey="count"
            name="Vehicles"
            fill="#4f46e5"
            radius={[6, 6, 0, 0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>

  ) : (

    <div className="dashboard-empty">

      No vehicle data available.

    </div>

  )}

</div>



        {/* ===================================================
            STATUS OVERVIEW
        =================================================== */}

        <div className="dashboard-card">

          <div className="dashboard-card-header">

            <div>

              <h2>
                Vehicle Status
              </h2>

              <p>
                Current registration status
              </p>

            </div>

          </div>


          <div className="status-overview">


            {/* ACTIVE */}

            <div className="status-overview-item">

              <div className="status-icon active-icon">

                <Activity size={20} />

              </div>

              <div>

                <span>
                  Active
                </span>

                <strong>
                  {statistics.activeVehicles}
                </strong>

              </div>

            </div>


            {/* INACTIVE */}

            <div className="status-overview-item">

              <div className="status-icon inactive-icon">

                <XCircle size={20} />

              </div>

              <div>

                <span>
                  Inactive
                </span>

                <strong>
                  {inactiveVehicles}
                </strong>

              </div>

            </div>

          </div>


          {/* TOTAL */}

          <div className="status-total">

            <span>
              Total Registered
            </span>

            <strong>
              {statistics.totalVehicles}
            </strong>

          </div>

        </div>

      </div>



      {/* =====================================================
          RECENT VEHICLES
      ===================================================== */}

      <div className="dashboard-card recent-vehicles-card">

        <div className="dashboard-card-header">

          <div>

            <h2>
              Recent Vehicles
            </h2>

            <p>
              Recently registered vehicles
            </p>

          </div>


          <button
            className="view-all-button"
            onClick={() =>
              navigate("/vehicles")
            }
          >

            View All

            <ArrowRight size={16} />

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
                    Registration Date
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
                        {vehicle.registrationDate}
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
          QUICK ACTIONS
      ===================================================== */}

      <div className="dashboard-quick-actions">

        <button
          onClick={() =>
            navigate("/add-vehicle")
          }
        >

          <Plus size={20} />

          <div>

            <strong>
              Register New Vehicle
            </strong>

            <span>
              Add a new vehicle to the system
            </span>

          </div>

        </button>


        <button
          onClick={() =>
            navigate("/vehicles")
          }
        >

          <Car size={20} />

          <div>

            <strong>
              Manage Vehicles
            </strong>

            <span>
              Search, edit and manage records
            </span>

          </div>

        </button>

      </div>

    </div>

  );
}


export default Dashboard;