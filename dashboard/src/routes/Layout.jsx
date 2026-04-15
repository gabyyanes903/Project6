import { Outlet, Link } from "react-router-dom";

function Layout() {
  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="sidebar-title">Navigation</h2>

        <nav className="sidebar-nav">
          <Link to="/" className="sidebar-nav-link">Dashboard</Link>
          <Link to="/about" className="sidebar-nav-link">About</Link>
        </nav>
      </aside>

      {/* Main content area */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;