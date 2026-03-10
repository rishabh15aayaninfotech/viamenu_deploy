import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaCog,
  FaQuestionCircle,
  FaFileAlt,
  FaTimes,
  FaChevronDown,
  FaUtensils,
  FaConciergeBell,
  FaBuilding,
  FaHamburger,
  FaLeaf,
  FaDrumstickBite,
  FaSeedling,
  FaTag,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import logo from "./images/logo.png"

export default function Sidebar({ collapsed, onClose }) {
  const navigate = useNavigate();
  const [restaurantOpen, setRestaurantOpen] = useState(false);
  const [foodOpen, setFoodOpen] = useState(false);


  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
    onClose && onClose();
  };

  return (
    <aside className="crm-sidebar">
      {/* HEADER */}
      <div className="sidebar-header">
        <div className="logo"><img src={logo} alt="logo" className="img-fluid mb-2"/></div>
        <button className="sidebar-close" onClick={onClose}>
          <FaTimes />
        </button>
      </div>

      <nav>
        
        <NavLink to="/dashboard" className="menu-item" onClick={onClose}>
          <FaHome />
          {!collapsed && <span>Dashboard</span>}
        </NavLink>

        {/* RESTAURANT DROPDOWN */}
        {/* <div
          className={`menu-item dropdown ${restaurantOpen ? "open" : ""}`}
          onClick={() => setRestaurantOpen(!restaurantOpen)}
        >
          <FaUtensils />
          {!collapsed && (
            <>
              <span>Restaurant</span>
              <FaChevronDown className="dropdown-icon" />
            </>
          )}
        </div>

        {restaurantOpen && !collapsed && (
          <div className="submenu">
            <NavLink
              to="/restaurant/types"
              className="submenu-item"
              onClick={onClose}
            >
              <FaUtensils className="submenu-icon" />
              Restaurant Type
            </NavLink>

            <NavLink
              to="/restaurant/service-type"
              className="submenu-item"
              onClick={onClose}
            >
              <FaConciergeBell className="submenu-icon" />
              Service Type
            </NavLink>

            <NavLink
              to="/restaurant/business-type"
              className="submenu-item"
              onClick={onClose}
            >
              <FaBuilding className="submenu-icon" />
              Business Type
            </NavLink>

            <NavLink
              to="/restaurant/food-type"
              className="submenu-item"
              onClick={onClose}
            >
              <FaHamburger className="submenu-icon" />
              Food Type
            </NavLink>
          </div>
        )} */}
        <NavLink
          to="/restaurant/restaurants-list"
          className="menu-item"
          onClick={onClose}
        >
          <FaUtensils />
          {!collapsed && <span>All Restaurants</span>}
        </NavLink>

        <NavLink
          to="/restaurant/types"
          className="menu-item"
          onClick={onClose}
        >
          <FaUtensils />
          {!collapsed && <span>Restaurant Type</span>}
        </NavLink>

        <NavLink
          to="/restaurant/service-type"
          className="menu-item"
          onClick={onClose}
        >
          <FaConciergeBell />
          {!collapsed && <span>Service Type</span>}
        </NavLink>

        <NavLink
          to="/restaurant/business-type"
          className="menu-item"
          onClick={onClose}
        >
          <FaBuilding />
          {!collapsed && <span>Business Type</span>}
        </NavLink>

        {/* FOOD TYPE DROPDOWN */}
        <div
          className={`menu-item dropdown ${foodOpen ? "open" : ""}`}
          onClick={() => setFoodOpen(!foodOpen)}
        >
          <FaHamburger />
          {!collapsed && (
            <>
              <span>Food Type</span>
              <FaChevronDown className="dropdown-icon" />
            </>
          )}
        </div>

        {foodOpen && !collapsed && (
          <div className="submenu">
            <NavLink
              to="/restaurant/food-type/cuisine"
              className="submenu-item"
              onClick={onClose}
            >
              <FaLeaf className="submenu-icon" />
              Cuisine
            </NavLink>

            <NavLink
              to="/restaurant/food-type/dish-type"
              className="submenu-item"
              onClick={onClose}
            >
              <FaDrumstickBite className="submenu-icon" />
              Dish Type
            </NavLink>

            <NavLink
              to="/restaurant/food-type/diet-type"
              className="submenu-item"
              onClick={onClose}
            >
              <FaSeedling className="submenu-icon" />
              Diet Type
            </NavLink>
          </div>
        )}

        <NavLink
          to="/tags"
          className="menu-item"
          onClick={onClose}
        >
          <FaTag />
          {!collapsed && <span>Tags</span>}
        </NavLink>

      </nav>

      {/* BOTTOM */}
      <div className="sidebar-bottom">
        <div className="menu-item">
          <FaCog />
          {!collapsed && <span>Settings</span>}
        </div>

        {!collapsed && (
          <button className="impressum-btn" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </aside>
  );
}
