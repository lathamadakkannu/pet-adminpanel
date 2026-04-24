import React, { useState, useEffect } from 'react';
import './Categories.scss';
import { FaPlus } from "react-icons/fa6";
import { LuFileEdit } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { CgCloseR } from "react-icons/cg";
import Loading from '../../components/Loading/Loading';
import Pagination from '../../utils/Pagenation/Pagenation';
import { FaSearch } from "react-icons/fa";
import DeletePopup from '../../utils/DeletePopup/DeletePopup';
import {addCategory, deleteCategory, getAllCategories, updateCategory } from '../../services/api';

function Categories() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 8;
  const [selectedImage, setSelectedImage] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");

  const [addFormData, setAddFormData] = useState({
    id: 0,
    name: "",
    activeStatus: true,
    imageUrl: null,
  });


  const [editFormData, setEditFormData] = useState({
    id: 0,
    name: "",
    activeStatus: true,
    imageUrl: "",
  });



  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await getAllCategories();
      setCategories(response);
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {

    fetchCategories();
  }, []);

  const openAddModal = () => setIsAddModalOpen(true);


  const openEditModal = (category) => {
    setSelectedCategory(category);
    setEditFormData({
      name: category.name,
      activeStatus: category.activeStatus,
      imageUrl: category.imageUrl,
    });
    setIsEditModalOpen(true);
  };


  const openDeleteModal = (category) => {
    setSelectedCategory(category);
    setIsDeleteModalOpen(true);
  };


  const handleInputAddChange = (e) => {
    const { name, value } = e.target;
    setAddFormData({
      ...addFormData,
      [name]: name === "activeStatus" ? value === "true" : value
    });
    setFormErrors({});
  };
  

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAddFormData((prevState) => ({
        ...prevState,
        imageUrl: file,
      }));
      setSelectedImage(file);
    } else {
      setAddFormData((prevState) => ({
        ...prevState,
        imageUrl: null,
      }));
      setSelectedImage(null);
    }
  };


  const validateAddForm = () => {
    const errors = {};
    if (!addFormData.name.trim()) {
      errors.name = "Heading is required.";
    }
    if (!addFormData.imageUrl) {
      errors.imageUrl = "Image is required.";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };


  const handleSubmit = async () => {
    if (!validateAddForm(addFormData)) return;

    const formData = new FormData();
    formData.append('id', addFormData.id || 0);
    formData.append("name", addFormData.name);
    formData.append("activeStatus", addFormData.activeStatus);
    formData.append('image', addFormData.imageUrl || '');
    formData.append('image', addFormData.image);

    try {
      setLoading(true);
      const response = await addCategory({
        id: addFormData.id,
        name: addFormData.name,
        activeStatus: addFormData.activeStatus,
        image: addFormData.imageUrl,
      });
      if (response.status === 200) {
        console.error('Error adding entry:', response);
        closeModals();
        fetchCategories();
      } else {
        console.log('Entry added successfully:', response);
        closeModals();
        fetchCategories();
      }
    } catch (error) {
      console.error('Error:', error.response || error.message);
      if (error.response && error.response.data) {
        setFormErrors({ apiError: error.response.data.message || 'Error occurred while submitting' });
      } else {
        setFormErrors({ apiError: 'An unexpected error occurred' });
      }
    } finally {
      setLoading(false);
    }
  };


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Update the form data
    setEditFormData({
      ...editFormData,
      [name]: name === "activeStatus" ? value === "true" : value
    });
  
    setFormErrors({});
  };
  


  const validateEditForm = () => {
    const errors = {};
    if (!editFormData.name.trim()) {
      errors.name = "Heading is required.";
    }
    if (!editFormData.imageUrl) {
      errors.imageUrl = "Image is required.";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };


  const handleEditSave = async () => {
    if (!validateEditForm()) return;

    if (selectedCategory && selectedCategory.id) {
      try {
        setLoading(true);
        await updateCategory(selectedCategory.id, editFormData)
        const response = await getAllCategories();
        setCategories(response);
        console.log('Entry added successfully:', response);
        fetchCategories();
        closeModals();
      } catch (error) {
        console.error("Error updating category:", error);
      } finally {
        setLoading(false);
      }
    }
  };



  const handleDelete = async () => {
    if (selectedCategory) {
      try {
        setLoading(true);
        closeModals();
        await deleteCategory(selectedCategory.id);
        console.log("Delete successfully");
        setCategories((prevCategories) => prevCategories.filter(category => category.id !== selectedCategory.id));
        closeModals();
        fetchCategories();
      } catch (err) {
        console.error("Error deleting category:", err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setFormErrors({});
    setSelectedImage(null);
    setAddFormData({ name: "", activeStatus: true });
    setEditFormData({ name: "", activeStatus: true });
    closeModals();
  };


  const closeModals = () => {
    setFormErrors({});
    setIsAddModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedCategory(null);
    setSelectedImage(null);
    setAddFormData({ name: '', imageUrl: '', activeStatus: true });
    setEditFormData({ name: '', imageUrl: '', activeStatus: true });
  };


  const pageCount = Math.ceil(categories.length / itemsPerPage);

  const filteredCategories = categories.filter(categories =>
    categories.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const paginatedCategories = filteredCategories.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );

  return (
    <div className='categories-page'>
      {loading && <Loading />}
      {!loading && (
        <div className='categories-container box-shadow'>
          <div className='categories-head p-15'>
            <h2>Categories</h2>
            <div className="btns">
              <span style={{ gap: '5px', cursor: 'pointer' }} onClick={openAddModal}>
                <FaPlus /> Add Categories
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
                placeholder="Search Categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="categories-content">
            <div className="categories-content1" style={{ overflowX: "auto" }}>
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Active Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedCategories.length > 0 ? (
                    paginatedCategories.map((category, index) => (
                      <tr key={index}>
                        <td className="text-left">{category.name}</td>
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
                          <LuFileEdit title="Edit" onClick={() => openEditModal(category)} />
                          <RiDeleteBin6Line title="Delete" onClick={() => openDeleteModal(category)} />
                   
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="text-center">No Categories available</td>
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
                  <h3>Add New Category</h3>
                  <div className="close-icon">
                    <CgCloseR onClick={closeModals} style={{ cursor: 'pointer' }} />
                  </div>
                </div>
                <div className='details-view'>
                  <div className="content1-form">
                    <div className='content1-form-inputs'>
                      <div className="form2">
                        <label>Name:<span className='error'>*</span></label>
                        <input
                          className={`content-input ${formErrors.name ? 'error' : ''}`}
                          type="text"
                          name="name"
                          value={addFormData.name}
                          onChange={handleInputAddChange}
                        />
                        {formErrors.name && <p className="error">{formErrors.name}</p>}
                      </div>
                      <div className="form4">
                        <label>Add Image<span className='error'>*</span></label>
                        <div className="image-upload">
                          <input
                            type="file"
                           accept=".jpg,.jpeg,.png"
                            className="content-input-img"
                            onChange={handleImageChange}
                          />
                          {formErrors.imageUrl && <p className="error">{formErrors.imageUrl}</p>}
                        </div>
                        <div className="input-box w-100 image-preview-container">
                          {selectedImage && (
                            <div className="image-preview">
                              <img
                                src={URL.createObjectURL(selectedImage)}
                                alt="Preview"
                                style={{
                                  width: "150px",
                                  height: "100px",
                                  marginTop: "10px",
                                }}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="btn-container">
                      <div className="alert-msg">
                        <p className="error">*</p> is mandatory.
                      </div>
                      <div className='content-btn'>
                        <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
                        <button className="update-btn" onClick={handleSubmit}>Submit</button>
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
                  <h3>Edit Category</h3>
                  <div className="close-icon">
                    <CgCloseR onClick={closeModals} style={{ cursor: 'pointer' }} />
                  </div>
                </div>
                <div className='details-view'>
                  <div className="content1-form">
                    <div className='content1-form-inputs'>
                      <div className="form2">
                        <label>Name:<span className='error'>*</span></label>
                        <input
                          className={`content-input ${formErrors.name ? 'error' : ''}`}
                          type="text"
                          name="name"
                          value={editFormData.name}
                          onChange={handleInputChange}
                        />
                        {formErrors.name && <p className="error">{formErrors.name}</p>}
                      </div>
                      <div className="form4">
                        <label>
                          Edit Image<span className="error">*</span>
                        </label>
                        <div className="image-upload">
                          <input
                            className="content-input-img"
                            type="file"
                            accept=".jpg,.jpeg,.png"
                            onChange={(e) => {
                              const file = e.target.files[0];
                              if (file) {
                                setEditFormData((prevState) => ({
                                  ...prevState,
                                  imageFile: file,
                                  imageUrl: URL.createObjectURL(file),
                                }));
                              }
                            }}
                          />
                          {formErrors.imageUrl && <p className="error">{formErrors.imageUrl}</p>}
                        </div>
                        <div className="input-box w-100 image-preview-container">
                          {editFormData.imageUrl && (
                            <div className="image-preview">
                              <img
                                src={editFormData.imageUrl}
                                alt="Preview"
                                style={{
                                  width: "150px",
                                  height: "100px",
                                  marginTop: "10px",
                                }}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    {/* <div className='content1-form-inputs'>
                      <div className='form2'>
                        <label>Active Status:</label>
                        <div className="radio-group custom-radio-group">
                          <label className="custom-radio-label">
                            <input
                              type="radio"
                              name="activeStatus"
                              value="true"
                              checked={editFormData.activeStatus === true}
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
                              checked={editFormData.activeStatus === false}
                              onChange={handleInputChange}
                              className="custom-radio-input"
                            />
                            Inactive
                          </label>
                        </div>
                      </div>
                    </div> */}
                    <div className="btn-container">
                      <div className="alert-msg">
                        <p className="error">*</p> is mandatory.
                      </div>
                      <div className='content-btn'>
                        <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
                        <button className="update-btn" onClick={handleEditSave}>Submit</button>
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
                <h3>Delete Category</h3>
                <p className='dlt-content'>Are you sure you want to delete {selectedCategory?.heading}?</p>
                <button className="delete btn" onClick={handleDelete}>Yes, Delete</button>
                <button className="canceled-btn" onClick={closeModals}>No, Cancel</button>

              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Categories;
