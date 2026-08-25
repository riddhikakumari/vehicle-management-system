import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import vehicleRoutes from "./routes/vehicleRoutes.js";

const app = express();

const PORT = 5000;


// =========================================================
// MIDDLEWARE
// =========================================================

app.use(
  cors({
    origin: "http://localhost:5173"
  })
);

app.use(
  express.json()
);


// =========================================================
// HEALTH CHECK
// =========================================================

app.get(
  "/",
  (req, res) => {

    res.json({

      success: true,

      message:
        "Vehicle Management Backend is running."

    });

  }
);


// =========================================================
// AUTH ROUTES
// =========================================================

app.use(
  "/api/auth",
  authRoutes
);


// =========================================================
// VEHICLE ROUTES
// =========================================================

app.use(
  "/api/vehicles",
  vehicleRoutes
);


// =========================================================
// 404 HANDLER
// =========================================================

app.use(
  (req, res) => {

    res.status(404).json({

      success: false,

      message:
        `Route not found: ${req.method} ${req.originalUrl}`

    });

  }
);


// =========================================================
// ERROR HANDLER
// =========================================================

app.use(
  (error, req, res, next) => {

    console.error(
      "Server error:",
      error
    );

    res.status(500).json({

      success: false,

      message:
        "Internal server error."

    });

  }
);


// =========================================================
// START SERVER
// =========================================================

app.listen(
  PORT,
  () => {

    console.log(
      `Backend running at http://localhost:${PORT}`
    );

  }
);