import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.join(
  __dirname,
  "../data/vehicles.json"
);


// =========================================================
// READ VEHICLES
// =========================================================

const readVehicles = () => {

  try {

    if (!fs.existsSync(dataPath)) {
      return [];
    }

    const data = fs.readFileSync(
      dataPath,
      "utf-8"
    );

    if (!data.trim()) {
      return [];
    }

    return JSON.parse(data);

  } catch (error) {

    console.error(
      "Error reading vehicles:",
      error
    );

    return [];

  }

};


// =========================================================
// WRITE VEHICLES
// =========================================================

const writeVehicles = (vehicles) => {

  fs.writeFileSync(
    dataPath,
    JSON.stringify(
      vehicles,
      null,
      2
    ),
    "utf-8"
  );

};


// =========================================================
// GET ALL VEHICLES
// =========================================================

export const getVehicles = (req, res) => {

  try {

    const vehicles =
      readVehicles();

    res.status(200).json({

      success: true,

      vehicles

    });

  } catch (error) {

    console.error(
      "GET vehicles error:",
      error
    );

    res.status(500).json({

      success: false,

      message:
        "Failed to load vehicles."

    });

  }

};


// =========================================================
// ADD VEHICLE
// =========================================================

export const addVehicle = (req, res) => {

  try {

    const vehicles =
      readVehicles();

    const vehicle = {

      id:
        Date.now(),

      ...req.body

    };

    vehicles.push(vehicle);

    writeVehicles(
      vehicles
    );

    res.status(201).json({

      success: true,

      message:
        "Vehicle added successfully.",

      vehicle

    });

  } catch (error) {

    console.error(
      "ADD vehicle error:",
      error
    );

    res.status(500).json({

      success: false,

      message:
        "Failed to add vehicle."

    });

  }

};


// =========================================================
// UPDATE VEHICLE
// =========================================================

export const updateVehicle = (req, res) => {

  try {

    const vehicles =
      readVehicles();

    const { id } =
      req.params;

    const index =
      vehicles.findIndex(
        (vehicle) =>
          String(vehicle.id) ===
          String(id)
      );

    if (index === -1) {

      return res.status(404).json({

        success: false,

        message:
          "Vehicle not found."

      });

    }

    vehicles[index] = {

      ...vehicles[index],

      ...req.body,

      id: vehicles[index].id

    };

    writeVehicles(
      vehicles
    );

    res.status(200).json({

      success: true,

      message:
        "Vehicle updated successfully.",

      vehicle:
        vehicles[index]

    });

  } catch (error) {

    console.error(
      "UPDATE vehicle error:",
      error
    );

    res.status(500).json({

      success: false,

      message:
        "Failed to update vehicle."

    });

  }

};


// =========================================================
// DELETE VEHICLE
// =========================================================

export const deleteVehicle = (req, res) => {

  try {

    const vehicles =
      readVehicles();

    const { id } =
      req.params;

    const vehicleExists =
      vehicles.some(
        (vehicle) =>
          String(vehicle.id) ===
          String(id)
      );

    if (!vehicleExists) {

      return res.status(404).json({

        success: false,

        message:
          "Vehicle not found."

      });

    }

    const updatedVehicles =
      vehicles.filter(
        (vehicle) =>
          String(vehicle.id) !==
          String(id)
      );

    writeVehicles(
      updatedVehicles
    );

    res.status(200).json({

      success: true,

      message:
        "Vehicle deleted successfully.",

      vehicles:
        updatedVehicles

    });

  } catch (error) {

    console.error(
      "DELETE vehicle error:",
      error
    );

    res.status(500).json({

      success: false,

      message:
        "Failed to delete vehicle."

    });

  }

};