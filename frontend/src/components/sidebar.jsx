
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

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="brand">
        <div className="brand-logo">👟</div>
        <h2>Sagar Boot House</h2>
      </div>

      <nav>
        <ul>
          <li className="nav-item active">
            <LayoutDashboard />
            <span>Dashboard</span>
          </li>

          <li className="nav-item">
            <Package />
            <span>Products</span>
          </li>

          <li className="nav-item">
            <Warehouse />
            <span>Inventory</span>
          </li>

          <li className="nav-item">
            <ShoppingCart />
            <span>Sales</span>
          </li>

          <li className="nav-item">
            <ShoppingBag />
            <span>Purchases</span>
          </li>

          <li className="nav-item">
            <Truck />
            <span>Suppliers</span>
          </li>

          <li className="nav-item">
            <BarChart3 />
            <span>Reports</span>
          </li>

          <li className="nav-item">
            <Settings />
            <span>Settings</span>
          </li>
        </ul>
      </nav>

    </aside>
  );
}

export default Sidebar;
