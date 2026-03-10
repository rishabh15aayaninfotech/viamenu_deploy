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
import { useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [metadata, setMetadata] = useState({
    total_records: 0,
    current_page: 1,
    per_page: 10,
    total_page: 1
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");

  const [currentPage, setCurrentPage] = useState(1);
  const [perPage] = useState(10);

  useEffect(() => {
    fetchRestaurants();
  }, [currentPage, searchTerm, sortBy, sortOrder]);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);

      const params = {
        page: currentPage,
        limit: perPage,
        ...(searchTerm && { search: searchTerm }),
        sortBy,
        sortOrder,
      };

      const res = await axiosInstance.get("/admin/restaurant/all", { params });

      if (res.data.statusCode === 200) {
        setRestaurants(res.data.data.restaurants);
        setMetadata({
          total_records: res.data.data.total_records,
          current_page: res.data.data.current_page,
          per_page: res.data.data.per_page,
          total_page: res.data.data.total_page
        });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch restaurants");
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

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Updated helper function to handle different data types
  const getFieldValue = (field) => {
    if (!field) return "N/A";

    // If it's a string (like in your response), return it directly
    if (typeof field === 'string') {
      return field;
    }

    // If it's an array of objects with name property
    if (Array.isArray(field)) {
      return field.map(item => item.name).join(", ") || "N/A";
    }

    // If it's an object with name property
    if (typeof field === 'object' && field.name) {
      return field.name;
    }

    return "N/A";
  };

  // Get status badge color
  const getStatusBadgeColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'ACTIVE':
        return 'success';
      case 'INACTIVE':
        return 'secondary';
      case 'DRAFT':
        return 'warning';
      case 'SUSPENDED':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  // Handle view restaurant - navigate to details page
  const handleViewRestaurant = (restaurantId) => {
    navigate(`/restaurants/restaurant-details/${restaurantId}`);
  };

  return (
    <div className="restaurant-type-page">
      <ToastContainer position="top-right" autoClose={3000} />

      {/* HEADER */}
      <div className="page-header">
        <div className="header-content">
          <div>
            <h1 className="page-title">All Restaurants</h1>
            <p className="page-subtitle">
              Manage and view all registered restaurants (Total : {metadata.total_records || 0} )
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
          <>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th onClick={() => handleSort("name")} className="sortable-header">
                      <div className="header-content">
                        Name <FaSort className="sort-icon" />
                      </div>
                    </th>
                    <th>Email</th>
                    <th>Type</th>
                    <th>Service Type</th>
                    <th>Business Type</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {restaurants.length > 0 ? (
                    restaurants.map((res) => (
                      <tr key={res._id}>
                        <td>
                          <div className="type-info">
                            <div className="type-avatar">
                              {res.name?.charAt(0)?.toUpperCase() || "?"}
                            </div>
                            <div>
                              <p className="type-name">{res.name || "Unnamed Restaurant"}</p>
                              {res.restaurantId && (
                                <small className="type-id">
                                  ID: {res.restaurantId}
                                </small>
                              )}
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="type-email">
                            {res.email || "N/A"}
                          </span>
                        </td>
                        <td>
                          <span className="type-cell">
                            {getFieldValue(res.restaurantType)}
                          </span>
                        </td>
                        <td>
                          <span className="service-cell">
                            {getFieldValue(res.serviceType)}
                          </span>
                        </td>
                        <td>
                          <span className="business-cell">
                            {getFieldValue(res.businessType)}
                          </span>
                        </td>
                        <td>
                          <span className={`badge bg-${getStatusBadgeColor(res.status)}`}>
                            {res.status || "N/A"}
                          </span>
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-outline-info action-btn"
                            onClick={() => handleViewRestaurant(res._id)}
                            title="View Details"
                          >
                            <FaEye /> View
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="text-center py-4">
                        <div className="empty-state">
                          <p>No restaurants found</p>
                          <small>Try adjusting your search or filters</small>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            {metadata.total_page > 1 && (
  <div className="pagination-container d-flex justify-content-between align-items-center">

    <div className="table-info">
      Showing{" "}
      {(metadata.current_page - 1) * metadata.per_page + 1}
      {" - "}
      {Math.min(
        metadata.current_page * metadata.per_page,
        metadata.total_records
      )}
      {" "}of {metadata.total_records} restaurants
    </div>

    <div className="pagination-buttons">

      <button
        className="btn btn-sm btn-outline-secondary"
        disabled={metadata.current_page === 1}
        onClick={() => setCurrentPage(metadata.current_page - 1)}
      >
        Previous
      </button>

      <span className="mx-3 fw-semibold">
        Page {metadata.current_page} of {metadata.total_page}
      </span>

      <button
        className="btn btn-sm btn-outline-secondary"
        disabled={metadata.current_page === metadata.total_page}
        onClick={() => setCurrentPage(metadata.current_page + 1)}
      >
        Next
      </button>

    </div>
  </div>
)}
          </>
        )}
      </div>
    </div>
  );
}