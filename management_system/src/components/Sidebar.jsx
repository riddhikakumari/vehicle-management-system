import {
  LayoutDashboard,
  Car,
  PlusCircle
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <Car size={30} />
        <span>VehicleMS</span>
      </div>

      <nav className="sidebar-menu">

        <a href="/">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </a>

        <a href="/vehicles">
          <Car size={20} />
          <span>Vehicles</span>
        </a>

        <a href="/add-vehicle">
          <PlusCircle size={20} />
          <span>Add Vehicle</span>
        </a>

      </nav>

    </aside>
  );
}

export default Sidebar;