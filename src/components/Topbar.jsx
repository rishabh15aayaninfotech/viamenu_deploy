import { useState, useRef, useEffect } from "react";
import {
  FaSearch,
  FaBell,
  FaQuestionCircle,
  FaChevronLeft,
  FaUser,
  FaKey,
  FaSignOutAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Topbar({ onToggle }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <header className="crm-topbar">
      <button className="collapse-btn" onClick={onToggle}>
        <FaChevronLeft />
      </button>

      <div className="search-box">
        <FaSearch />
        <input placeholder="Search for lead or contact" />
      </div>

      <div className="topbar-actions" ref={dropdownRef}>
        <FaQuestionCircle />
        <FaBell />

        {/* USER AVATAR */}
        <div className="avatar" onClick={() => setOpen(!open)}>
          A
        </div>

        {/* DROPDOWN */}
        {open && (
          <div className="user-dropdown">
            <button className="dropdown-item" onClick={() => navigate("/my-profile")}>
              <FaUser /> My Profile
            </button>

            <button
              className="dropdown-item"
              onClick={() => navigate("/change-password")}
            >
              <FaKey /> Change Password
            </button>

            <div className="dropdown-divider" />

            <button className="dropdown-item logout" onClick={handleLogout}>
              <FaSignOutAlt /> Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
