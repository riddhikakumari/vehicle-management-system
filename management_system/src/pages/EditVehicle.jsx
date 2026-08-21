import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

import { updateVehicle } from "../services/storageService";

function EditVehicle({ vehicles }) {

  const navigate = useNavigate();
  const { id } = useParams();

  // Find the vehicle we want to edit
  const vehicle = vehicles.find(
    (item) => String(item.id) === String(id)
  );


  // ---------------------------------------------------------
  // VEHICLE NOT FOUND
  // ---------------------------------------------------------

  if (!vehicle) {

    return (
      <div className="add-vehicle-page">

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
            The vehicle you are trying to edit does not exist.
          </p>

        </div>

      </div>
    );
  }


  return (
    <EditVehicleForm
      vehicle={vehicle}
      navigate={navigate}
    />
  );
}


// ============================================================
// EDIT FORM
// ============================================================

function EditVehicleForm({ vehicle, navigate }) {

  const [formData, setFormData] = useState({

    ownerName: vehicle.ownerName || "",

    phone: vehicle.phone || "",

    vehicleType: vehicle.vehicleType || "Car",

    vehicleNumber: vehicle.vehicleNumber || "",

    address: vehicle.address || "",

    registrationDate:
      vehicle.registrationDate || "",

    status: vehicle.status || "Active"

  });


  const [error, setError] = useState("");


  // ---------------------------------------------------------
  // HANDLE INPUT
  // ---------------------------------------------------------

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

  };


  // ---------------------------------------------------------
  // SUBMIT
  // ---------------------------------------------------------

  const handleSubmit = (e) => {

    e.preventDefault();

    setError("");


    // -------------------------------------------------------
    // VALIDATION
    // -------------------------------------------------------

    if (!formData.ownerName.trim()) {

      setError(
        "Please enter the owner's name."
      );

      return;
    }


    if (!/^[0-9]{10}$/.test(formData.phone)) {

      setError(
        "Please enter a valid 10-digit phone number."
      );

      return;
    }


    if (!formData.vehicleNumber.trim()) {

      setError(
        "Please enter the vehicle number."
      );

      return;
    }


    if (!formData.address.trim()) {

      setError(
        "Please enter the owner's address."
      );

      return;
    }


    if (!formData.registrationDate) {

      setError(
        "Please select the registration date."
      );

      return;
    }


    // -------------------------------------------------------
    // UPDATED VEHICLE
    // -------------------------------------------------------

    const updatedVehicle = {

  ...formData,

  id: vehicle.id,

  ownerName:
    formData.ownerName.trim(),

  phone:
    formData.phone.trim(),

  vehicleNumber:
    formData.vehicleNumber
      .trim()
      .toUpperCase(),

  address:
    formData.address.trim()

};


// Update LocalStorage

updateVehicle(
  vehicle.id,
  updatedVehicle
);


// Go back to details

navigate(
  `/vehicle/${vehicle.id}`
);


    // -------------------------------------------------------
    // UPDATE LOCAL STORAGE
    // -------------------------------------------------------

    updateVehicle(vehicle.id, updatedVehicle);


    // -------------------------------------------------------
    // RETURN TO DETAILS PAGE
    // -------------------------------------------------------

    navigate(
      `/vehicle/${vehicle.id}`
    );

  };


  // =========================================================
  // UI
  // =========================================================

  return (

    <div className="add-vehicle-page">


      {/* HEADER */}

      <div className="page-header">

        <button
          className="back-button"
          onClick={() =>
            navigate(
              `/vehicle/${vehicle.id}`
            )
          }
        >

          <ArrowLeft size={18} />

          Back to Vehicle Details

        </button>


        <h1>
          Edit Vehicle
        </h1>

        <p>
          Update vehicle and owner information
        </p>

      </div>


      {/* ERROR */}

      {error && (

        <div className="form-error">

          {error}

        </div>

      )}


      {/* FORM */}

      <form
        className="vehicle-form"
        onSubmit={handleSubmit}
      >


        {/* =================================================
            OWNER INFORMATION
        ================================================= */}

        <div className="form-section">

          <h2>
            Owner Information
          </h2>


          <div className="form-grid">


            {/* OWNER NAME */}

            <div className="form-group">

              <label>
                Owner Name *
              </label>

              <input
                type="text"
                name="ownerName"
                placeholder="Enter owner name"
                value={formData.ownerName}
                onChange={handleChange}
              />

            </div>


            {/* PHONE */}

            <div className="form-group">

              <label>
                Phone Number *
              </label>

              <input
                type="tel"
                name="phone"
                placeholder="10-digit phone number"
                maxLength="10"
                value={formData.phone}
                onChange={handleChange}
              />

            </div>


            {/* ADDRESS */}

            <div className="form-group full-width">

              <label>
                Address *
              </label>

              <textarea
                name="address"
                placeholder="Enter owner's address"
                rows="3"
                value={formData.address}
                onChange={handleChange}
              />

            </div>

          </div>

        </div>


        {/* =================================================
            VEHICLE INFORMATION
        ================================================= */}

        <div className="form-section">

          <h2>
            Vehicle Information
          </h2>


          <div className="form-grid">


            {/* VEHICLE TYPE */}

            <div className="form-group">

              <label>
                Vehicle Type *
              </label>

              <select
                name="vehicleType"
                value={formData.vehicleType}
                onChange={handleChange}
              >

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

            </div>


            {/* VEHICLE NUMBER */}

            <div className="form-group">

              <label>
                Vehicle Number *
              </label>

              <input
                type="text"
                name="vehicleNumber"
                placeholder="Example: WB12AB1234"
                value={formData.vehicleNumber}
                onChange={handleChange}
              />

            </div>


            {/* REGISTRATION DATE */}

            <div className="form-group">

              <label>
                Registration Date *
              </label>

              <input
                type="date"
                name="registrationDate"
                value={formData.registrationDate}
                onChange={handleChange}
              />

            </div>


            {/* STATUS */}

            <div className="form-group">

              <label>
                Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >

                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>

              </select>

            </div>

          </div>

        </div>


        {/* =================================================
            BUTTONS
        ================================================= */}

        <div className="form-actions">


          {/* CANCEL */}

          <button
            type="button"
            className="cancel-button"
            onClick={() =>
              navigate(
                `/vehicle/${vehicle.id}`
              )
            }
          >

            Cancel

          </button>


          {/* SAVE */}

          <button
            type="submit"
            className="save-button"
          >

            <Save size={18} />

            Save Changes

          </button>

        </div>

      </form>

    </div>

  );
}


export default EditVehicle;