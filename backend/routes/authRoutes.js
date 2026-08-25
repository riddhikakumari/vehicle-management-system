import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();

const JWT_SECRET =
  process.env.JWT_SECRET ||
  "vehicle-management-secret-key";

// =========================================================
// LOGIN
// POST /api/auth/login
// =========================================================

router.post("/login", (req, res) => {
  try {
    console.log("LOGIN REQUEST RECEIVED");
    console.log("Request body:", req.body);

    const { email, password } = req.body;

    // -------------------------------------------------------
    // VALIDATION
    // -------------------------------------------------------

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    // -------------------------------------------------------
    // ADMIN
    // -------------------------------------------------------

    if (
      email.trim().toLowerCase() === "admin@gmail.com" &&
      password === "admin123"
    ) {
      const user = {
        id: 1,
        name: "Admin",
        email: "admin@gmail.com",
        role: "admin"
      };

      const token = jwt.sign(
        {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        JWT_SECRET,
        {
          expiresIn: "24h"
        }
      );

      console.log("ADMIN LOGIN SUCCESS");
      console.log("JWT TOKEN CREATED");

      return res.status(200).json({
        success: true,
        message: "Login successful.",
        token,
        user
      });
    }

    // -------------------------------------------------------
    // USER
    // -------------------------------------------------------

    if (
      email.trim().toLowerCase() === "user@gmail.com" &&
      password === "user123"
    ) {
      const user = {
        id: 2,
        name: "User",
        email: "user@gmail.com",
        role: "user"
      };

      const token = jwt.sign(
        {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        JWT_SECRET,
        {
          expiresIn: "24h"
        }
      );

      console.log("USER LOGIN SUCCESS");
      console.log("JWT TOKEN CREATED");

      return res.status(200).json({
        success: true,
        message: "Login successful.",
        token,
        user
      });
    }

    // -------------------------------------------------------
    // INVALID LOGIN
    // -------------------------------------------------------

    return res.status(401).json({
      success: false,
      message: "Invalid email or password."
    });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error."
    });
  }
});

export default router;