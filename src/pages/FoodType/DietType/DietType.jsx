import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  FaEdit, 
  FaTrash, 
  FaPlus, 
  FaSearch, 
  FaFilter,
  FaCheckCircle,
  FaTimesCircle,
  FaSort,
  FaEye,
  FaTimes,
  FaAppleAlt,
  FaInfoCircle
} from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import Switch from 'react-switch';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './DietType.css';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_TOKEN = localStorage.getItem('accessToken');

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Authorization': `Bearer ${API_TOKEN}`,
    'Content-Type': 'application/json'
  }
});

export default function DietType() {
  const [dietTypes, setDietTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingDietType, setEditingDietType] = useState(null);
  const [currentDietType, setCurrentDietType] = useState({ 
    name: '', 
    description: '', 
    status: true 
  });
  const [dietTypeToDelete, setDietTypeToDelete] = useState(null);
  const [viewDietType, setViewDietType] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [perPage] = useState(10);

  useEffect(() => {
    fetchDietTypes();
  }, [currentPage, searchTerm, statusFilter, sortBy, sortOrder]);

  const fetchDietTypes = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: perPage,
        search: searchTerm,
        status: statusFilter !== 'all' ? statusFilter : '',
        sortBy,
        sortOrder
      };

      const response = await axiosInstance.get('/admin/restaurant/diet-type', { params });
      if (response.data.success) {
        setDietTypes(response.data.data.types);
        setTotalPages(response.data.data.total_page);
      }
    } catch (error) {
      toast.error('Failed to fetch diet types');
      console.error('Error fetching diet types:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDietTypeDetails = async (id) => {
    try {
      const response = await axiosInstance.get(`/admin/restaurant/diet-type/${id}`);
      if (response.data.success) {
        return response.data.data;
      }
    } catch (error) {
      toast.error('Failed to fetch diet type details');
      console.error('Error fetching diet type details:', error);
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingDietType) {
        await axiosInstance.put(`/admin/restaurant/diet-type/${editingDietType._id}`, {
          type: currentDietType.name,
          status: currentDietType.status ? 'active' : 'inactive'
        });
        toast.success('Diet type updated successfully!');
      } else {
        await axiosInstance.post('/admin/restaurant/diet-type', {
          type: currentDietType.name
        });
        toast.success('Diet type created successfully!');
      }
      setShowModal(false);
      resetForm();
      fetchDietTypes();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async () => {
    if (!dietTypeToDelete) return;

    try {
      await axiosInstance.delete(`/admin/restaurant/diet-type/${dietTypeToDelete._id}`);
      toast.success('Diet type deleted successfully!');
      setShowDeleteModal(false);
      setDietTypeToDelete(null);
      fetchDietTypes();
    } catch (error) {
      toast.error('Failed to delete diet type');
    }
  };

  const handleEdit = (dietType) => {
    setEditingDietType(dietType);
    setCurrentDietType({
      name: dietType.name,
      description: dietType.description || '',
      status: dietType.status === 'active'
    });
    setShowModal(true);
  };

  const handleView = async (dietType) => {
    const detailedDietType = await fetchDietTypeDetails(dietType._id);
    if (detailedDietType) {
      setViewDietType(detailedDietType);
      setShowViewModal(true);
    }
  };

  const handleAddNew = () => {
    setEditingDietType(null);
    setCurrentDietType({ 
      name: '', 
      description: '', 
      status: true 
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setEditingDietType(null);
    setCurrentDietType({ 
      name: '', 
      description: '', 
      status: true 
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  const handleStatusToggle = async (dietType) => {
    try {
      const newStatus = dietType.status === 'active' ? 'inactive' : 'active';
      await axiosInstance.put(`/admin/restaurant/diet-type/${dietType._id}`, {
        type: dietType.name,
        status: newStatus
      });
      toast.success(`Status changed to ${newStatus}`);
      fetchDietTypes();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const getStatusBadge = (status) => {
    return status === 'active' ? (
      <span className="badge bg-success badge-sm">
        <FaCheckCircle className="me-1" /> Active
      </span>
    ) : (
      <span className="badge bg-secondary badge-sm">
        <FaTimesCircle className="me-1" /> Inactive
      </span>
    );
  };

  const truncateText = (text, maxLength = 50) => {
    if (!text) return 'No description';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="restaurant-type-page">
      <ToastContainer position="top-right" autoClose={3000} />
      
      <div className="page-header">
        <div className="header-content">
          <div>
            <h1 className="page-title">
              <FaAppleAlt className="me-2" />
              Diet Types
            </h1>
            <p className="page-subtitle">Manage different diet types for restaurants</p>
          </div>

          <div className="search-box-2">
            <FaSearch className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search diet types..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <FaTimes 
                className="clear-icon"
                onClick={() => setSearchTerm('')}
              />
            )}
          </div>
          
          <div className="filter-controls">
            <div className="filter-group">
              <FaFilter className="filter-icon" />
              <select
                className="filter-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          
          <button 
            className="btn add-btn"
            onClick={handleAddNew}
          >
            <FaPlus className="me-2" /> Add Diet Type
          </button>
        </div>
      </div>

      <div className="main-card">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading diet types...</p>
          </div>
        ) : (
          <>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th 
                      className="sortable-header"
                      onClick={() => handleSort('name')}
                    >
                      <div className="header-content">
                        Name
                        <FaSort className="sort-icon" />
                      </div>
                    </th>
                    <th>Description</th>
                    <th 
                      className="sortable-header"
                      onClick={() => handleSort('status')}
                    >
                      <div className="header-content">
                        Status
                        <FaSort className="sort-icon" />
                      </div>
                    </th>
                    <th 
                      className="sortable-header"
                      onClick={() => handleSort('createdAt')}
                    >
                      <div className="header-content">
                        Created Date
                        <FaSort className="sort-icon" />
                      </div>
                    </th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {dietTypes.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="empty-state">
                        <FaSearch className="empty-icon" />
                        <p className="empty-text">No diet types found</p>
                        <p className="empty-subtext">Try adjusting your filters or add a new diet type</p>
                      </td>
                    </tr>
                  ) : (
                    dietTypes.map((dietType) => (
                      <tr key={dietType._id} className="table-row">
                        <td>
                          <div className="type-info">
                            <div className="type-avatar diet-avatar">
                              <FaAppleAlt />
                            </div>
                            <div>
                              <p className="type-name">{dietType.name}</p>
                              <small className="type-id">ID: {dietType._id.substring(0, 8)}...</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="description-cell">
                            {dietType.description ? (
                              <>
                                <span className="description-text">
                                  {truncateText(dietType.description)}
                                </span>
                                {dietType.description.length > 50 && (
                                  <FaInfoCircle 
                                    className="info-icon" 
                                    title={dietType.description}
                                  />
                                )}
                              </>
                            ) : (
                              <span className="text-muted">No description</span>
                            )}
                          </div>
                        </td>
                        <td>
                          <div className="status-cell">
                            <Switch
                              onChange={() => handleStatusToggle(dietType)}
                              checked={dietType.status === 'active'}
                              className="status-toggle"
                              onColor="#28a745"
                              offColor="#6c757d"
                              height={24}
                              width={48}
                              handleDiameter={20}
                            />
                            <span className="status-badge">
                              {getStatusBadge(dietType.status)}
                            </span>
                          </div>
                        </td>
                        <td>
                          <div className="date-cell">
                            {formatDate(dietType.createdAt)}
                          </div>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="btn btn-sm btn-outline-info view-btn"
                              onClick={() => handleView(dietType)}
                              title="View Details"
                            >
                              <FaEye />
                            </button>
                            <button
                              className="btn btn-sm btn-outline-primary edit-btn"
                              onClick={() => handleEdit(dietType)}
                              title="Edit"
                            >
                              <FaEdit />
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger delete-btn"
                              onClick={() => {
                                setDietTypeToDelete(dietType);
                                setShowDeleteModal(true);
                              }}
                              title="Delete"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="pagination-container">
                <nav>
                  <ul className="pagination">
                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        Previous
                      </button>
                    </li>
                    {[...Array(totalPages)].map((_, index) => (
                      <li 
                        key={index} 
                        className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}
                      >
                        <button
                          className="page-link"
                          onClick={() => setCurrentPage(index + 1)}
                        >
                          {index + 1}
                        </button>
                      </li>
                    ))}
                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            )}
          </>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <FaAppleAlt className="me-2" />
                  {editingDietType ? 'Edit Diet Type' : 'Add Diet Type'}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                />
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label">Diet Type Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={currentDietType.name}
                      onChange={(e) => setCurrentDietType({...currentDietType, name: e.target.value})}
                      placeholder="e.g., Vegan, Vegetarian, Gluten-Free"
                      required
                      autoFocus
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Description (Optional)</label>
                    <textarea
                      className="form-control"
                      value={currentDietType.description}
                      onChange={(e) => setCurrentDietType({...currentDietType, description: e.target.value})}
                      placeholder="Brief description of the diet type"
                      rows="3"
                    />
                  </div>
                  
                  {editingDietType && (
                    <div className="form-group">
                      <label className="form-label d-block mb-2">Status</label>
                      <div className="status-toggle-group">
                        <Switch
                          onChange={(checked) => setCurrentDietType({...currentDietType, status: checked})}
                          checked={currentDietType.status}
                          className="modal-toggle"
                          onColor="#28a745"
                          offColor="#6c757d"
                          height={24}
                          width={48}
                          handleDiameter={20}
                        />
                        <span className="toggle-label">
                          {currentDietType.status ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary cancel-btn"
                    onClick={() => {
                      setShowModal(false);
                      resetForm();
                    }}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary save-btn">
                    {editingDietType ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && dietTypeToDelete && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title text-danger">
                  <FaTrash className="me-2" />
                  Delete Diet Type
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                />
              </div>
              <div className="modal-body">
                <div className="delete-confirmation">
                  <p className="confirmation-text">
                    Are you sure you want to delete <strong>"{dietTypeToDelete.name}"</strong>?
                  </p>
                  <p className="confirmation-subtext">
                    This action cannot be undone and will permanently remove this diet type.
                  </p>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary cancel-btn"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger delete-confirm-btn"
                  onClick={handleDelete}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {showViewModal && viewDietType && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <FaAppleAlt className="me-2" />
                  Diet Type Details
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowViewModal(false)}
                />
              </div>
              <div className="modal-body">
                <div className="type-details-view">
                  <div className="type-header">
                    <div className="type-avatar-large diet-avatar-large">
                      <FaAppleAlt />
                    </div>
                    <div className="type-info-large">
                      <h4 className="type-title">{viewDietType.name}</h4>
                      {getStatusBadge(viewDietType.status)}
                    </div>
                  </div>
                  
                  <div className="details-grid">
                    <div className="detail-row">
                      <span className="detail-label">Diet Type ID:</span>
                      <span className="detail-value">{viewDietType._id}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Description:</span>
                      <span className="detail-value">
                        {viewDietType.description || 'No description'}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Status:</span>
                      <span className="detail-value">
                        {viewDietType.status === 'active' ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Created:</span>
                      <span className="detail-value">{formatDate(viewDietType.createdAt)}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Last Updated:</span>
                      <span className="detail-value">{formatDate(viewDietType.updatedAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setShowViewModal(false);
                    handleEdit(viewDietType);
                  }}
                >
                  Edit Diet Type
                </button>
                <button
                  type="button"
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