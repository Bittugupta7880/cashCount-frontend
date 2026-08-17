import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="main-navbar">

      <div className="navbar-inner">

        {/* LOGO */}

        <Link to="/" className="brand">

          <div className="brand-icon">
            ₹
          </div>

          <div className="brand-content">

            <div className="brand-title">
              Money Counter
            </div>

            <div className="brand-subtitle">
              Smart Cash Management
            </div>

          </div>

        </Link>


        {/* NAVIGATION */}

        <nav className="navbar-menu">

          {/* COUNTER */}

          <NavLink
            to="/"
            className={({ isActive }) =>
              `navbar-link ${
                isActive ? "active" : ""
              }`
            }
          >
            <i className="bi bi-calculator"></i>

            <span>
              Counter
            </span>
          </NavLink>


          {/* HISTORY */}

          <NavLink
            to="/history"
            className={({ isActive }) =>
              `navbar-link ${
                isActive ? "active" : ""
              }`
            }
          >
            <i className="bi bi-clock-history"></i>

            <span>
              History
            </span>
          </NavLink>


          {/* ACCOUNT */}

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `navbar-account ${
                isActive ? "active" : ""
              }`
            }
          >

            <div className="navbar-user-image">
              <i className="bi bi-person-fill"></i>
            </div>

            <span>
              Account
            </span>

          </NavLink>

        </nav>

      </div>

    </header>
  );
}

export default Navbar;