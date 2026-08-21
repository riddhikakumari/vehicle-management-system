import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  Car,
  Pencil,
  Eye,
  Plus
} from "lucide-react";


function OwnerProfile({ vehicles }) {

  const navigate = useNavigate();

  const { owner } = useParams();


  // =========================================================
  // DECODE OWNER NAME FROM URL
  // =========================================================

  const ownerName = decodeURIComponent(
    owner || ""
  );


  // =========================================================
  // FIND ALL VEHICLES BELONGING TO THIS OWNER
  // =========================================================

  const ownerVehicles = useMemo(() => {

    return vehicles.filter(
      (vehicle) => {

        const vehicleOwner =
          String(
            vehicle.ownerName || ""
          )
            .trim()
            .toLowerCase();


        const searchedOwner =
          String(
            ownerName || ""
          )
            .trim()
            .toLowerCase();


        return (
          vehicleOwner ===
          searchedOwner
        );

      }
    );

  }, [
    vehicles,
    ownerName
  ]);


  // =========================================================
  // OWNER NOT FOUND
  // =========================================================

  if (
    ownerVehicles.length === 0
  ) {

    return (

      <div className="owner-profile-page">


        {/* BACK BUTTON */}

        <button
          className="back-button"
          onClick={() =>
            navigate("/vehicles")
          }
        >

          <ArrowLeft
            size={18}
          />

          Back to Vehicles

        </button>


        {/* NOT FOUND */}

        <div className="not-found">

          <h2>
            Owner Not Found
          </h2>

          <p>
            No vehicles were found
            for this owner.
          </p>


          <button
            className="view-button"
            onClick={() =>
              navigate("/vehicles")
            }
          >

            Go to Vehicles

          </button>

        </div>

      </div>

    );

  }


  // =========================================================
  // OWNER INFORMATION
  // =========================================================

  const ownerInfo =
    ownerVehicles[0];


  // =========================================================
  // UI
  // =========================================================

  return (

    <div className="owner-profile-page">


      {/* =====================================================
          BACK BUTTON
      ===================================================== */}

      <button
        className="back-button"
        onClick={() =>
          navigate("/vehicles")
        }
      >

        <ArrowLeft
          size={18}
        />

        Back to Vehicles

      </button>



      {/* =====================================================
          OWNER HEADER
      ===================================================== */}

      <div className="owner-header">


        {/* AVATAR */}

        <div className="owner-avatar">

          <User
            size={35}
          />

        </div>


        {/* NAME */}

        <div>

          <h1>
            {ownerInfo.ownerName}
          </h1>

          <p>
            Owner Profile
          </p>

        </div>

      </div>



      {/* =====================================================
          OWNER INFORMATION CARD
      ===================================================== */}

      <div className="owner-info-card">


        {/* PHONE */}

        <div className="owner-info-item">

          <Phone
            size={19}
          />

          <div>

            <span>
              Phone Number
            </span>

            <strong>
              {ownerInfo.phone ||
                "Not Available"}
            </strong>

          </div>

        </div>



        {/* ADDRESS */}

        <div className="owner-info-item">

          <MapPin
            size={19}
          />

          <div>

            <span>
              Address
            </span>

            <strong>
              {ownerInfo.address ||
                "Not Available"}
            </strong>

          </div>

        </div>



        {/* VEHICLE COUNT */}

        <div className="owner-info-item">

          <Car
            size={19}
          />

          <div>

            <span>
              Vehicles Owned
            </span>

            <strong>
              {ownerVehicles.length}
            </strong>

          </div>

        </div>

      </div>



      {/* =====================================================
          VEHICLES SECTION
      ===================================================== */}

      <div className="owner-vehicles-section">


        {/* SECTION HEADER */}

        <div className="section-title">

  <div>

    <h2>
      Vehicles Owned
    </h2>

    <p>
      All vehicles registered under this owner
    </p>

  </div>

  <div className="owner-section-actions">

    <span>
      {ownerVehicles.length} Vehicles
    </span>

    <button
      className="add-owner-vehicle-button"
      onClick={() =>
        navigate("/add-vehicle", {
          state: {
            ownerName: ownerInfo.ownerName,
            phone: ownerInfo.phone,
            address: ownerInfo.address
          }
        })
      }
    >

      <Plus size={16} />

      Add Vehicle

    </button>

  </div>

</div>



        {/* ===================================================
            VEHICLES TABLE
        =================================================== */}

        <div className="table-container">

          <table>

            <thead>

              <tr>

                <th>
                  #
                </th>

                <th>
                  Vehicle Number
                </th>

                <th>
                  Vehicle Type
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

              {ownerVehicles.map(
                (
                  vehicle,
                  index
                ) => (

                  <tr
                    key={
                      vehicle.id
                    }
                  >


                    {/* NUMBER */}

                    <td>
                      {index + 1}
                    </td>


                    {/* VEHICLE NUMBER */}

                    <td
                      className="vehicle-number"
                    >

                      {vehicle.vehicleNumber ||
                        "N/A"}

                    </td>


                    {/* VEHICLE TYPE */}

                    <td>

                      {vehicle.vehicleType ||
                        "N/A"}

                    </td>


                    {/* REGISTRATION DATE */}

                    <td>

                      {vehicle.registrationDate ||
                        "N/A"}

                    </td>


                    {/* STATUS */}

                    <td>

                      <span
                        className={`status ${
                          String(
                            vehicle.status ||
                            ""
                          ).toLowerCase()
                        }`}
                      >

                        {vehicle.status ||
                          "Unknown"}

                      </span>

                    </td>


                    {/* ACTION */}

                    <td>

                      <div
                        className="owner-action-buttons"
                      >


                        {/* VIEW */}

                        <button
                          className="view-button"
                          onClick={() =>
                            navigate(
                              `/vehicle/${vehicle.id}`
                            )
                          }
                        >

                          <Eye
                            size={15}
                          />

                          View

                        </button>



                        {/* EDIT */}

                        <button
                          className="edit-small-button"
                          onClick={() =>
                            navigate(
                              `/edit-vehicle/${vehicle.id}`
                            )
                          }
                        >

                          <Pencil
                            size={15}
                          />

                          Edit

                        </button>

                      </div>

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}


export default OwnerProfile;