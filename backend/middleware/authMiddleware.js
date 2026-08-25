// =========================================================
// AUTH MIDDLEWARE
// =========================================================

import jwt from "jsonwebtoken";


const JWT_SECRET =
  process.env.JWT_SECRET ||
  "vehicle-management-secret-key";


// =========================================================
// VERIFY TOKEN
// =========================================================

export const authenticateToken = (
  req,
  res,
  next
) => {

  try {

    const authHeader =
      req.headers.authorization;


    if (
      !authHeader ||
      !authHeader.startsWith("Bearer ")
    ) {

      return res.status(401).json({

        success: false,

        message:
          "Authentication required."

      });

    }


    const token =
      authHeader.split(" ")[1];


    if (!token) {

      return res.status(401).json({

        success: false,

        message:
          "Authentication token missing."

      });

    }


    const decoded =
      jwt.verify(
        token,
        JWT_SECRET
      );


    req.user = decoded;


    next();

  }

  catch (error) {

    console.error(
      "Authentication error:",
      error.message
    );


    return res.status(401).json({

      success: false,

      message:
        "Invalid or expired authentication token."

    });

  }

};


// =========================================================
// ADMIN ONLY
// =========================================================

export const requireAdmin = (
  req,
  res,
  next
) => {

  if (
    !req.user ||
    req.user.role !== "admin"
  ) {

    return res.status(403).json({

      success: false,

      message:
        "Admin access required."

    });

  }


  next();

};