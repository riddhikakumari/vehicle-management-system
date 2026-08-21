import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { deleteVehicle } from "../services/storageService";
import { useAuth } from "../context/AuthContext";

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

function VehicleDetails({ vehicles }) {

  const navigate = useNavigate();

const { user } = useAuth();

const isAdmin = user?.role === "admin";

const { id } = useParams();

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  // ...

  const vehicle = vehicles.find(
  (item) => String(item.id) === String(id)
);


const handleDelete = () => {

  deleteVehicle(vehicle.id);

  navigate("/vehicles");

};


  // Vehicle not found

  if (!vehicle) {

    return (

      <div className="details-page">

        <button
          className="back-button"
          onClick={() => navigate("/vehicles")}
        >
          <ArrowLeft size={18} />
          Back to Vehicles
        </button>

        <div className="not-found">

          <h2>Vehicle Not Found</h2>

          <p>
            The vehicle you're looking for doesn't exist.
          </p>

        </div>

      </div>

    );
  }


  return (

    <div className="details-page">

      {/* BACK */}

      <button
        className="back-button"
        onClick={() => navigate("/vehicles")}
      >

        <ArrowLeft size={18} />

        Back to Vehicles

      </button>


      {/* HEADER */}

      <div className="details-header">

        <div>

          <h1>Vehicle Details</h1>

          <p>
            Complete information about this vehicle
          </p>

        </div>


        {isAdmin && (
  <div className="details-actions">

    <button
      className="edit-button"
      onClick={() =>
        navigate(`/edit-vehicle/${vehicle.id}`)
      }
    >
      <Pencil size={17} />
      Edit
    </button>

    <button
      className="delete-button"
      onClick={() =>
        setShowDeleteModal(true)
      }
    >
      <Trash2 size={17} />
      Delete
    </button>

  </div>
)}

      </div>


      {/* VEHICLE NUMBER CARD */}

      <div className="vehicle-number-card">

        <div className="large-car-icon">

          <Car size={35} />

        </div>

        <div>

          <p>Vehicle Number</p>

          <h2>
            {vehicle.vehicleNumber}
          </h2>

        </div>

        <span
          className={`status ${vehicle.status.toLowerCase()}`}
        >
          {vehicle.status}
        </span>

      </div>


      {/* INFORMATION */}

      <div className="details-grid">


        {/* OWNER */}

        <div className="details-card">

          <div className="details-card-title">

            <User size={20} />

            <h2>Owner Information</h2>

          </div>


          <div className="detail-row">

            <div className="detail-icon">
              <User size={18} />
            </div>

            <div>

              <span>Owner Name</span>

              <strong>
                {vehicle.ownerName}
              </strong>

            </div>

          </div>


          <div className="detail-row">

            <div className="detail-icon">
              <Phone size={18} />
            </div>

            <div>

              <span>Phone Number</span>

              <strong>
                {vehicle.phone}
              </strong>

            </div>

          </div>


          <div className="detail-row">

            <div className="detail-icon">
              <MapPin size={18} />
            </div>

            <div>

              <span>Address</span>

              <strong>
                {vehicle.address}
              </strong>

            </div>

          </div>

        </div>


        {/* VEHICLE */}

        <div className="details-card">

          <div className="details-card-title">

            <Car size={20} />

            <h2>Vehicle Information</h2>

          </div>


          <div className="detail-row">

            <div className="detail-icon">
              <Car size={18} />
            </div>

            <div>

              <span>Vehicle Type</span>

              <strong>
                {vehicle.vehicleType}
              </strong>

            </div>

          </div>


          <div className="detail-row">

            <div className="detail-icon">
              <Car size={18} />
            </div>

            <div>

              <span>Vehicle Number</span>

              <strong>
                {vehicle.vehicleNumber}
              </strong>

            </div>

          </div>


          <div className="detail-row">

            <div className="detail-icon">
              <Calendar size={18} />
            </div>

            <div>

              <span>Registration Date</span>

              <strong>
                {vehicle.registrationDate}
              </strong>

            </div>

          </div>

        </div>

      </div>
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
        Are you sure you want to delete
        {" "}
        <strong>
          {vehicle.vehicleNumber}
        </strong>
        ?
      </p>

      <p className="delete-warning">
        This action cannot be undone.
      </p>


      <div className="delete-modal-actions">

        <button
          className="cancel-delete-button"
          onClick={() =>
            setShowDeleteModal(false)
          }
        >
          Cancel
        </button>


        <button
          className="confirm-delete-button"
          onClick={handleDelete}
        >
          <Trash2 size={17} />
          Delete Vehicle
        </button>

      </div>

    </div>

  </div>

)}

    </div>

  );
}

export default VehicleDetails;