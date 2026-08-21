import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

import {
  getVehicles,
  addVehicle
} from "../services/vehicleService";


function AddVehicle({ onVehicleAdded }) {

  const location = useLocation();
  const navigate = useNavigate();

  const ownerData = location.state || {};


  // =========================================================
  // FORM DATA
  // =========================================================

  const [formData, setFormData] = useState({

    ownerName: ownerData.ownerName || "",

    phone: ownerData.phone || "",

    vehicleType: "Car",

    vehicleNumber: "",

    address: ownerData.address || "",

    registrationDate: "",

    status: "Active"

  });


  const [error, setError] = useState("");


  // =========================================================
  // HANDLE INPUT CHANGE
  // =========================================================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    // Remove error while typing
    if (error) {
      setError("");
    }

  };


  // =========================================================
  // SUBMIT
  // =========================================================

  const handleSubmit = (e) => {

    // VERY IMPORTANT
    e.preventDefault();


    setError("");


    // =======================================================
    // CLEAN VALUES
    // =======================================================

    const ownerName =
      formData.ownerName.trim();

    const phone =
      formData.phone.trim();

    const vehicleNumber =
      formData.vehicleNumber
        .trim()
        .toUpperCase();

    const address =
      formData.address.trim();


    // =======================================================
    // VALIDATION
    // =======================================================

    if (!ownerName) {

      setError(
        "Please enter the owner's name."
      );

      return;

    }


    if (!/^[0-9]{10}$/.test(phone)) {

      setError(
        "Please enter a valid 10-digit phone number."
      );

      return;

    }


    if (!formData.vehicleType) {

      setError(
        "Please select a vehicle type."
      );

      return;

    }


    if (!vehicleNumber) {

      setError(
        "Please enter the vehicle number."
      );

      return;

    }


    if (!address) {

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


    // =======================================================
    // DUPLICATE VEHICLE CHECK
    // =======================================================

    const existingVehicles =
      getVehicles();


    const duplicateVehicle =
      existingVehicles.find(
        (vehicle) => {

          const existingNumber =
            String(
              vehicle.vehicleNumber || ""
            )
              .trim()
              .toUpperCase();

          return (
            existingNumber ===
            vehicleNumber
          );

        }
      );


    if (duplicateVehicle) {

      setError(
        `Vehicle number "${vehicleNumber}" is already registered.`
      );

      return;

    }


    // =======================================================
    // CREATE NEW VEHICLE
    // =======================================================

    const newVehicle = {

      ownerName,

      phone,

      vehicleType:
        formData.vehicleType,

      vehicleNumber,

      address,

      registrationDate:
        formData.registrationDate,

      status:
        formData.status

    };


    // =======================================================
    // SAVE VEHICLE
    // =======================================================

    const savedVehicle =
      addVehicle(newVehicle);


    // =======================================================
    // UPDATE APP STATE
    // =======================================================

    if (onVehicleAdded) {

      onVehicleAdded(
        getVehicles()
      );

    }


    // =======================================================
    // SUCCESS MESSAGE
    // =======================================================

    alert(
      `Vehicle ${savedVehicle.vehicleNumber} registered successfully!`
    );


    // =======================================================
    // GO TO VEHICLES PAGE
    // =======================================================

    navigate("/vehicles");

  };


  // =========================================================
  // UI
  // =========================================================

  return (

    <div className="add-vehicle-page">


      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="page-header">

        <button
          className="back-button"
          onClick={() =>
            navigate("/vehicles")
          }
        >

          <ArrowLeft size={18} />

          Back to Vehicles

        </button>


        <h1>
          Add Vehicle
        </h1>


        <p>
          Register a new vehicle in the system
        </p>

      </div>


      {/* =====================================================
          ERROR
      ===================================================== */}

      {error && (

        <div className="form-error">

          {error}

        </div>

      )}


      {/* =====================================================
          FORM
      ===================================================== */}

      <form
        className="vehicle-form"
        onSubmit={handleSubmit}
      >


        {/* ===================================================
            OWNER INFORMATION
        =================================================== */}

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


        {/* ===================================================
            VEHICLE INFORMATION
        =================================================== */}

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


        {/* ===================================================
            BUTTONS
        =================================================== */}

        <div className="form-actions">


          {/* CANCEL */}

          <button
            type="button"
            className="cancel-button"
            onClick={() =>
              navigate("/vehicles")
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

            Save Vehicle

          </button>

        </div>

      </form>

    </div>

  );

}


export default AddVehicle;