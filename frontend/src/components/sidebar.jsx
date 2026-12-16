import {
  LayoutDashboard,
  Package,
  Warehouse,
  ShoppingCart,
  ShoppingBag,
  Truck,
  BarChart3,
  Settings
} from "lucide-react";

import { useState } from "react";

function Sidebar() {

  const [activeMenu, setActiveMenu] = useState("Dashboard");

  return (
    <aside className="sidebar">

      <div className="brand">
        <div className="brand-logo">👟</div>
        <h2>Sagar Boot House</h2>
      </div>

      <nav>
        <ul>

          <li
            className={activeMenu === "Dashboard" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveMenu("Dashboard")}
          >
            <LayoutDashboard />
            <span>Dashboard</span>
          </li>

          <li
            className={activeMenu === "Products" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveMenu("Products")}
          >
            <Package />
            <span>Products</span>
          </li>

          <li
            className={activeMenu === "Inventory" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveMenu("Inventory")}
          >
            <Warehouse />
            <span>Inventory</span>
          </li>

          <li
            className={activeMenu === "Sales" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveMenu("Sales")}
          >
            <ShoppingCart />
            <span>Sales</span>
          </li>

          <li
            className={activeMenu === "Purchases" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveMenu("Purchases")}
          >
            <ShoppingBag />
            <span>Purchases</span>
          </li>

          <li
            className={activeMenu === "Suppliers" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveMenu("Suppliers")}
          >
            <Truck />
            <span>Suppliers</span>
          </li>

          <li
            className={activeMenu === "Reports" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveMenu("Reports")}
          >
            <BarChart3 />
            <span>Reports</span>
          </li>

          <li
            className={activeMenu === "Settings" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveMenu("Settings")}
          >
            <Settings />
            <span>Settings</span>
          </li>

        </ul>
      </nav>

    </aside>
  );
}

export default Sidebar;