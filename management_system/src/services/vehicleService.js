// =========================================================
// VEHICLE SERVICE
// Backend API + JWT Authentication
// =========================================================

import {
  getAuthToken
} from "./authService";


// =========================================================
// API URL
// =========================================================

const API_URL =
  "http://localhost:5000/api/vehicles";


// =========================================================
// AUTH HEADERS
// =========================================================

const getHeaders = () => {

  const token =
    getAuthToken();

  console.log(
    "VEHICLE API TOKEN:",
    token
      ? "TOKEN FOUND"
      : "NO TOKEN FOUND"
  );

  return {

    "Content-Type":
      "application/json",

    ...(token
      ? {
          Authorization:
            `Bearer ${token}`
        }
      : {})

  };

};


// =========================================================
// HANDLE API RESPONSE
// =========================================================

const handleResponse = async (
  response
) => {

  const contentType =
    response.headers.get(
      "content-type"
    );


  let data;


  if (
    contentType &&
    contentType.includes(
      "application/json"
    )
  ) {

    data =
      await response.json();

  }

  else {

    throw new Error(
      `Server returned ${response.status} instead of JSON.`
    );

  }


  if (!response.ok) {

    throw new Error(
      data.message ||
      "Vehicle API request failed."
    );

  }


  return data;

};


// =========================================================
// GET ALL VEHICLES
// ADMIN + USER
// =========================================================

export const getVehicles =
  async () => {

    try {

      const response =
        await fetch(
          API_URL,
          {
            method: "GET",

            headers:
              getHeaders()
          }
        );


      const data =
        await handleResponse(
          response
        );


      return Array.isArray(
        data.vehicles
      )
        ? data.vehicles
        : [];

    }

    catch (error) {

      console.error(
        "Error fetching vehicles:",
        error
      );

      throw error;

    }

  };


// =========================================================
// ADD VEHICLE
// ADMIN ONLY
// =========================================================

export const addVehicle =
  async (vehicle) => {

    try {

      const response =
        await fetch(
          API_URL,
          {
            method: "POST",

            headers:
              getHeaders(),

            body:
              JSON.stringify(
                vehicle
              )

          }
        );


      const data =
        await handleResponse(
          response
        );


      return data.vehicle;

    }

    catch (error) {

      console.error(
        "Error adding vehicle:",
        error
      );

      throw error;

    }

  };


// =========================================================
// UPDATE VEHICLE
// ADMIN ONLY
// =========================================================

export const updateVehicle =
  async (
    id,
    updatedVehicle
  ) => {

    try {

      const response =
        await fetch(
          `${API_URL}/${id}`,
          {
            method: "PUT",

            headers:
              getHeaders(),

            body:
              JSON.stringify(
                updatedVehicle
              )

          }
        );


      const data =
        await handleResponse(
          response
        );


      return data.vehicle;

    }

    catch (error) {

      console.error(
        "Error updating vehicle:",
        error
      );

      throw error;

    }

  };


// =========================================================
// DELETE VEHICLE
// ADMIN ONLY
// =========================================================

export const deleteVehicle =
  async (id) => {

    try {

      const response =
        await fetch(
          `${API_URL}/${id}`,
          {
            method: "DELETE",

            headers:
              getHeaders()
          }
        );


      const data =
        await handleResponse(
          response
        );


      return data.vehicle;

    }

    catch (error) {

      console.error(
        "Error deleting vehicle:",
        error
      );

      throw error;

    }

  };


// =========================================================
// CLEAR ALL VEHICLES
// =========================================================

export const clearVehicles =
  async () => {

    try {

      const response =
        await fetch(
          API_URL,
          {
            method: "DELETE",

            headers:
              getHeaders()
          }
        );


      await handleResponse(
        response
      );


      return true;

    }

    catch (error) {

      console.error(
        "Error clearing vehicles:",
        error
      );

      throw error;

    }

  };
  