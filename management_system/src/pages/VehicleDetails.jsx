import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import { deleteVehicle } from "../services/vehicleService";

import {
  ArrowLeft,
  Car,
  User,
  Phone,
  MapPin,
  Calendar,
  Pencil,
  Trash2
} from "lucide-react";


function VehicleDetails({ vehicles, setVehicles }) {

  const navigate = useNavigate();

  const { id } = useParams();

  const { user } = useAuth();

  const isAdmin =
    user?.role === "admin";


  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [deleting, setDeleting] =
    useState(false);


  // =========================================================
  // FIND VEHICLE
  // =========================================================

  const vehicle =
    vehicles.find(
      (item) =>
        String(item.id) ===
        String(id)
    );


  // =========================================================
  // DELETE VEHICLE
  // =========================================================

  const handleDelete = async () => {

    if (!vehicle) {
      return;
    }


    try {

      setDeleting(true);


      await deleteVehicle(
        vehicle.id
      );


      // -------------------------------------------------------
      // Update frontend state immediately
      // -------------------------------------------------------

      if (setVehicles) {

        setVehicles(
          (previousVehicles) =>
            previousVehicles.filter(
              (item) =>
                String(item.id) !==
                String(vehicle.id)
            )
        );

      }


      setShowDeleteModal(false);


      alert(
        `Vehicle ${vehicle.vehicleNumber} deleted successfully.`
      );


      navigate("/vehicles");

    }

    catch (error) {

      console.error(
        "Delete vehicle error:",
        error
      );


      alert(
        error.message ||
        "Unable to delete vehicle."
      );

    }

    finally {

      setDeleting(false);

    }

  };


  // =========================================================
  // VEHICLE NOT FOUND
  // =========================================================

  if (!vehicle) {

    return (

      <div className="details-page">

        <button
          className="back-button"
          onClick={() =>
            navigate("/vehicles")
          }
        >

          <ArrowLeft size={18} />

          Back to Vehicles

        </button>


        <div className="not-found">

          <h2>
            Vehicle Not Found
          </h2>

          <p>
            The vehicle you're looking for
            doesn't exist.
          </p>

        </div>

      </div>

    );

  }


  // =========================================================
  // UI
  // =========================================================

  return (

    <div className="details-page">


      {/* =====================================================
          BACK BUTTON
      ===================================================== */}

      <button
        className="back-button"
        onClick={() =>
          navigate("/vehicles")
        }
      >

        <ArrowLeft size={18} />

        Back to Vehicles

      </button>


      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="details-header">

        <div>

          <h1>
            Vehicle Details
          </h1>

          <p>
            Complete information about this vehicle
          </p>

        </div>


        {/* ===================================================
            ADMIN ACTIONS
        =================================================== */}

        {isAdmin && (

          <div className="details-actions">


            {/* EDIT */}

            <button
              className="edit-button"
              onClick={() =>
                navigate(
                  `/edit-vehicle/${vehicle.id}`
                )
              }
            >

              <Pencil size={17} />

              Edit

            </button>


            {/* DELETE */}

            <button
              className="delete-button"
              onClick={() =>
                setShowDeleteModal(true)
              }
              disabled={deleting}
            >

              <Trash2 size={17} />

              Delete

            </button>

          </div>

        )}

      </div>


      {/* =====================================================
          VEHICLE NUMBER CARD
      ===================================================== */}

      <div className="vehicle-number-card">

        <div className="large-car-icon">

          <Car size={35} />

        </div>


        <div>

          <p>
            Vehicle Number
          </p>

          <h2>
            {vehicle.vehicleNumber}
          </h2>

        </div>


        <span
          className={`status ${
            String(
              vehicle.status || ""
            ).toLowerCase()
          }`}
        >

          {vehicle.status}

        </span>

      </div>


      {/* =====================================================
          DETAILS GRID
      ===================================================== */}

      <div className="details-grid">


        {/* ===================================================
            OWNER INFORMATION
        =================================================== */}

        <div className="details-card">

          <div className="details-card-title">

            <User size={20} />

            <h2>
              Owner Information
            </h2>

          </div>


          {/* OWNER NAME */}

          <div className="detail-row">

            <div className="detail-icon">

              <User size={18} />

            </div>


            <div>

              <span>
                Owner Name
              </span>

              <strong>
                {vehicle.ownerName}
              </strong>

            </div>

          </div>


          {/* PHONE */}

          <div className="detail-row">

            <div className="detail-icon">

              <Phone size={18} />

            </div>


            <div>

              <span>
                Phone Number
              </span>

              <strong>
                {vehicle.phone}
              </strong>

            </div>

          </div>


          {/* ADDRESS */}

          <div className="detail-row">

            <div className="detail-icon">

              <MapPin size={18} />

            </div>


            <div>

              <span>
                Address
              </span>

              <strong>
                {vehicle.address}
              </strong>

            </div>

          </div>

        </div>


        {/* ===================================================
            VEHICLE INFORMATION
        =================================================== */}

        <div className="details-card">

          <div className="details-card-title">

            <Car size={20} />

            <h2>
              Vehicle Information
            </h2>

          </div>


          {/* VEHICLE TYPE */}

          <div className="detail-row">

            <div className="detail-icon">

              <Car size={18} />

            </div>


            <div>

              <span>
                Vehicle Type
              </span>

              <strong>
                {vehicle.vehicleType}
              </strong>

            </div>

          </div>


          {/* VEHICLE NUMBER */}

          <div className="detail-row">

            <div className="detail-icon">

              <Car size={18} />

            </div>


            <div>

              <span>
                Vehicle Number
              </span>

              <strong>
                {vehicle.vehicleNumber}
              </strong>

            </div>

          </div>


          {/* REGISTRATION DATE */}

          <div className="detail-row">

            <div className="detail-icon">

              <Calendar size={18} />

            </div>


            <div>

              <span>
                Registration Date
              </span>

              <strong>
                {vehicle.registrationDate}
              </strong>

            </div>

          </div>


          {/* STATUS */}

          <div className="detail-row">

            <div className="detail-icon">

              <Car size={18} />

            </div>


            <div>

              <span>
                Status
              </span>

              <strong>
                {vehicle.status}
              </strong>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          DELETE MODAL
      ===================================================== */}

      {showDeleteModal && (

        <div className="delete-modal-overlay">

          <div className="delete-modal">


            <div className="delete-modal-icon">

              <Trash2 size={24} />

            </div>


            <h2>
              Delete Vehicle?
            </h2>


            <p>

              Are you sure you want to delete{" "}

              <strong>
                {vehicle.vehicleNumber}
              </strong>

              ?

            </p>


            <p className="delete-warning">

              This action cannot be undone.

            </p>


            <div className="delete-modal-actions">


              {/* CANCEL */}

              <button
                className="cancel-delete-button"
                onClick={() =>
                  setShowDeleteModal(false)
                }
                disabled={deleting}
              >

                Cancel

              </button>


              {/* CONFIRM */}

              <button
                className="confirm-delete-button"
                onClick={handleDelete}
                disabled={deleting}
              >

                <Trash2 size={17} />

                {deleting
                  ? "Deleting..."
                  : "Delete Vehicle"
                }

              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}


export default VehicleDetails;