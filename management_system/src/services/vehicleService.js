// =========================================================
// VEHICLE SERVICE
// =========================================================

const STORAGE_KEY = "vehicle_management_data";


// =========================================================
// GET ALL VEHICLES
// =========================================================

export const getVehicles = () => {

  try {

    const data = localStorage.getItem(
      STORAGE_KEY
    );

    if (!data) {
      return [];
    }

    return JSON.parse(data);

  } catch (error) {

    console.error(
      "Error reading vehicle data:",
      error
    );

    return [];

  }

};


// =========================================================
// SAVE ALL VEHICLES
// =========================================================

export const saveVehicles = (vehicles) => {

  try {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(vehicles)
    );

    return true;

  } catch (error) {

    console.error(
      "Error saving vehicle data:",
      error
    );

    return false;

  }

};


// =========================================================
// INITIALIZE VEHICLES
// =========================================================

export const initializeVehicles = (
  initialVehicles = []
) => {

  const existingVehicles =
    getVehicles();


  // -----------------------------------------------
  // If LocalStorage already contains data,
  // keep that data.
  // -----------------------------------------------

  if (
    existingVehicles.length > 0
  ) {

    return existingVehicles;

  }


  // -----------------------------------------------
  // If LocalStorage is empty,
  // save the initial JSON data.
  // -----------------------------------------------

  if (
    Array.isArray(initialVehicles) &&
    initialVehicles.length > 0
  ) {

    saveVehicles(
      initialVehicles
    );

    return initialVehicles;

  }


  return [];

};


// =========================================================
// ADD NEW VEHICLE
// =========================================================

export const addVehicle = (
  vehicle
) => {

  const vehicles =
    getVehicles();


  const newVehicle = {

    ...vehicle,

    id: Date.now()

  };


  const updatedVehicles = [

    ...vehicles,

    newVehicle

  ];


  saveVehicles(
    updatedVehicles
  );


  return newVehicle;

};


// =========================================================
// UPDATE VEHICLE
// =========================================================

export const updateVehicle = (
  id,
  updatedVehicle
) => {

  const vehicles =
    getVehicles();


  const updatedVehicles =
    vehicles.map(
      (vehicle) => {

        if (
          String(vehicle.id) ===
          String(id)
        ) {

          return {
            ...vehicle,
            ...updatedVehicle
          };

        }

        return vehicle;

      }
    );


  saveVehicles(
    updatedVehicles
  );


  return updatedVehicles;

};


// =========================================================
// DELETE VEHICLE
// =========================================================

export const deleteVehicle = (
  id
) => {

  const vehicles =
    getVehicles();


  const updatedVehicles =
    vehicles.filter(
      (vehicle) =>
        String(vehicle.id) !==
        String(id)
    );


  saveVehicles(
    updatedVehicles
  );


  return updatedVehicles;

};


// =========================================================
// DELETE ALL VEHICLES
// =========================================================

export const clearVehicles = () => {

  try {

    localStorage.removeItem(
      STORAGE_KEY
    );

    return true;

  } catch (error) {

    console.error(
      "Error clearing vehicle data:",
      error
    );

    return false;

  }

};


// =========================================================
// VEHICLE STATISTICS
// =========================================================

export const getVehicleStatistics = (
  vehicles = []
) => {


  // -----------------------------------------------
  // TOTAL VEHICLES
  // -----------------------------------------------

  const totalVehicles =
    vehicles.length;


  // -----------------------------------------------
  // TOTAL UNIQUE OWNERS
  // -----------------------------------------------

  const ownerNames =
    vehicles
      .map(
        (vehicle) =>
          String(
            vehicle.ownerName || ""
          )
            .trim()
            .toLowerCase()
      )
      .filter(Boolean);


  const uniqueOwners =
    new Set(ownerNames);


  const totalOwners =
    uniqueOwners.size;


  // -----------------------------------------------
  // TOTAL CARS
  // -----------------------------------------------

  const cars =
    vehicles.filter(
      (vehicle) =>
        String(
          vehicle.vehicleType || ""
        )
          .trim()
          .toLowerCase() ===
        "car"
    ).length;


  // -----------------------------------------------
  // ACTIVE VEHICLES
  // -----------------------------------------------

  const activeVehicles =
    vehicles.filter(
      (vehicle) =>
        String(
          vehicle.status || ""
        )
          .trim()
          .toLowerCase() ===
        "active"
    ).length;


  // -----------------------------------------------
  // INACTIVE VEHICLES
  // -----------------------------------------------

  const inactiveVehicles =
    vehicles.filter(
      (vehicle) =>
        String(
          vehicle.status || ""
        )
          .trim()
          .toLowerCase() ===
        "inactive"
    ).length;


  // -----------------------------------------------
  // VEHICLE TYPE COUNTS
  // -----------------------------------------------

  const bikes =
    vehicles.filter(
      (vehicle) =>
        String(
          vehicle.vehicleType || ""
        )
          .trim()
          .toLowerCase() ===
        "bike"
    ).length;


  const scooters =
    vehicles.filter(
      (vehicle) =>
        String(
          vehicle.vehicleType || ""
        )
          .trim()
          .toLowerCase() ===
        "scooter"
    ).length;


  const autos =
    vehicles.filter(
      (vehicle) =>
        String(
          vehicle.vehicleType || ""
        )
          .trim()
          .toLowerCase() ===
        "auto"
    ).length;


  const trucks =
    vehicles.filter(
      (vehicle) =>
        String(
          vehicle.vehicleType || ""
        )
          .trim()
          .toLowerCase() ===
        "truck"
    ).length;


  const buses =
    vehicles.filter(
      (vehicle) =>
        String(
          vehicle.vehicleType || ""
        )
          .trim()
          .toLowerCase() ===
        "bus"
    ).length;


  const vans =
    vehicles.filter(
      (vehicle) =>
        String(
          vehicle.vehicleType || ""
        )
          .trim()
          .toLowerCase() ===
        "van"
    ).length;


  // -----------------------------------------------
  // RETURN ALL STATISTICS
  // -----------------------------------------------

  return {

    totalVehicles,

    totalOwners,

    cars,

    bikes,

    scooters,

    autos,

    trucks,

    buses,

    vans,

    activeVehicles,

    inactiveVehicles

  };

};