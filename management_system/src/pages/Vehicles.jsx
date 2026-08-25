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


// =========================================================
// API URL
// =========================================================

const API_URL = "http://localhost:5000/api";


// =========================================================
// VEHICLES PAGE
// =========================================================

function Vehicles({ vehicles, onVehiclesUpdated }) {

  const navigate = useNavigate();

  const { user } = useAuth();

  const isAdmin =
    user?.role === "admin";


  // =======================================================
  // STATE
  // =======================================================

  const [search, setSearch] =
    useState("");

  const [vehicleType, setVehicleType] =
    useState("All");

  const [status, setStatus] =
    useState("All");

  const [dateFrom, setDateFrom] =
    useState("");

  const [dateTo, setDateTo] =
    useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [importing, setImporting] =
    useState(false);

  const [exporting, setExporting] =
    useState(false);


  const recordsPerPage = 20;


  // =========================================================
  // SEARCH + FILTER
  // =========================================================

  const filteredVehicles = useMemo(() => {

    // -------------------------------------------------------
    // USER MUST SEARCH
    // -------------------------------------------------------

    if (
      !isAdmin &&
      search.trim().length < 4
    ) {

      return [];

    }


    return vehicles.filter(
      (vehicle) => {

        const searchText =
          search
            .toLowerCase()
            .trim();


        // ---------------------------------------------------
        // SEARCHABLE FIELDS
        // ---------------------------------------------------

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
          searchableFields.some(
            (field) =>

              String(field || "")
                .toLowerCase()
                .includes(searchText)

          );


        // ---------------------------------------------------
        // VEHICLE TYPE
        // ---------------------------------------------------

        const matchesType =
          vehicleType === "All" ||
          vehicle.vehicleType ===
            vehicleType;


        // ---------------------------------------------------
        // STATUS
        // ---------------------------------------------------

        const matchesStatus =
          status === "All" ||
          vehicle.status ===
            status;


        // ---------------------------------------------------
        // DATE FROM
        // ---------------------------------------------------

        const registrationDate =
          vehicle.registrationDate || "";


        const matchesDateFrom =
          !dateFrom ||
          registrationDate >= dateFrom;


        // ---------------------------------------------------
        // DATE TO
        // ---------------------------------------------------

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

      }
    );

  }, [

    vehicles,

    search,

    vehicleType,

    status,

    dateFrom,

    dateTo,

    isAdmin

  ]);


  // =========================================================
  // PAGINATION
  // =========================================================

  const totalPages =
    Math.ceil(
      filteredVehicles.length /
      recordsPerPage
    );


  const startIndex =
    (currentPage - 1) *
    recordsPerPage;


  const currentVehicles =
    filteredVehicles.slice(
      startIndex,
      startIndex +
        recordsPerPage
    );


  // =========================================================
  // SEARCH
  // =========================================================

  const handleSearch = (e) => {

    setSearch(
      e.target.value
    );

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

  const pageNumbers =
    Array.from(
      {
        length: totalPages
      },
      (_, index) =>
        index + 1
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
  // RELOAD VEHICLES FROM BACKEND
  // =========================================================

  const reloadVehicles = async () => {

    try {

      const response =
        await fetch(
          `${API_URL}/vehicles`
        );


      const data =
        await response.json();


      if (!response.ok) {

        throw new Error(
          data.message ||
          "Unable to reload vehicles."
        );

      }


      const updatedVehicles =
        Array.isArray(
          data.vehicles
        )
          ? data.vehicles
          : [];


      if (
        onVehiclesUpdated
      ) {

        onVehiclesUpdated(
          updatedVehicles
        );

      }


    } catch (error) {

      console.error(
        "Reload vehicles error:",
        error
      );

      throw error;

    }

  };


  // =========================================================
  // EXPORT CSV
  // =========================================================

  const handleExportCSV =
    async () => {

      if (!isAdmin) {

        return;

      }


      try {

        setExporting(true);


        const response =
          await fetch(
            `${API_URL}/vehicles/export`
          );


        if (!response.ok) {

          let message =
            "Unable to export vehicles.";

          try {

            const data =
              await response.json();

            message =
              data.message ||
              message;

          } catch {

            // Ignore JSON parsing error

          }


          throw new Error(
            message
          );

        }


        const blob =
          await response.blob();


        const url =
          window.URL.createObjectURL(
            blob
          );


        const link =
          document.createElement(
            "a"
          );


        link.href = url;

        link.download =
          "vehicles.csv";


        document.body.appendChild(
          link
        );


        link.click();


        link.remove();


        window.URL.revokeObjectURL(
          url
        );


      } catch (error) {

        console.error(
          "CSV export error:",
          error
        );


        alert(
          `Export failed.\n\n${error.message}`
        );

      } finally {

        setExporting(false);

      }

    };


  // =========================================================
  // IMPORT CSV
  // =========================================================

  const handleImportCSV =
    async (event) => {

      const file =
        event.target.files?.[0];


      if (!file) {

        return;

      }


      if (!isAdmin) {

        event.target.value = "";

        return;

      }


      // -----------------------------------------------------
      // FILE TYPE CHECK
      // -----------------------------------------------------

      if (
        !file.name
          .toLowerCase()
          .endsWith(".csv")
      ) {

        alert(
          "Please select a CSV file."
        );

        event.target.value = "";

        return;

      }


      try {

        setImporting(true);


        // ---------------------------------------------------
        // READ FILE
        // ---------------------------------------------------

        const csvText =
          await file.text();


        if (
          !csvText.trim()
        ) {

          throw new Error(
            "The CSV file is empty."
          );

        }


        // ---------------------------------------------------
        // SEND CSV TO BACKEND
        // ---------------------------------------------------

        const response =
          await fetch(
            `${API_URL}/vehicles/import`,
            {

              method: "POST",

              headers: {

                "Content-Type":
                  "text/csv"

              },

              body:
                csvText

            }
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Unable to import CSV."
          );

        }


        // ---------------------------------------------------
        // RELOAD DATA FROM BACKEND
        // ---------------------------------------------------

        await reloadVehicles();


        // ---------------------------------------------------
        // SUCCESS MESSAGE
        // ---------------------------------------------------

        alert(

          `CSV import completed!\n\n` +

          `Total records: ${
            data.total || 0
          }\n` +

          `Imported: ${
            data.imported || 0
          }\n` +

          `Skipped: ${
            data.skipped || 0
          }`

        );


      } catch (error) {

        console.error(
          "CSV import error:",
          error
        );


        alert(
          `Import failed.\n\n${error.message}`
        );

      } finally {

        setImporting(false);

        event.target.value = "";

      }

    };


  // =========================================================
  // USER SEARCH MESSAGE
  // =========================================================

  const userNeedsSearch =
    !isAdmin &&
    search.trim().length < 4;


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

            {isAdmin

              ? "Manage all registered vehicles"

              : "Search vehicles by entering at least 4 characters"

            }

          </p>

        </div>


        {/* =================================================
            ADMIN ACTIONS
        ================================================= */}

        {isAdmin && (

          <div className="vehicle-data-actions">


            {/* EXPORT */}

            <button
              className="export-button"
              onClick={
                handleExportCSV
              }
              disabled={
                exporting
              }
            >

              <Download
                size={17}
              />

              {exporting
                ? "Exporting..."
                : "Export CSV"
              }

            </button>


            {/* IMPORT */}

            <label
              className={
                `import-button ${
                  importing
                    ? "disabled"
                    : ""
                }`
              }
            >

              <Upload
                size={17}
              />

              {importing
                ? "Importing..."
                : "Import CSV"
              }


              <input
                type="file"
                accept=".csv"
                hidden
                disabled={
                  importing
                }
                onChange={
                  handleImportCSV
                }
              />

            </label>


            {/* ADD VEHICLE */}

            <button
              className="add-vehicle-button"
              onClick={() =>
                navigate(
                  "/add-vehicle"
                )
              }
            >

              <Plus
                size={17}
              />

              Add Vehicle

            </button>

          </div>

        )}

      </div>


      {/* =====================================================
          SEARCH + FILTERS
      ===================================================== */}

      <div className="vehicle-controls">


        {/* SEARCH */}

        <div className="search-box">

          <Search
            size={20}
          />

          <input
            type="text"
            placeholder={

              isAdmin

                ? "Search by name, phone, vehicle number, address..."

                : "Enter at least 4 characters to search..."

            }
            value={search}
            onChange={
              handleSearch
            }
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


        {/* VEHICLE TYPE */}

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


        {/* STATUS */}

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

            setDateFrom(
              e.target.value
            );

            setCurrentPage(1);

          }}
        />


        {/* DATE TO */}

        <input
          type="date"
          value={dateTo}
          onChange={(e) => {

            setDateTo(
              e.target.value
            );

            setCurrentPage(1);

          }}
        />


        {/* RESET */}

        <button
          className="reset-filters-button"
          onClick={() => {

            setSearch("");

            setVehicleType(
              "All"
            );

            setStatus(
              "All"
            );

            setDateFrom("");

            setDateTo("");

            setCurrentPage(1);

          }}
        >

          Reset Filters

        </button>

      </div>


      {/* =====================================================
          USER SEARCH REQUIRED
      ===================================================== */}

      {userNeedsSearch && (

        <div className="search-result-summary">

          <div>

            <h3>
              Search Required
            </h3>

            <p>

              Please enter at least{" "}

              <strong>
                4 characters
              </strong>

              {" "}to view vehicle records.

            </p>

          </div>

        </div>

      )}


      {/* =====================================================
          SEARCH RESULTS
      ===================================================== */}

      {!userNeedsSearch &&
        search.trim() && (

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
                : "vehicles"
              }{" "}

              found

            </span>

          </div>

        )}


      {/* =====================================================
          TABLE
      ===================================================== */}

      <div className="table-container">

        <table>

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


          <tbody>

            {currentVehicles.length > 0 ? (

              currentVehicles.map(
                (vehicle, index) => (

                  <tr
                    key={
                      vehicle.id
                    }
                  >

                    <td>
                      {
                        startIndex +
                        index +
                        1
                      }
                    </td>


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

                        {
                          vehicle.ownerName
                        }

                      </button>

                    </td>


                    <td>
                      {
                        vehicle.phone
                      }
                    </td>


                    <td
                      className="vehicle-number"
                    >

                      {
                        vehicle.vehicleNumber
                      }

                    </td>


                    <td>
                      {
                        vehicle.vehicleType
                      }
                    </td>


                    <td>
                      {
                        vehicle.registrationDate
                      }
                    </td>


                    <td>

                      <span
                        className={
                          `status ${
                            String(
                              vehicle.status ||
                              ""
                            ).toLowerCase()
                          }`
                        }
                      >

                        {
                          vehicle.status
                        }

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

              )

            ) : (

              <tr>

                <td
                  colSpan="8"
                  className="no-results"
                >

                  <div
                    className="no-results-content"
                  >

                    {!userNeedsSearch && (

                      <>

                        <div
                          className="no-results-icon"
                        >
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


                        <div
                          className="search-suggestions"
                        >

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

                      </>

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

      {!userNeedsSearch && (

        <div className="pagination">

          <p>

            Showing{" "}

            {filteredVehicles.length === 0
              ? 0
              : startIndex + 1
            }

            {" "}–{" "}

            {Math.min(
              startIndex +
                recordsPerPage,
              filteredVehicles.length
            )}

            {" "}of{" "}

            {
              filteredVehicles.length
            }

          </p>


          <div
            className="pagination-buttons"
          >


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
                    page ===
                    currentPage
                      ? "active-page"
                      : ""
                  }
                  onClick={() =>
                    changePage(
                      page
                    )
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
                currentPage ===
                  totalPages ||
                totalPages === 0
              }
            >

              <ChevronRight
                size={18}
              />

            </button>

          </div>

        </div>

      )}

    </div>

  );

}


export default Vehicles;