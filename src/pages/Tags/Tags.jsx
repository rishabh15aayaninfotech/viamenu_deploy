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
  FaTag,
  FaInfoCircle,
  FaUpload
} from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import Switch from 'react-switch';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Tags.css';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_TOKEN = localStorage.getItem('accessToken');

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Authorization': `Bearer ${API_TOKEN}`
  }
});

export default function Tags() {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingTag, setEditingTag] = useState(null);
  const [currentTag, setCurrentTag] = useState({ 
    name: '', 
    icon: null,
    iconPreview: null,
    isActive: true 
  });
  const [tagToDelete, setTagToDelete] = useState(null);
  const [viewTag, setViewTag] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [perPage] = useState(10);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchTags();
  }, [currentPage, searchTerm, statusFilter, sortBy, sortOrder]);

  const fetchTags = async () => {
  try {
    setLoading(true);

    const response = await axiosInstance.get(`/admin/tags/list`, {
      params: {
        page: currentPage,
        limit: perPage,
        search: searchTerm,
        status: statusFilter !== "all" ? statusFilter : undefined,
      },
    });

    if (response.data.success) {
      setTags(response.data.data.tags);
      setTotalPages(response.data.data.total_page);
      setCurrentPage(response.data.data.current_page);
    }
  } catch (error) {
    toast.error("No tags found");
  } finally {
    setLoading(false);
  }
};

  const handleIconChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCurrentTag({
        ...currentTag,
        icon: file,
        iconPreview: URL.createObjectURL(file)
      });
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const formData = new FormData();

    formData.append("name", currentTag.name);

    // send icon only if user selected new one
    if (currentTag.icon) {
      formData.append("icon", currentTag.icon);
    }

    // 🔥 IMPORTANT: always send boolean
    formData.append("isActive", currentTag.isActive ? true : false);

    if (editingTag) {
      await axiosInstance.put(
        `/admin/tags/update/${editingTag._id}`,
        formData
      );
      toast.success("Tag updated successfully!");
    } else {
      await axiosInstance.post("/admin/tags/create", formData);
      toast.success("Tag created successfully!");
    }

    setShowModal(false);
    resetForm();
    fetchTags();

  } catch (error) {
    toast.error(error.response?.data?.message || "Operation failed");
  }
};

  const handleDelete = async () => {
    if (!tagToDelete) return;

    try {
      const response = await axiosInstance.delete(
        `/admin/tags/delete/${tagToDelete._id}`
      );
      
      if (response.status === 200) {
        toast.success('Tag deleted successfully!');
        setShowDeleteModal(false);
        setTagToDelete(null);
        fetchTags();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete tag');
      console.error('Delete error:', error);
    }
  };

  const handleEdit = (tag) => {
    setEditingTag(tag);
    setCurrentTag({
      name: tag.name,
      iconPreview: tag.icon || null,
      icon: null,
      isActive: tag.isActive === true
    });
    setShowModal(true);
  };

  const handleView = (tag) => {
    // Since there's no separate view endpoint, use the tag data directly
    setViewTag(tag);
    setShowViewModal(true);
  };

  const handleAddNew = () => {
    setEditingTag(null);
    setCurrentTag({ 
      name: '', 
      icon: null,
      iconPreview: null,
      isActive: true 
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setEditingTag(null);
    setCurrentTag({ 
      name: '', 
      icon: null,
      iconPreview: null,
      isActive: true 
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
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

 const handleStatusToggle = async (tag) => {
  try {
    const formData = new FormData();
    formData.append("name", tag.name);
    formData.append("isActive", !tag.isActive);

    await axiosInstance.put(`/admin/tags/update/${tag._id}`, formData);

    toast.success("Status updated");
    fetchTags();
  } catch (error) {
    toast.error("Failed to update status");
  }
};

  const getStatusBadge = (isActive) => {
    return isActive === true ? (
      <span className="badge bg-success badge-sm">
        <FaCheckCircle className="me-1" /> Active
      </span>
    ) : (
      <span className="badge bg-secondary badge-sm">
        <FaTimesCircle className="me-1" /> Inactive
      </span>
    );
  };

  return (
    <div className="tags-page">
      <ToastContainer position="top-right" autoClose={3000} />
      
      <div className="page-header">
        <div className="header-content">
          <div>
            <h1 className="page-title">
              <FaTag className="me-2" />
              Tags
            </h1>
            <p className="page-subtitle">Manage different tags for restaurants</p>
          </div>

          <div className="search-box-2">
            <FaSearch className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search tags..."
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
            <FaPlus className="me-2" /> Add Tag
          </button>
        </div>
      </div>

      <div className="main-card">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading tags...</p>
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
                    <th>Icon</th>
                    <th>Type</th>
                    <th 
                      className="sortable-header"
                      onClick={() => handleSort('isActive')}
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
                  {tags.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="empty-state">
                        <FaSearch className="empty-icon" />
                        <p className="empty-text">No tags found</p>
                        <p className="empty-subtext">Try adjusting your filters or add a new tag</p>
                      </td>
                    </tr>
                  ) : (
                    tags.map((tag) => (
                      <tr key={tag._id} className="table-row">
                        <td>
                          <div className="type-info">
                            <div className="type-avatar">
                              {tag.icon ? (
                                <img 
                                  src={tag.icon} 
                                  alt={tag.name}
                                  style={{ width: '100%', height: '100%', borderRadius: '8px', objectFit: 'cover' }}
                                />
                              ) : (
                                <FaTag />
                              )}
                            </div>
                            <div>
                              <p className="type-name">{tag.name}</p>
                              <small className="type-id">
                                {tag.originalName && tag.originalName !== tag.name && (
                                  <>Original: {tag.originalName}<br /></>
                                )}
                                ID: {tag._id.substring(0, 8)}...
                              </small>
                            </div>
                          </div>
                        </td>
                        <td>
                          {tag.icon ? (
                            <a href={tag.icon} target="_blank" rel="noopener noreferrer">
                              <img 
                                src={tag.icon} 
                                alt="icon" 
                                style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }}
                              />
                            </a>
                          ) : (
                            <span className="text-muted">No icon</span>
                          )}
                        </td>
                        <td>
                          <span className={`badge ${tag.type === 'global' ? 'bg-info' : 'bg-warning'}`}>
                            {tag.type || 'global'}
                          </span>
                        </td>
                        <td>
                          <div className="status-cell">
                            <Switch
                              onChange={() => handleStatusToggle(tag)}
                              checked={tag.isActive === true}
                              className="status-toggle"
                              onColor="#28a745"
                              offColor="#6c757d"
                              height={24}
                              width={48}
                              handleDiameter={20}
                            />
                            <span className="status-badge">
                              {getStatusBadge(tag.isActive)}
                            </span>
                          </div>
                        </td>
                        <td>
                          <div className="date-cell">
                            {formatDate(tag.createdAt)}
                          </div>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="btn btn-sm btn-outline-info view-btn"
                              onClick={() => handleView(tag)}
                              title="View Details"
                            >
                              <FaEye />
                            </button>
                            <button
                              className="btn btn-sm btn-outline-primary edit-btn"
                              onClick={() => handleEdit(tag)}
                              title="Edit"
                            >
                              <FaEdit />
                            </button>
                            {/* <button
                              className="btn btn-sm btn-outline-danger delete-btn"
                              onClick={() => {
                                setTagToDelete(tag);
                                setShowDeleteModal(true);
                              }}
                              title="Delete"
                            >
                              <FaTrash />
                            </button> */}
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
                  <FaTag className="me-2" />
                  {editingTag ? 'Edit Tag' : 'Add New Tag'}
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
                    <label className="form-label">Tag Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={currentTag.name}
                      onChange={(e) => setCurrentTag({...currentTag, name: e.target.value})}
                      placeholder="e.g., Vegan, Spicy, Popular"
                      required
                      autoFocus
                    />
                  </div>
                  
                  
                  <div className="form-group">
                    <label className="form-label">Tag Icon</label>
                    <div className="icon-upload-area">
                      {currentTag.iconPreview && (
                        <div className="icon-preview mb-2">
                          <img 
                            src={currentTag.iconPreview} 
                            alt="Preview" 
                            style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }}
                          />
                        </div>
                      )}
                      <input
                        type="file"
                        className="form-control"
                        accept="image/*"
                        onChange={handleIconChange}
                      />
                      <small className="text-muted">
                        Leave empty to keep existing icon (when editing)
                      </small>
                    </div>
                  </div>
                  
                  {editingTag && (
                    <div className="form-group">
                      <label className="form-label d-block mb-2">Status</label>
                      <div className="status-toggle-group">
                        <Switch
                          onChange={(checked) => setCurrentTag({...currentTag, isActive: checked})}
                          checked={currentTag.isActive}
                          className="modal-toggle"
                          onColor="#28a745"
                          offColor="#6c757d"
                          height={24}
                          width={48}
                          handleDiameter={20}
                        />
                        <span className="toggle-label">
                          {currentTag.isActive ? 'Active' : 'Inactive'}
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
                    disabled={uploading}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary save-btn"
                    disabled={uploading}
                  >
                    {uploading ? 'Saving...' : (editingTag ? 'Update Tag' : 'Create Tag')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && tagToDelete && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title text-danger">
                  <FaTrash className="me-2" />
                  Delete Tag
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
                    Are you sure you want to delete <strong>"{tagToDelete.name}"</strong>?
                  </p>
                  <p className="confirmation-subtext">
                    This action cannot be undone and will permanently remove this tag.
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
      {showViewModal && viewTag && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <FaTag className="me-2" />
                  Tag Details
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
                    <div className="type-avatar-large">
                      {viewTag.icon ? (
                        <img 
                          src={viewTag.icon} 
                          alt={viewTag.name}
                          style={{ width: '100%', height: '100%', borderRadius: '12px', objectFit: 'cover' }}
                        />
                      ) : (
                        <FaTag />
                      )}
                    </div>
                    <div className="type-info-large">
                      <h4 className="type-title">{viewTag.name}</h4>
                      {getStatusBadge(viewTag.isActive)}
                    </div>
                  </div>
                  
                  <div className="details-grid">
                    <div className="detail-row">
                      <span className="detail-label">Tag ID:</span>
                      <span className="detail-value">{viewTag._id}</span>
                    </div>
                    {viewTag.originalName && viewTag.originalName !== viewTag.name && (
                      <div className="detail-row">
                        <span className="detail-label">Original Name:</span>
                        <span className="detail-value">{viewTag.originalName}</span>
                      </div>
                    )}
                    <div className="detail-row">
                      <span className="detail-label">Type:</span>
                      <span className="detail-value">{viewTag.type || 'global'}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Icon URL:</span>
                      <span className="detail-value">
                        {viewTag.icon ? (
                          <a href={viewTag.icon} target="_blank" rel="noopener noreferrer">
                            View Icon
                          </a>
                        ) : 'No icon'}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Status:</span>
                      <span className="detail-value">
                        {viewTag.isActive === true ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Created:</span>
                      <span className="detail-value">{formatDate(viewTag.createdAt)}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Last Updated:</span>
                      <span className="detail-value">{formatDate(viewTag.updatedAt)}</span>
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
                    handleEdit(viewTag);
                  }}
                >
                  Edit Tag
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