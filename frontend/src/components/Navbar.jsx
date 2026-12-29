import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="nav-inner">
        <NavLink to="/" className="brand">
          <span className="brand-icon">⌕</span>
          <span>Campus<span className="brand-light">Find</span></span>
        </NavLink>
        <nav>
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/report">Report Item</NavLink>
          <NavLink to="/browse">Browse Items</NavLink>
        </nav>
      </div>
    </header>
  );
}
