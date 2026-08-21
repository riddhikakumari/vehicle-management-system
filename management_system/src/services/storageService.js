const STORAGE_KEY = "vehicle_management_data";

/**
 * Get all vehicles from LocalStorage
 */
export const getVehicles = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) {
      return [];
    }

    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading vehicle data:", error);
    return [];
  }
};


/**
 * Save all vehicles to LocalStorage
 */
export const saveVehicles = (vehicles) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(vehicles)
    );

    return true;
  } catch (error) {
    console.error("Error saving vehicle data:", error);
    return false;
  }
};


/**
 * Add a new vehicle
 */
export const addVehicle = (vehicle) => {

  const vehicles = getVehicles();

  const newVehicle = {
    ...vehicle,
    id: Date.now()
  };

  const updatedVehicles = [
    ...vehicles,
    newVehicle
  ];

  saveVehicles(updatedVehicles);

  return newVehicle;
};


/**
 * Update an existing vehicle
 */
export const updateVehicle = (id, updatedVehicle) => {

  const vehicles = getVehicles();

  const updatedVehicles = vehicles.map((vehicle) =>
    vehicle.id === id
      ? { ...vehicle, ...updatedVehicle }
      : vehicle
  );

  saveVehicles(updatedVehicles);

  return updatedVehicles;
};


/**
 * Delete a vehicle
 */
export const deleteVehicle = (id) => {

  const vehicles = getVehicles();

  const updatedVehicles = vehicles.filter(
    (vehicle) => vehicle.id !== id
  );

  saveVehicles(updatedVehicles);

  return updatedVehicles;
};


/**
 * Delete all vehicle data
 */
export const clearVehicles = () => {
  localStorage.removeItem(STORAGE_KEY);
};