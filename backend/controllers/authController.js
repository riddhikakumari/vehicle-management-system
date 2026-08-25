// =========================================================
// AUTH CONTROLLER
// JWT AUTHENTICATION
// =========================================================

import jwt from "jsonwebtoken";


// =========================================================
// JWT SECRET
// =========================================================

const JWT_SECRET =
  process.env.JWT_SECRET ||
  "vehicle-management-secret-key";


// =========================================================
// DUMMY USERS
// =========================================================

const users = [

  {
    id: 1,
    name: "Admin",
    email: "admin@gmail.com",
    password: "admin123",
    role: "admin"
  },

  {
    id: 2,
    name: "User",
    email: "user@gmail.com",
    password: "user123",
    role: "user"
  }

];


// =========================================================
// LOGIN
// =========================================================

export const login = (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;


    // -------------------------------------------------------
    // VALIDATE INPUT
    // -------------------------------------------------------

    if (!email || !password) {

      return res.status(400).json({

        success: false,

        message:
          "Email and password are required."

      });

    }


    // -------------------------------------------------------
    // FIND USER
    // -------------------------------------------------------

    const user = users.find(
      (item) =>
        item.email.toLowerCase() ===
        String(email)
          .trim()
          .toLowerCase()
    );


    // -------------------------------------------------------
    // CHECK PASSWORD
    // -------------------------------------------------------

    if (
      !user ||
      user.password !== password
    ) {

      return res.status(401).json({

        success: false,

        message:
          "Invalid email or password."

      });

    }


    // -------------------------------------------------------
    // USER DATA
    // NEVER SEND PASSWORD
    // -------------------------------------------------------

    const userData = {

      id: user.id,

      name: user.name,

      email: user.email,

      role: user.role

    };


    // -------------------------------------------------------
    // CREATE JWT
    // -------------------------------------------------------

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


    // -------------------------------------------------------
    // SUCCESS
    // -------------------------------------------------------

    return res.status(200).json({

      success: true,

      message:
        "Login successful.",

      token,

      user:
        userData

    });

  }

  catch (error) {

    console.error(
      "Login error:",
      error
    );


    return res.status(500).json({

      success: false,

      message:
        "Internal server error."

    });

  }

};