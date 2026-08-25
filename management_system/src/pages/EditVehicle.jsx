import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams
} from "react-router-dom";

import {
  ArrowLeft,
  Save
} from "lucide-react";

import {
  updateVehicle
} from "../services/vehicleService";


function EditVehicle({
  vehicles,
  setVehicles
}) {

  const navigate =
    useNavigate();

  const { id } =
    useParams();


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
  // FORM
  // =========================================================

  const [formData, setFormData] =
    useState({

      ownerName: "",
      phone: "",
      vehicleType: "Car",
      vehicleNumber: "",
      address: "",
      registrationDate: "",
      status: "Active"

    });


  const [error, setError] =
    useState("");

  const [saving, setSaving] =
    useState(false);


  // =========================================================
  // LOAD VEHICLE INTO FORM
  // =========================================================

  useEffect(() => {

    if (!vehicle) {
      return;
    }


    setFormData({

      ownerName:
        vehicle.ownerName || "",

      phone:
        vehicle.phone || "",

      vehicleType:
        vehicle.vehicleType || "Car",

      vehicleNumber:
        vehicle.vehicleNumber || "",

      address:
        vehicle.address || "",

      registrationDate:
        vehicle.registrationDate || "",

      status:
        vehicle.status || "Active"

    });

  }, [vehicle]);


  // =========================================================
  // HANDLE CHANGE
  // =========================================================

  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target;


    setFormData(
      (previous) => ({
        ...previous,
        [name]: value
      })
    );


    if (error) {
      setError("");
    }

  };


  // =========================================================
  // SAVE CHANGES
  // =========================================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");


    if (!vehicle) {

      setError(
        "Vehicle not found."
      );

      return;

    }


    // -------------------------------------------------------
    // CLEAN VALUES
    // -------------------------------------------------------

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


    // -------------------------------------------------------
    // VALIDATION
    // -------------------------------------------------------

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


    try {

      setSaving(true);


      // -----------------------------------------------------
      // PREPARE UPDATED DATA
      // -----------------------------------------------------

      const updatedData = {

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


      // -----------------------------------------------------
      // UPDATE BACKEND
      // -----------------------------------------------------

      const updatedVehicle =
        await updateVehicle(
          vehicle.id,
          updatedData
        );


      // -----------------------------------------------------
      // UPDATE FRONTEND STATE
      // -----------------------------------------------------

      if (setVehicles) {

        setVehicles(
          (previousVehicles) =>
            previousVehicles.map(
              (item) =>
                String(item.id) ===
                String(vehicle.id)
                  ? updatedVehicle
                  : item
            )
        );

      }


      // -----------------------------------------------------
      // SUCCESS
      // -----------------------------------------------------

      alert(
        `Vehicle ${updatedVehicle.vehicleNumber} updated successfully!`
      );


      navigate(
        `/vehicle/${updatedVehicle.id}`
      );

    }

    catch (error) {

      console.error(
        "Update vehicle error:",
        error
      );


      setError(
        error.message ||
        "Unable to update vehicle."
      );

    }

    finally {

      setSaving(false);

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
            The vehicle you're trying to edit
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

    <div className="add-vehicle-page">


      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="page-header">

        <button
          className="back-button"
          onClick={() =>
            navigate(
              `/vehicle/${vehicle.id}`
            )
          }
          disabled={saving}
        >

          <ArrowLeft size={18} />

          Back to Vehicle

        </button>


        <h1>
          Edit Vehicle
        </h1>


        <p>
          Update vehicle information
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


            {/* OWNER */}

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


            {/* TYPE */}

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


            {/* NUMBER */}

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


            {/* DATE */}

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


          <button
            type="button"
            className="cancel-button"
            onClick={() =>
              navigate(
                `/vehicle/${vehicle.id}`
              )
            }
            disabled={saving}
          >

            Cancel

          </button>


          <button
            type="submit"
            className="save-button"
            disabled={saving}
          >

            <Save size={18} />

            {saving
              ? "Saving..."
              : "Save Changes"
            }

          </button>

        </div>

      </form>

    </div>

  );

}


export default EditVehicle;