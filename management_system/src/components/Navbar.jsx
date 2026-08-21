import { Bell, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">

      <div>
        <h2>Vehicle Management System</h2>
        <p>Manage registered vehicles and owners</p>
      </div>

      <div className="navbar-right">
        <Bell size={22} />
        <UserCircle size={30} />
      </div>

    </header>
  );
}

export default Navbar;