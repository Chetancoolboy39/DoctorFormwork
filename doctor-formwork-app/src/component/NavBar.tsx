import { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import { NavBarProps } from "../App";

// Add global declaration for window.bootstrap
declare global {
  interface Window {
    bootstrap?: {
      Collapse?: {
        getOrCreateInstance: (element: HTMLElement) => { hide: () => void };
      };
    };
  }
}

function NavBar({ imagePath, navItem }: NavBarProps) {
  const [selectedIndex, setSelectedIndex] = useState(-1);

  // Hide navbar collapse after click (mobile)
  const handleNavClick = (index?: number) => {
    if (typeof index === "number") setSelectedIndex(index);
    const navbarCollapse = document.getElementById("navbarSupportedContent");
    if (navbarCollapse && window.innerWidth < 768) {
      // Bootstrap 5 collapse API
      // @ts-ignore
      const collapse =
        window.bootstrap?.Collapse?.getOrCreateInstance(navbarCollapse);
      if (collapse) collapse.hide();
    }
  };

  return (
    <nav className="navbar navbar-expand-md navbar-light bg-white shadow custom-navbar fixed-top">
      <div className="container-fluid">
        <a className="navbar-brand ms-5" href="home">
          <img
            src={imagePath}
            width="250"
            height="60"
            className="d-inline-block align-center"
            alt="Logo"
          />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse align-items-start flex-column flex-md-row"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav me-auto mb-2 mb-md-1 ms-5">
            {navItem.map((items, index) => (
              <li
                key={items.itemName}
                className="nav-item"
                onClick={() => handleNavClick(index)}
              >
                <Link
                  className={
                    selectedIndex === index
                      ? "nav-link active fw-bold custom-nav-item ms-3"
                      : "nav-link custom-nav-item ms-3"
                  }
                  to={items.rouetPath}
                >
                  {items.itemName}
                </Link>
              </li>
            ))}
            <li className="nav-item" onClick={() => handleNavClick()}>
              <Link to="/contact" className="nav-link">
                Contact Us
              </Link>
            </li>
          </ul>
          <form className="d-flex" role="search">
            <input
              className="form-control me"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
