import React, { useState, useEffect } from "react";
import { LuFileEdit } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { CgCloseR } from "react-icons/cg";
import useAxiosInstance from "../../services/useAxiosInstance";
import Loading from "../../components/Loading/Loading";
import Pagination from "../../utils/Pagenation/Pagenation";
import { FaSearch } from "react-icons/fa";
import "./Reviews.scss";
import { useSelector } from "react-redux";
import {
  deleteReview,
  getAllReviewsFilter,
  getAllUsers,
  updateReviewApproved,
} from "../../services/api";

function Reviews() {
  const axiosInstance = useAxiosInstance();
  const [reviews, setReviews] = useState([]);
  const [selectedReview, setSelectedReview] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([]);
  const roleId = useSelector((state) => state.auth.user.roleId);
  const userId = useSelector((state) => state.auth.user.userId);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedUserId, setSelectedUserId] = useState(0); // Default: 0 (no filter)
  const [selectIsApproved, setSelectIsApproved] = useState(null); // Default: null (no filter)
  const [selectedProductId, setSelectedProductId] = useState(0); // Default: 0 (no filter)
  const itemsPerPage = 8;
  const [isUser, setIsUser] = useState(true);

  const [filterData, setFilterData] = useState({
    isUser: true,
    isApproved: null, // Default: null (no filter)
    selectedProductIds: 0, // Default: 0 (no filter)
    selectedUserIds: 0, // Default: 0 (no filter)
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getAllUsers();
        setUsers(response || []);
      } catch (error) {
        console.error("Error fetching users:", error);
        setUsers([]);
      }
    };
    fetchUsers();
  }, []);

  const handleEditClick = (review) => {
    setSelectedReview(review);
    setIsEditModalOpen(true);
  };

  const handleViewClick = (review) => {
    setSelectedReview(review);
    setIsViewModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsEditModalOpen(false);
    setIsViewModalOpen(false);
    setSelectedReview(null);
  };

  const handleApproveReview = async (reviewId, isApproved) => {
    try {
      console.log("Updating review:", reviewId, isApproved);
      const updatedReview = await updateReviewApproved(reviewId, isApproved);
      console.log("Review updated successfully:", updatedReview);
      setReviews((prevReviews) =>
        prevReviews.map((review) =>
          review.id === reviewId ? { ...review, isApproved } : review
        )
      );

      // Close the modal
      handleCloseModal();
    } catch (error) {
      console.error("Failed to update review:", error);
      alert(error.message || "Failed to update review. Please try again.");
    }
  };

  const handleDeletereview = async () => {
    try {
      setLoading(true);
      handleCloseModal();
      await deleteReview(selectedReview.id);
      console.log("Delete Successfully");
      setReviews(reviews.filter((review) => review.id !== selectedReview.id));
      handleCloseModal();
    } catch (err) {
      console.error("Failed to delete review:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [selectedUserId, selectIsApproved, selectedProductId, isUser]);

  const handleUserChange = (event) => {
    setFilterData((prevData) => ({
      ...prevData,
      selectedUserIds: event.target.value,
    }));
  };

  const handleProductChange = (event) => {
    setFilterData((prevData) => ({
      ...prevData,
      selectedProductIds: event.target.value,
    }));
  };

  const handleApprovedChange = (event) => {
    const value = event.target.value;
    setFilterData((prevData) => ({
      ...prevData,
      isApproved: value === "all" ? null : value === "approved" ? true : false,
    }));
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };

  const handleSearch = () => {
    setSelectedUserId(filterData.selectedUserIds);
    setSelectedProductId(filterData.selectedProductIds);
    setSelectIsApproved(filterData.isApproved);
    setCurrentPage(0);
  };

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const params = {
        userId: selectedUserId || 0,
        isApproved: selectIsApproved,
        isUser: true,
        productId: selectedProductId || 0,
      };
      const response = await getAllReviewsFilter(params);
      setReviews(response || []);
    } catch (err) {
      console.error("Error fetching reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    // Reset all filter-related state variables to their default values
    setSelectedUserId(0);
    setSelectedProductId(0);
    setSelectIsApproved(null);
    setFilterData({
      isUser: true,
      isApproved: null,
      selectedUserIds: 0,
      selectedProductIds: 0,
    });
    setSearchTerm("");
    setCurrentPage(0);

    // Fetch reviews with default parameters
    fetchReviews();
  };

  const filteredReviews = reviews.filter((review) =>
    (review.comments && review.comments.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (review.vendorName && review.vendorName.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (review.productName && review.productName.toLowerCase().includes(searchTerm.toLowerCase()))
  );
  
  

  const pageCount = Math.ceil(filteredReviews.length / itemsPerPage);

  const paginatedReviews = filteredReviews.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );

  return (
    <div className="review-management-page">
      <div className="review-management-container box-shadow">
        <div className="review-management-head p-15">
          <h2>Review Management</h2>
        </div>
        <div className="review-management-content">
          {loading && <Loading />}
          {!loading && (
            <div
              className="review-management-content1"
              style={{ overflowX: "auto" }}
            >
              <div className="table-filters">
                <div className="search-filter">
                  <label htmlFor="searchName">
                    <FaSearch />
                  </label>
                  <input
                    type="text"
                    id="searchName"
                    placeholder="Search reviews..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                  />
                </div>
                <div className="dropdown-filters w-100">
                  <div className="dropdown-filter flex-wrap">
                    {roleId === 1 && (
                      <select
                        onChange={handleUserChange}
                        value={filterData.selectedUserIds}
                      >
                        <option value="">Select Vendor</option>
                        {users.map((user) => (
                          <option key={user.id} value={user.id}>
                            {user.firstName}
                          </option>
                        ))}
                      </select>
                    )}
                    <select
                      onChange={handleApprovedChange}
                      value={
                        filterData.isApproved === null
                          ? "all"
                          : filterData.isApproved
                            ? " approved"
                            : " notApproved"
                      }
                    >
                      <option value="all">All</option>
                      <option value=" approved">Approved</option>
                      <option value=" notApproved">Not Approved</option>
                    </select>
                  </div>
                  <button onClick={handleSearch} className="s-btn">
                    Search
                  </button>

                  <button
                    className="btn"
                    title="Clear Filter"
                    onClick={clearFilters}
                  >
                    Clear
                  </button>
                </div>
              </div>

              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Vendor Name</th>
                    <th>Product Name</th>
                    <th>Review </th>
                    <th>Rating </th>
                    <th>Active Status </th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedReviews.length > 0 ? (
                    paginatedReviews.map((review, index) => (
                      <tr key={index}>
                        <td className="text-left">{review.vendorName}</td>
                        <td className="text-left">{review.productName.length > 20 ? review.productName.substring(0, 20) + "....." : review.productName}</td>
                        <td className="text-left">{review.comments.length > 20 ? review.comments.substring(0, 20) + "....." : review.comments}</td>
                        <td className="text-center">{review.rating}</td>
                        <td className="text-center">
                          <p
                            className={
                              review.isApproved ? "active" : "inactive"
                            }
                          >
                            {review.isApproved ? "Active" : "Inactive"}
                          </p>
                        </td>
                        <td className="icons text-center">
                          {(roleId === 1 || roleId === 2) && (
                            <LuFileEdit
                              title="Edit"
                              onClick={() => handleEditClick(review)}
                              style={{ cursor: "pointer" }}
                            />
                          )}
                          <RiDeleteBin6Line
                            title="Delete"
                            onClick={() => handleViewClick(review)}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center">
                        No reviews available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              <Pagination
                currentPage={currentPage}
                pageCount={pageCount}
                setCurrentPage={setCurrentPage}
              />
            </div>
          )}
        </div>

        {isEditModalOpen && (
          <div className="screen1">
            <div className="screen-container1">
              <div className="add-form-head">
                <h3>Edit review</h3>
                <div className="close-icon">
                  <CgCloseR
                    onClick={handleCloseModal}
                    style={{ cursor: "pointer" }}
                  />
                </div>
              </div>
              <div className="details-view">
                <div className="content1-form">
                  <div className="content1-form-inputs">
                    <div className="form2">
                      <label>Approve Review:</label>
                      <div className="radio-group custom-radio-group">
                        <label className="custom-radio-label">
                          <input
                            type="radio"
                            value="approved"
                            checked={selectedReview?.isApproved === true}
                            onChange={(e) => {
                              setSelectedReview((prev) => ({
                                ...prev,
                                isApproved: true,
                              }));
                            }}
                          />
                          <pre>  Approved  </pre>
                        </label>
                        <label className="custom-radio-label">
                          <input
                            type="radio"
                            value="notApproved"
                            checked={selectedReview?.isApproved === false}
                            onChange={(e) => {
                              setSelectedReview((prev) => ({
                                ...prev,
                                isApproved: false,
                              }));
                            }}
                          />
                          <pre>  Not Approved  </pre>
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="btn-container">
                    <div className="alert-msg">
                      <p className="error">*</p> is mandatory.
                    </div>
                    <div className="content-btn">
                      <button className="cancel-btn" onClick={handleCloseModal}>
                        Cancel
                      </button>
                      <button
                        className="update-btn"
                        onClick={() =>
                          handleApproveReview(
                            selectedReview.id,
                            selectedReview.isApproved
                          )
                        }
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {isViewModalOpen && (
          <div className="screen">
            <div className="screen-container delete-popup">
              <h3>Confirm Deletion</h3>
              <p className="dlt-content">Are you sure you want to delete?</p>
              <button className="delete btn" onClick={handleDeletereview}>
                Yes, Delete
              </button>
              <button className="canceled-btn" onClick={handleCloseModal}>
                No, Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Reviews;