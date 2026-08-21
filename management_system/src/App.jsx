import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Vehicles from "./pages/Vehicles";
import AddVehicle from "./pages/AddVehicle";
import VehicleDetails from "./pages/VehicleDetails";
import EditVehicle from "./pages/EditVehicle";
import OwnerProfile from "./pages/OwnerProfile";

import initialVehicles from "./data/vehicles.json";

import { initializeVehicles } from "./services/vehicleService";

function App() {

  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {

    const data = initializeVehicles(initialVehicles);

    setVehicles(data);

  }, []);

  return (
    <BrowserRouter>

      <div className="app">

        <Sidebar />

        <div className="main">

          <Navbar />

          <main className="content">

            <Routes>

  <Route
    path="/"
    element={
      <Dashboard vehicles={vehicles} />
    }
  />

  <Route
    path="/vehicles"
    element={
      <Vehicles vehicles={vehicles} />
    }
  />

 <Route
  path="/add-vehicle"
  element={
    <AddVehicle
      onVehicleAdded={setVehicles}
    />
  }
/>

  <Route
  path="/vehicle/:id"
  element={
    <VehicleDetails vehicles={vehicles} />
  }
/>

<Route
  path="/edit-vehicle/:id"
  element={
    <EditVehicle vehicles={vehicles} />
  }
/>
<Route
  path="/owner/:owner"
  element={
    <OwnerProfile
      vehicles={vehicles}
    />
  }
/>

</Routes>

          </main>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;