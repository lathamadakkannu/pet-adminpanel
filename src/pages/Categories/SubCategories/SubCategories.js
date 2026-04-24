import React, { useState, useEffect } from "react";
import "./SubCategories.scss";
import { FaPlus } from "react-icons/fa6";
import { LuFileEdit } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { CgCloseR } from "react-icons/cg";
import Loading from "../../../components/Loading/Loading";
import Pagination from "../../../utils/Pagenation/Pagenation";
import { FaSearch } from "react-icons/fa";
import {
  addSubCategory,
  deleteSubCategory,
  getAllCategories,
  getAllSubCategories,
  getAllSubCategoryById,
  updateSubCategory,
  updateSubCategoryImage,
} from "../../../services/api";
import axios from "axios";
import { API_URL } from "../../../services/useAxiosInstance";
import { MdDeleteForever } from "react-icons/md";

function SubCategories() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [subCategories, setSubCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 8;

  const [categories, setCategories] = useState([]);

  const [previewImage, setPreviewImage] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    id: 0,
    name: "",
    categoryId: 0,
    activeStatus: true,
    imageUrl: null,
    image: null,
  });

   useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getAllCategories();
        console.log("DSd" , response);
        
        setCategories(response);
        
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const [selectedId, setSelectedId] = useState(0); // Default to 0

  const fetchGetAllSubCategoryById = async () => {
    setLoading(true);
    try {
      const response = await getAllSubCategoryById(selectedId);
      console.log("Fetched Subcategories:", response); // Debugging
      setSubCategories(response || []); // Ensure an array is set
    } catch (error) {
      console.error("Error fetching subcategories:", error);
    }finally {
      setLoading(false);
  }
  };
  
  useEffect(() => {
    fetchGetAllSubCategoryById();
  }, [selectedId]);
  
  const handleUserChange = (e) => {
    setSelectedId(Number(e.target.value)); // Ensure it's a number
  };

  const openAddModal = () => setIsAddModalOpen(true);

  const openDeleteModal = (category) => {
    setSelectedSubCategory(category);
    setIsDeleteModalOpen(true);
  };

  const handleCategoryChange = (event) => {
    setFormData({
      ...formData,
      categoryId: event.target.value,
    });
  };

  const openEditModal = (category) => {
    setSelectedSubCategory(category);
    setFormData({
      id: category.id,
      name: category.name,
      categoryId: category.categoryId,
      activeStatus: category.activeStatus,
      imageUrl: category.imageUrl,
    });
    setIsEditModalOpen(true);
    console.log(category);
  };

  useEffect(() => {
    if (formData.image && typeof formData.image === "string") {
      setPreviewImage(formData.image);
    }
    console.log(formData.image);
  }, [formData.image]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "activeStatus" ? value === "true" : value,
    });
    setFormErrors({});
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setFormData((prevState) => ({
      ...prevState,
      image: file,
      imageUrl: URL.createObjectURL(file),
    }));
  };

  const handleRemoveImage = () => {
    setFormData((prevState) => ({
      ...prevState,
      image: null,
      imageUrl: "",
    }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.categoryId) errors.category = "Category is required";
    if (!formData.name) errors.name = "Name is required";
    if (!formData.image && !formData.imageUrl) {
      errors.image = "Image is required.";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm(formData)) return;

    console.log("Submitting form data:", formData);

    try {
      setLoading(true);

      const response = await addSubCategory({
        id: formData.id,
        name: formData.name,
        categoryId: parseInt(formData.categoryId),
        activeStatus: formData.activeStatus,
        image: formData.image,
        imageUrl: formData.imageUrl,
      });

      console.log("Entry added successfully:", response);

      closeModals();
      fetchGetAllSubCategoryById();
    } catch (error) {
      const apiError = error.response?.data || error.message;
      console.error("Error:", apiError);
      setFormErrors({
        apiError: apiError?.message || "An unexpected error occurred",
      });
    } finally {
      setLoading(false);
    }
  };
// Create a function to handle the update

const handleEditSave = async () => {
    if (!validateForm()) return; // Validate form first
    try {
      setLoading(true); // Set loading state while making the request
      const formDataToSend = new FormData();
      
      // Append data to formData (normal fields)
      formDataToSend.append("id", formData.id);
      formDataToSend.append("name", formData.name);
      formDataToSend.append("activeStatus", formData.activeStatus ? "true" : "false");
      formDataToSend.append("categoryId", formData.categoryId);
      formDataToSend.append("imageUrl", formData.imageUrl);
  
      if (formData.image instanceof File) {
        formDataToSend.append("image", formData.image);
      }
  

      const response = await axios.put(
        `${API_URL}/api/public/subCategory/updateImage`,
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
  
  
      console.log("Edit successful:", response.data);
  
      // Optionally call a function to fetch updated data
      fetchGetAllSubCategoryById();
  
      // Close modal or reset form
      closeModals();
    } catch (error) {
      console.error("Error updating sub-category:", error.response?.data || error.message);
    } finally {
      setLoading(false); // Stop loading state
    }
  };
  

  const handleDelete = async () => {
    if (selectedSubCategory) {
      try {
        setLoading(true);
        closeModals();
        await deleteSubCategory(selectedSubCategory.id);
        console.log("Delete successfully");
        fetchGetAllSubCategoryById();
        setSubCategories((prevsubCategories) =>
          prevsubCategories.filter(
            (category) => category.id !== selectedSubCategory.id
          )
        );
        closeModals();
      } catch (err) {
        console.error("Error deleting category:", err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setFormErrors({});
    setFormData({
      name: "",
      categoryId: null,
      image: null,
      activeStatus: true,
    });
    closeModals();
  };

  const closeModals = () => {
    setFormErrors({});
    setIsAddModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedSubCategory(null);
    setFormData({
      name: "",
      categoryId: null,
      image: null,
      activeStatus: true,
    });
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };

  const filteredSubCategories = subCategories.filter(
    (subCategory) =>
      subCategory.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subCategory.categoryName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pageCount = Math.ceil(filteredSubCategories.length / itemsPerPage);

  const paginatedSubCategories = filteredSubCategories.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );

  return (
    <div className="subCategories-page">
      {loading && <Loading />}
      {!loading && (
        <div className="subCategories-container box-shadow">
          <div className="subCategories-head p-15">
            <h2>SubCategories</h2>
            <div className="btns">
              <span
                style={{ gap: "5px", cursor: "pointer" }}
                onClick={openAddModal}
              >
                <FaPlus /> Add SubCategories
              </span>
            </div>
          </div>
          <div className="table-filters">
            <div className="search-filter">
              <label htmlFor="searchName">
                <FaSearch />
              </label>
              <input
                type="text"
                id="searchName"
                placeholder="Search SubCategories..."
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>

            <div className="dropdown-filters w-100">
              <div className="dropdown-filter">
                <select onChange={handleUserChange} value={selectedId}>
                  <option value="0">Select Category</option>
                  {categories.map((subcategory) => (
                    <option key={subcategory.id} value={subcategory.id}>
                      {subcategory.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <div className="subCategories-content">
            <div
              className="subCategories-content1"
              style={{ overflowX: "auto" }}
            >
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>ActiveStatus</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedSubCategories.length > 0 ? (
                    paginatedSubCategories.map((category, index) => (
                      <tr key={index}>
                        <td className="text-left">{category.name}</td>
                        <td className="text-left">{category.categoryName}</td>
                        <td className="text-center">
                          <p
                            className={
                              category.activeStatus ? "active" : "inactive"
                            }
                          >
                            {category.activeStatus ? "Active" : "Inactive"}{" "}
                          </p>
                        </td>
                        <td className="icons text-center">
                          <LuFileEdit
                            title="Edit"
                            onClick={() => openEditModal(category)}
                          />
                          <RiDeleteBin6Line
                            title="Delete"
                            onClick={() => openDeleteModal(category)}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">
                        No subCategories available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <Pagination
              currentPage={currentPage}
              pageCount={pageCount}
              setCurrentPage={setCurrentPage}
            />
          </div>

          {isAddModalOpen && (
            <div className="screen1">
              <div className="screen-container1">
                <div className="add-form-head">
                  <h3>Add New SubCategory</h3>
                  <div className="close-icon">
                    <CgCloseR
                      onClick={closeModals}
                      style={{ cursor: "pointer" }}
                    />
                  </div>
                </div>
                <div className="details-view">
                  <div className="content1-form">
                    <div className="content1-form-inputs">
                      <div className="form2">
                        <label>
                          Category<span className="error">*</span>
                        </label>
                        <select
                          className={`content-input ${
                            formErrors.category ? "error" : ""
                          }`}
                          name="category"
                          value={formData.categoryId}
                          onChange={handleCategoryChange}
                        >
                          <option value="">Select a category</option>
                          {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                              {category.name}
                            </option>
                          ))}
                        </select>
                        {formErrors.category && (
                          <p className="error">{formErrors.category}</p>
                        )}
                      </div>
                      <div className="form2">
                        <label>
                          Name<span className="error">*</span>
                        </label>
                        <input
                          className={`content-input ${
                            formErrors.name ? "error" : ""
                          }`}
                          maxLength={100}
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                        />
                        {formErrors.name && (
                          <p className="error">{formErrors.name}</p>
                        )}
                      </div>
                    </div>
                    <div className="content1-form-inputs">
                      <div className="form4">
                        <label>
                          Add Image<span className="error">*</span>
                        </label>
                        <div className="image-upload">
                          <input
                            type="file"
                            accept=".jpg,.jpeg,.png"
                            className="content-input-img"
                            onChange={handleFileChange}
                          />
                          {formErrors.image && (
                            <p className="error">{formErrors.image}</p>
                          )}
                        </div>
                        {formData.imageUrl && (
                          <div className="image-preview">
                            <img
                              src={formData.imageUrl}
                              alt="Preview"
                              style={{
                                width: "150px",
                                height: "100px",
                                marginTop: "10px",
                              }}
                            />
                            <MdDeleteForever
                              className="delete-icon"
                              style={{
                                cursor: "pointer",
                                color: "red",
                                marginLeft: "10px",
                              }}
                              onClick={handleRemoveImage}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="btn-container">
                      <div className="alert-msg">
                        <p className="error">*</p> is mandatory.
                      </div>
                      <div className="content-btn">
                        <button className="cancel-btn" onClick={handleCancel}>
                          Cancel
                        </button>
                        <button className="update-btn" onClick={handleSubmit}>
                          Submit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isEditModalOpen && (
            <div className="screen1">
              <div className="screen-container1">
                <div className="add-form-head">
                  <h3>Edit SubCategory</h3>
                  <div className="close-icon">
                    <CgCloseR
                      onClick={closeModals}
                      style={{ cursor: "pointer" }}
                    />
                  </div>
                </div>
                <div className="details-view">
                  <div className="content1-form">
                    <div className="content1-form-inputs">
                      <div className="form2">
                        <label>
                          Category:<span className="error">*</span>
                        </label>
                        <select
                          className={`content-input ${
                            formErrors.category ? "error" : ""
                          }`}
                          name="categoryId"
                          value={formData.categoryId}
                          onChange={handleInputChange}
                        >
                          <option value="">Select a category</option>
                          {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                              {category.name}
                            </option>
                          ))}
                        </select>
                        {formErrors.category && (
                          <p className="error">{formErrors.category}</p>
                        )}
                      </div>
                      <div className="form2">
                        <label>
                          Name:<span className="error">*</span>
                        </label>
                        <input
                          className={`content-input ${
                            formErrors.name ? "error" : ""
                          }`}
                          maxLength={100}
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                        />
                        {formErrors.name && (
                          <p className="error">{formErrors.name}</p>
                        )}
                      </div>
                    </div>

                    <div className="content1-form-inputs">
                      <div className="form4">
                        <label>
                          Edit Image<span className="error">*</span>
                        </label>
                        <div className="image-upload">
                          <input
                            className="content-input-img"
                            type="file"
                            accept=".jpg,.jpeg,.png"
                            onChange={handleFileChange}
                          />
                          {formErrors.image && (
                            <p className="error">{formErrors.image}</p>
                          )}
                        </div>
                        {formData.imageUrl && (
                          <div className="image-preview">
                            <img
                              src={formData.imageUrl}
                              alt="Preview"
                              style={{
                                width: "150px",
                                height: "100px",
                                marginTop: "10px",
                              }}
                            />
                            <MdDeleteForever
                              className="delete-icon"
                              style={{
                                cursor: "pointer",
                                color: "red",
                                marginLeft: "10px",
                              }}
                              onClick={handleRemoveImage}
                            />
                          </div>
                        )}
                      </div>
                      <div className="form2">
                      <label>Active Status:</label>
                      <div className="radio-group custom-radio-group">
                        <label className="custom-radio-label">
                          <input
                            type="radio"
                            name="activeStatus"
                            value="true"
                            checked={formData.activeStatus === true}
                            onChange={handleInputChange}
                            className="custom-radio-input"
                          />
                          Active
                        </label>
                        <label className="custom-radio-label">
                          <input
                            type="radio"
                            name="activeStatus"
                            value="false"
                            checked={formData.activeStatus === false}
                            onChange={handleInputChange}
                            className="custom-radio-input"
                          />
                          Inactive
                        </label>
                      </div>
                    </div>
                    </div>

                    <div className="btn-container">
                      <div className="alert-msg">
                        <p className="error">*</p> is mandatory.
                      </div>
                      <div className="content-btn">
                        <button className="cancel-btn" onClick={handleCancel}>
                          Cancel
                        </button>
                        <button className="update-btn" onClick={handleEditSave}>
                          Submit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isDeleteModalOpen && (
            <div className="screen">
              <div className="screen-container delete-popup">
                <h3>Delete SubCategory</h3>
                <p className="dlt-content">
                  Are you sure you want to delete {selectedSubCategory?.heading}
                  ?
                </p>
                <button className="delete btn" onClick={handleDelete}>
                  Yes, Delete
                </button>
                <button className="canceled-btn" onClick={closeModals}>
                  No, Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SubCategories;
