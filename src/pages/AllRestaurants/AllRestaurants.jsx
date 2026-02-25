import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaSearch,
  FaSort,
  FaEye,
  FaTimes
} from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AllRestaurants.css";


const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_TOKEN =
  localStorage.getItem("accessToken") ||
  sessionStorage.getItem("accessToken");

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${API_TOKEN}`,
    "Content-Type": "application/json",
  },
});

export default function AllRestaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [perPage] = useState(10);

  // 🔹 VIEW MODAL STATES
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewRestaurant, setViewRestaurant] = useState(null);

  useEffect(() => {
    fetchRestaurants();
  }, [currentPage, searchTerm, sortBy, sortOrder]);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);

      const params = {
        page: currentPage,
        limit: perPage,
        search: searchTerm,
        sortBy,
        sortOrder,
      };

      const res = await axiosInstance.get(
        "/admin/restaurant/all",
        { params }
      );

      if (res.data.success) {
        setRestaurants(res.data.data.restaurants);
        setTotalPages(res.data.data.total_page);
      }
    } catch (error) {
      toast.error("Failed to fetch restaurants");
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  return (
    <div className="restaurant-type-page">
      <ToastContainer position="top-right" autoClose={3000} />

      {/* HEADER */}
      <div className="page-header">
        <div className="header-content">
          <div>
            <h1 className="page-title">All Restaurants</h1>
            <p className="page-subtitle">
              Manage and view all registered restaurants
            </p>
          </div>

          <div className="search-box-2">
            <FaSearch className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search restaurant..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
            {searchTerm && (
              <FaTimes
                className="clear-icon"
                onClick={() => setSearchTerm("")}
              />
            )}
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="main-card">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading restaurants...</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th onClick={() => handleSort("name")} className="sortable-header">
                    <div className="header-content">
                      Name <FaSort className="sort-icon" />
                    </div>
                  </th>
                  <th>ID</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th onClick={() => handleSort("createdAt")} className="sortable-header">
                    <div className="header-content">
                      Created <FaSort className="sort-icon" />
                    </div>
                  </th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {restaurants.map((res) => (
                  <tr key={res._id}>
                    <td>
                      <div className="type-info">
                        <div className="type-avatar">
                          {res.name.charAt(0)}
                        </div>
                        <div>
                          <p className="type-name">{res.name}</p>
                          <small className="type-id">
                            {res.restaurantId}
                          </small>
                        </div>
                      </div>
                    </td>
                    <td>{res.restaurantId}</td>
                    <td>{res.restaurantType?.name}</td>
                    <td>
                      <span className="badge bg-secondary">
                        {res.status}
                      </span>
                    </td>
                    <td>{formatDate(res.createdAt)}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-info"
                        onClick={() => {
                          setViewRestaurant(res);
                          setShowViewModal(true);
                        }}
                      >
                        <FaEye />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ================= VIEW MODAL (SAME AS RESTAURANT TYPE) ================= */}
      {showViewModal && viewRestaurant && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Restaurant Details</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowViewModal(false)}
                />
              </div>

              <div className="modal-body">
                <div className="type-details-view">
                  <div className="type-header">
                    <div className="type-avatar-large">
                      {viewRestaurant.name.charAt(0)}
                    </div>
                    <div className="type-info-large">
                      <h4 className="type-title">
                        {viewRestaurant.name}
                      </h4>
                      <span className="badge bg-secondary">
                        {viewRestaurant.status}
                      </span>
                    </div>
                  </div>

                  <div className="details-grid">
                    <div className="detail-row">
                      <span className="detail-label">Restaurant ID:</span>
                      <span className="detail-value">
                        {viewRestaurant.restaurantId}
                      </span>
                    </div>

                    <div className="detail-row">
                      <span className="detail-label">Restaurant Type:</span>
                      <span className="detail-value">
                        {viewRestaurant.restaurantType?.name}
                      </span>
                    </div>

                    <div className="detail-row">
                      <span className="detail-label">Service Type:</span>
                      <span className="detail-value">
                        {viewRestaurant.serviceType?.name}
                      </span>
                    </div>

                    <div className="detail-row">
                      <span className="detail-label">Cuisine:</span>
                      <span className="detail-value">
                        {viewRestaurant.cuisine?.name}
                      </span>
                    </div>

                    <div className="detail-row">
                      <span className="detail-label">Email:</span>
                      <span className="detail-value">
                        {viewRestaurant.email}
                      </span>
                    </div>

                    <div className="detail-row">
                      <span className="detail-label">Phone:</span>
                      <span className="detail-value">
                        {viewRestaurant.phone}
                      </span>
                    </div>

                    <div className="detail-row">
                      <span className="detail-label">Address:</span>
                      <span className="detail-value">
                        {viewRestaurant.address?.street},{" "}
                        {viewRestaurant.address?.city},{" "}
                        {viewRestaurant.address?.country}
                      </span>
                    </div>

                    <div className="detail-row">
                      <span className="detail-label">Created:</span>
                      <span className="detail-value">
                        {formatDate(viewRestaurant.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowViewModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
