import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  Search,
  Plus,
  ChevronLeft,
  ChevronRight,
  Download,
  Upload
} from "lucide-react";

 import {
   exportVehiclesToCSV,
   importVehiclesFromCSV
 } from "../utils/csvUtils";

 import {
   saveVehicles
} from "../services/vehicleService";


function Vehicles({ vehicles }) {

  const navigate = useNavigate();
  const { user } = useAuth();

const isAdmin = user?.role === "admin";


  // =========================================================
  // STATE
  // =========================================================

const [search, setSearch] = useState("");
const [vehicleType, setVehicleType] = useState("All");
const [status, setStatus] = useState("All");

const [dateFrom, setDateFrom] = useState("");
const [dateTo, setDateTo] = useState("");

const [currentPage, setCurrentPage] = useState(1);


  const recordsPerPage = 20;


  // =========================================================
  // SEARCH + FILTER
  // =========================================================

  const filteredVehicles = useMemo(() => {

    return vehicles.filter((vehicle) => {

      const searchText =
        search.toLowerCase().trim();


      // =====================================================
      // UNIVERSAL SEARCH
      // =====================================================

      const searchableFields = [

        vehicle.ownerName,

        vehicle.phone,

        vehicle.vehicleNumber,

        vehicle.vehicleType,

        vehicle.address,

        vehicle.registrationDate,

        vehicle.status

      ];


      const matchesSearch =
        searchText === "" ||
        searchableFields.some((field) =>

          String(field || "")
            .toLowerCase()
            .includes(searchText)

        );


      // =====================================================
      // VEHICLE TYPE FILTER
      // =====================================================

      const matchesType =
        vehicleType === "All" ||
        vehicle.vehicleType === vehicleType;


      // =====================================================
      // STATUS FILTER
      // =====================================================

      const matchesStatus =
        status === "All" ||
        vehicle.status === status;

      // DATE FILTER

const registrationDate =
  vehicle.registrationDate || "";

const matchesDateFrom =
  !dateFrom ||
  registrationDate >= dateFrom;

const matchesDateTo =
  !dateTo ||
  registrationDate <= dateTo;


      return (
  matchesSearch &&
  matchesType &&
  matchesStatus &&
  matchesDateFrom &&
  matchesDateTo
);

    });

  }, [
  vehicles,
  search,
  vehicleType,
  status,
  dateFrom,
  dateTo
]);


  // =========================================================
  // PAGINATION
  // =========================================================

  const totalPages = Math.ceil(
    filteredVehicles.length /
    recordsPerPage
  );


  const startIndex =
    (currentPage - 1) *
    recordsPerPage;


  const currentVehicles =
    filteredVehicles.slice(
      startIndex,
      startIndex + recordsPerPage
    );


  // =========================================================
  // SEARCH HANDLER
  // =========================================================

  const handleSearch = (e) => {

    setSearch(e.target.value);

    setCurrentPage(1);

  };


  // =========================================================
  // PAGE CHANGE
  // =========================================================

  const changePage = (page) => {

    if (
      page < 1 ||
      page > totalPages
    ) {

      return;

    }

    setCurrentPage(page);

  };


  // =========================================================
  // PAGE NUMBERS
  // =========================================================

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  ).slice(
    Math.max(
      0,
      currentPage - 3
    ),
    Math.min(
      totalPages,
      currentPage + 2
    )
  );


  // =========================================================
  // CLEAR SEARCH
  // =========================================================

  const clearSearch = () => {

    setSearch("");

    setCurrentPage(1);

  };


  // =========================================================
  // IMPORT CSV
  // =========================================================

  const handleImportCSV = async (event) => {

    const file =
      event.target.files[0];


    if (!file) {

      return;

    }


    try {

      // =====================================================
      // IMPORT AND VALIDATE CSV
      // =====================================================

      const result =
        await importVehiclesFromCSV(
          file,
          vehicles
        );


      // =====================================================
      // NO NEW RECORDS
      // =====================================================

      if (
        result.imported.length === 0
      ) {

        alert(
          `No new vehicles were imported.\n\n` +
          `Total records in file: ${result.total}\n` +
          `Skipped: ${result.skipped}`
        );


        event.target.value = "";

        return;

      }


      // =====================================================
      // COMBINE OLD + NEW VEHICLES
      // =====================================================

      const updatedVehicles = [

        ...vehicles,

        ...result.imported

      ];


      // =====================================================
      // SAVE TO LOCAL STORAGE
      // =====================================================

      const saved =
        saveVehicles(
          updatedVehicles
        );


      if (!saved) {

        throw new Error(
          "Unable to save imported vehicles."
        );

      }


      // =====================================================
      // SUCCESS MESSAGE
      // =====================================================

      alert(
        `Import successful!\n\n` +

        `Imported: ${result.imported.length}\n` +

        `Skipped: ${result.skipped}\n\n` +

        `The page will now refresh.`
      );


      // =====================================================
      // REFRESH APPLICATION
      // This allows App.jsx to reload the
      // newly saved LocalStorage data.
      // =====================================================

      window.location.reload();

    }


    catch (error) {

      console.error(
        "CSV import error:",
        error
      );


      alert(
        `Import failed.\n\n${error.message}`
      );

    }


    // =======================================================
    // RESET FILE INPUT
    // =======================================================

    event.target.value = "";

  };


  // =========================================================
  // UI
  // =========================================================

  return (

    <div className="vehicles-page">


      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="page-header vehicle-page-header">

        <div>

          <h1>
            Vehicles
          </h1>

          <p>
            Manage all registered vehicles
          </p>

        </div>


        {/* =================================================
            DATA ACTIONS
        ================================================= */}

        <div className="vehicle-data-actions">


          {/* ===============================================
              EXPORT CSV
          =============================================== */}

          {isAdmin && (

  <button
    className="export-button"
    onClick={() =>
      exportVehiclesToCSV(vehicles)
    }
  >

    <Download size={17} />

    Export CSV

  </button>

)}


          {/* ===============================================
              IMPORT CSV
          =============================================== */}

          {isAdmin && (

  <label className="import-button">

    <Upload size={17} />

    Import CSV

    <input
      type="file"
      accept=".csv"
      hidden
      onChange={handleImportCSV}
    />

  </label>

)}


          {/* ===============================================
              ADD VEHICLE
          =============================================== */}

          {isAdmin && (

  <button
    className="add-vehicle-button"
    onClick={() =>
      navigate(
        "/add-vehicle"
      )
    }
  >

    <Plus size={17} />

    Add Vehicle

  </button>

)}

        </div>

      </div>



      {/* =====================================================
          SEARCH + FILTERS
      ===================================================== */}

      <div className="vehicle-controls">


        {/* ===================================================
            SEARCH
        =================================================== */}

        <div className="search-box">

          <Search size={20} />

          <input
            type="text"
            placeholder="Search by name, phone, vehicle number, address..."
            value={search}
            onChange={handleSearch}
          />


          {search && (

            <button
              className="clear-search"
              onClick={
                clearSearch
              }
            >

              ×

            </button>

          )}

        </div>



        {/* ===================================================
            VEHICLE TYPE
        =================================================== */}

        <select
          value={vehicleType}
          onChange={(e) => {

            setVehicleType(
              e.target.value
            );

            setCurrentPage(1);

          }}
        >

          <option value="All">
            All Types
          </option>

          <option value="Car">
            Car
          </option>

          <option value="Bike">
            Bike
          </option>

          <option value="Scooter">
            Scooter
          </option>

          <option value="Auto">
            Auto
          </option>

          <option value="Truck">
            Truck
          </option>

          <option value="Bus">
            Bus
          </option>

          <option value="Van">
            Van
          </option>

        </select>



        {/* ===================================================
            STATUS
        =================================================== */}

        <select
          value={status}
          onChange={(e) => {

            setStatus(
              e.target.value
            );

            setCurrentPage(1);

          }}
        >

          <option value="All">
            All Status
          </option>

          <option value="Active">
            Active
          </option>

          <option value="Inactive">
            Inactive
          </option>

        </select>

        {/* DATE FROM */}

<input
  type="date"
  value={dateFrom}
  onChange={(e) => {

    setDateFrom(e.target.value);

    setCurrentPage(1);

  }}
/>


{/* DATE TO */}

<input
  type="date"
  value={dateTo}
  onChange={(e) => {

    setDateTo(e.target.value);

    setCurrentPage(1);

  }}
/>

<button
  className="reset-filters-button"
  onClick={() => {

    setSearch("");
    setVehicleType("All");
    setStatus("All");
    setDateFrom("");
    setDateTo("");
    setCurrentPage(1);

  }}
>
  Reset Filters
</button>
      </div>



      {/* =====================================================
          SEARCH RESULT SUMMARY
      ===================================================== */}

      {search.trim() && (

        <div className="search-result-summary">

          <div>

            <h3>
              Search Results
            </h3>

            <p>

              Showing results for{" "}

              <strong>
                "{search}"
              </strong>

            </p>

          </div>


          <span>

            {filteredVehicles.length}{" "}

            {filteredVehicles.length === 1
              ? "vehicle"
              : "vehicles"}{" "}

            found

          </span>

        </div>

      )}



      {/* =====================================================
          TABLE
      ===================================================== */}

      <div className="table-container">

        <table>


          {/* =================================================
              TABLE HEADER
          ================================================= */}

          <thead>

            <tr>

              <th>
                #
              </th>

              <th>
                Owner
              </th>

              <th>
                Phone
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



          {/* =================================================
              TABLE BODY
          ================================================= */}

          <tbody>


            {currentVehicles.length > 0 ? (

              currentVehicles.map(
                (vehicle, index) => (

                  <tr
                    key={vehicle.id}
                  >


                    {/* =======================================
                        NUMBER
                    ======================================= */}

                    <td>

                      {startIndex +
                        index +
                        1}

                    </td>


                    {/* =======================================
                        OWNER
                    ======================================= */}

                    <td>

                      <button
                        className="owner-name-button"
                        onClick={() =>
                          navigate(
                            `/owner/${encodeURIComponent(
                              vehicle.ownerName
                            )}`
                          )
                        }
                      >

                        {vehicle.ownerName}

                      </button>

                    </td>


                    {/* =======================================
                        PHONE
                    ======================================= */}

                    <td>

                      {vehicle.phone}

                    </td>


                    {/* =======================================
                        VEHICLE NUMBER
                    ======================================= */}

                    <td className="vehicle-number">

                      {vehicle.vehicleNumber}

                    </td>


                    {/* =======================================
                        TYPE
                    ======================================= */}

                    <td>

                      {vehicle.vehicleType}

                    </td>


                    {/* =======================================
                        REGISTRATION DATE
                    ======================================= */}

                    <td>

                      {vehicle.registrationDate}

                    </td>


                    {/* =======================================
                        STATUS
                    ======================================= */}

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


                    {/* =======================================
                        VIEW
                    ======================================= */}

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

              )

            ) : (


              /* =============================================
                 NO RESULTS
              ============================================= */

              <tr>

                <td
                  colSpan="8"
                  className="no-results"
                >

                  <div className="no-results-content">


                    <div className="no-results-icon">

                      🔍

                    </div>


                    <h3>

                      No vehicles found

                    </h3>


                    <p>

                      We couldn't find any
                      vehicle matching your
                      search.

                    </p>


                    <div className="search-suggestions">

                      <span>
                        Try searching by:
                      </span>

                      <span>
                        Owner name
                      </span>

                      <span>
                        Phone number
                      </span>

                      <span>
                        Vehicle number
                      </span>

                      <span>
                        Address
                      </span>

                    </div>


                    {search && (

                      <button
                        className="clear-results-button"
                        onClick={
                          clearSearch
                        }
                      >

                        Clear Search

                      </button>

                    )}

                  </div>

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>



      {/* =====================================================
          PAGINATION
      ===================================================== */}

      <div className="pagination">


        {/* ===================================================
            RECORD COUNT
        =================================================== */}

        <p>

          Showing{" "}

          {filteredVehicles.length === 0
            ? 0
            : startIndex + 1}

          {" "}–{" "}

          {Math.min(
            startIndex +
              recordsPerPage,
            filteredVehicles.length
          )}

          {" "}of{" "}

          {filteredVehicles.length}

        </p>



        {/* ===================================================
            PAGINATION BUTTONS
        =================================================== */}

        <div className="pagination-buttons">


          {/* PREVIOUS */}

          <button
            onClick={() =>
              changePage(
                currentPage - 1
              )
            }
            disabled={
              currentPage === 1
            }
          >

            <ChevronLeft
              size={18}
            />

          </button>



          {/* PAGE NUMBERS */}

          {pageNumbers.map(
            (page) => (

              <button
                key={page}
                className={
                  page === currentPage
                    ? "active-page"
                    : ""
                }
                onClick={() =>
                  changePage(page)
                }
              >

                {page}

              </button>

            )
          )}



          {/* NEXT */}

          <button
            onClick={() =>
              changePage(
                currentPage + 1
              )
            }
            disabled={
              currentPage === totalPages ||
              totalPages === 0
            }
          >

            <ChevronRight
              size={18}
            />

          </button>

        </div>

      </div>

    </div>

  );

}


export default Vehicles;