import express from "express";

import {
  authenticateToken,
  requireAdmin
} from "../middleware/authMiddleware.js";

const router = express.Router();


// =========================================================
// GET ALL VEHICLES
// ADMIN + USER
// GET /api/vehicles
// =========================================================

router.get(
  "/",
  authenticateToken,
  async (req, res) => {

    try {

      const fs = await import("fs");
      const path = await import("path");
      const {
        fileURLToPath
      } = await import("url");


      const __filename =
        fileURLToPath(import.meta.url);

      const __dirname =
        path.dirname(__filename);


      const dataPath =
        path.join(
          __dirname,
          "../data/vehicles.json"
        );


      const data =
        fs.readFileSync(
          dataPath,
          "utf-8"
        );


      const vehicles =
        JSON.parse(data);


      res.json({

        success: true,

        vehicles

      });

    }

    catch (error) {

      console.error(
        "Get vehicles error:",
        error
      );


      res.status(500).json({

        success: false,

        message:
          "Unable to read vehicle data."

      });

    }

  }
);


// =========================================================
// ADD VEHICLE
// ADMIN ONLY
// POST /api/vehicles
// =========================================================

router.post(
  "/",
  authenticateToken,
  requireAdmin,
  async (req, res) => {

    try {

      const fs = await import("fs");
      const path = await import("path");
      const {
        fileURLToPath
      } = await import("url");


      const __filename =
        fileURLToPath(import.meta.url);

      const __dirname =
        path.dirname(__filename);


      const dataPath =
        path.join(
          __dirname,
          "../data/vehicles.json"
        );


      const data =
        fs.readFileSync(
          dataPath,
          "utf-8"
        );


      const vehicles =
        JSON.parse(data);


      const newVehicle = {

        id: Date.now(),

        ...req.body

      };


      vehicles.push(
        newVehicle
      );


      fs.writeFileSync(

        dataPath,

        JSON.stringify(
          vehicles,
          null,
          2
        )

      );


      res.status(201).json({

        success: true,

        message:
          "Vehicle added successfully.",

        vehicle:
          newVehicle

      });

    }

    catch (error) {

      console.error(
        "Add vehicle error:",
        error
      );


      res.status(500).json({

        success: false,

        message:
          "Unable to add vehicle."

      });

    }

  }
);


// =========================================================
// UPDATE VEHICLE
// ADMIN ONLY
// PUT /api/vehicles/:id
// =========================================================

router.put(
  "/:id",
  authenticateToken,
  requireAdmin,
  async (req, res) => {

    try {

      const fs = await import("fs");
      const path = await import("path");
      const {
        fileURLToPath
      } = await import("url");


      const __filename =
        fileURLToPath(import.meta.url);

      const __dirname =
        path.dirname(__filename);


      const dataPath =
        path.join(
          __dirname,
          "../data/vehicles.json"
        );


      const data =
        fs.readFileSync(
          dataPath,
          "utf-8"
        );


      const vehicles =
        JSON.parse(data);


      const vehicleId =
        String(req.params.id);


      const vehicleIndex =
        vehicles.findIndex(
          (vehicle) =>
            String(vehicle.id) ===
            vehicleId
        );


      if (vehicleIndex === -1) {

        return res.status(404).json({

          success: false,

          message:
            "Vehicle not found."

        });

      }


      const updatedVehicle = {

        ...vehicles[vehicleIndex],

        ...req.body,

        id:
          vehicles[vehicleIndex].id

      };


      vehicles[vehicleIndex] =
        updatedVehicle;


      fs.writeFileSync(

        dataPath,

        JSON.stringify(
          vehicles,
          null,
          2
        )

      );


      res.json({

        success: true,

        message:
          "Vehicle updated successfully.",

        vehicle:
          updatedVehicle

      });

    }

    catch (error) {

      console.error(
        "Update vehicle error:",
        error
      );


      res.status(500).json({

        success: false,

        message:
          "Unable to update vehicle."

      });

    }

  }
);


// =========================================================
// DELETE VEHICLE
// ADMIN ONLY
// DELETE /api/vehicles/:id
// =========================================================

router.delete(
  "/:id",
  authenticateToken,
  requireAdmin,
  async (req, res) => {

    try {

      const fs = await import("fs");
      const path = await import("path");
      const {
        fileURLToPath
      } = await import("url");


      const __filename =
        fileURLToPath(import.meta.url);

      const __dirname =
        path.dirname(__filename);


      const dataPath =
        path.join(
          __dirname,
          "../data/vehicles.json"
        );


      const data =
        fs.readFileSync(
          dataPath,
          "utf-8"
        );


      const vehicles =
        JSON.parse(data);


      const vehicleId =
        String(req.params.id);


      const vehicleIndex =
        vehicles.findIndex(
          (vehicle) =>
            String(vehicle.id) ===
            vehicleId
        );


      if (vehicleIndex === -1) {

        return res.status(404).json({

          success: false,

          message:
            "Vehicle not found."

        });

      }


      const deletedVehicle =
        vehicles[vehicleIndex];


      vehicles.splice(
        vehicleIndex,
        1
      );


      fs.writeFileSync(

        dataPath,

        JSON.stringify(
          vehicles,
          null,
          2
        )

      );


      res.json({

        success: true,

        message:
          "Vehicle deleted successfully.",

        vehicle:
          deletedVehicle

      });

    }

    catch (error) {

      console.error(
        "Delete vehicle error:",
        error
      );


      res.status(500).json({

        success: false,

        message:
          "Unable to delete vehicle."

      });

    }

  }
);


export default router;