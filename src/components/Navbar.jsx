import { NavLink, Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4 py-2">

      {/* Logo */}
      <Link className="navbar-brand fw-bold text-dark" to="/">
        FinAstra
      </Link>

      {/* Toggle button */}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">

        {/* LEFT */}
        <ul className="navbar-nav me-auto align-items-lg-center gap-lg-2">

          <li className="nav-item">
            <NavLink className="nav-link custom-link" to="/">Home</NavLink>
          </li>

          {/* Member */}
          <li className="nav-item dropdown">
            <a className="nav-link dropdown-toggle custom-link" href="#" data-bs-toggle="dropdown">
              Member
            </a>
            <ul className="dropdown-menu shadow border-0 rounded-3">
              <li><NavLink className="dropdown-item" to="/member">All Members</NavLink></li>
              <li><NavLink className="dropdown-item" to="/add-member">Add Member</NavLink></li>
            </ul>
          </li>

          {/* Saving */}
          <li className="nav-item dropdown">
            <a className="nav-link dropdown-toggle custom-link" href="#" data-bs-toggle="dropdown">
              Saving
            </a>
            <ul className="dropdown-menu shadow border-0 rounded-3">
              <li><NavLink className="dropdown-item" to="/saving">View Saving</NavLink></li>
            </ul>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link custom-link" to="/loan">Loan</NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link custom-link" to="/account">Accounts</NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link custom-link" to="/setting">Settings</NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link custom-link" to="/utility">Utilities</NavLink>
          </li>

        </ul>

        {/* RIGHT */}
        <div className="d-flex align-items-center gap-3">

          {/* Notification */}
          <span className="fs-5">🔔</span>

          {/* Profile */}
          <div className="dropdown">
            <a className="d-flex align-items-center gap-2 text-dark text-decoration-none dropdown-toggle"
               href="#" data-bs-toggle="dropdown">
              <div className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center"
                   style={{ width: "35px", height: "35px", fontSize: "14px" }}>
                B
              </div>
              <span className="fw-semibold">Bibek</span>
            </a>

            <ul className="dropdown-menu dropdown-menu-end shadow border-0 rounded-3">
              <li><a className="dropdown-item">Profile</a></li>
              <li><a className="dropdown-item text-danger">Logout</a></li>
            </ul>
          </div>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;