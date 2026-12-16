function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <h2>Dashboard</h2>
        <p>Welcome back! Here's your shop overview.</p>
      </div>

      <div className="navbar-right">
        <span className="notification">🔔</span>

        <div className="profile">
          <div className="profile-avatar">S</div>
          <span>Admin</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;