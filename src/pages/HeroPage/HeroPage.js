import React, { useState, useEffect } from 'react';
import Loading from '../../components/Loading/Loading';
import './HeroPage.scss';
import { LuFileEdit } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import Pagination from '../../utils/Pagenation/Pagenation';
import { CgCloseR } from "react-icons/cg";
import { FaPlus } from "react-icons/fa6";
import { addHomePage, deleteHomePageEntry, getAllHomePageEntries, updateHomePageImage } from '../../services/api';
import axios from 'axios';

function HeroPage() {

    const [addFormData, setAddFormData] = useState({
        id: 0,
        title: '',
        subtitle: '',
        shortDescription: '',
        button: '',
        imageUrl: null,
    });

    const [editFormData, setEditFormData] = useState({
        id: 0,
        title: "",
        subtitle: "",
        shortDescription: "",
        button: "",
        imageFile: null,
        imageUrl: "",
    });

    const [home, setHome] = useState([]);
    const [selectedImage, setSelectedImage] = useState(null);
    const [formErrors, setFormErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);



    const fetchHome = async () => {
        setLoading(true);
        try {
            const data = await getAllHomePageEntries();
            setHome(data);
            console.log(data);
        } catch (error) {
            console.error('Error fetching positions:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHome();
    }, []);


    const openAddModal = () => setIsAddModalOpen(true);

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setAddFormData((prevState) => ({
            ...prevState,
            [name]: value,
        }));
        setFormErrors((prevErrors) => {
            const updatedErrors = { ...prevErrors };

            if (name === "title" && value.trim()) {
                delete updatedErrors.title;
            } else if (name === "title") {
                updatedErrors.title = "Title is required";
            }

            if (name === "subtitle" && value.trim()) {
                delete updatedErrors.subtitle;
            } else if (name === "subtitle") {
                updatedErrors.subtitle = "Sub Title is required";
            }

            if (name === "button" && value.trim()) {
                delete updatedErrors.button;
            } else if (name === "button") {
                updatedErrors.button = "Button is required";
            }

            if (name === "shortDescription" && value.trim()) {
                delete updatedErrors.shortDescription;
            } else if (name === "shortDescription") {
                updatedErrors.shortDescription = "Short description is required";
            }

            if (name === "imageUrl" && value.trim()) {
                delete updatedErrors.imageUrl;
            } else if (name === "imageUrl") {
                updatedErrors.imageUrl = "Image is required";
            }

            return updatedErrors;
        });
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

    const validateForm = () => {
        const errors = {};
        if (!addFormData.title) {
            errors.title = 'Title is required';
        } else if (addFormData.title.length > 100) {
            errors.title = 'Title must be less than or equal to 100 characters';
        }
        if (!addFormData.subtitle) {
            errors.subtitle = 'Sub Title is required';
        } else if (addFormData.subtitle.length > 100) {
            errors.subtitle = 'Subtitle must be less than or equal to 100 characters';
        }
        if (!addFormData.button) {
            errors.button = 'Button is required';
        } else if (addFormData.button.length > 50) {
            errors.button = 'Button must be less than or equal to 50 characters';
        }
        if (!addFormData.shortDescription) {
            errors.shortDescription = 'Short description is required';
        } else if (addFormData.shortDescription.length > 250) {
            errors.shortDescription = 'Short Description must be less than or equal to 250 characters';
        }
        if (!addFormData.imageUrl) errors.imageUrl = 'Image is required';
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };


    const handleSubmit = async () => {
        if (!validateForm(addFormData)) return;

        console.log("Submitting form data:", addFormData);
        const formData = {
            id: addFormData.id || 0,
            title: addFormData.title,
            subtitle: addFormData.subtitle,
            shortDescription: addFormData.shortDescription,
            button: addFormData.button,
            imageUrl: selectedImage,
        };

        try {
            setLoading(true);

            const response = await addHomePage(formData);

            console.log('Entry added successfully:', response);
            fetchHome();
            closeModals();
        } catch (error) {
            const apiError = error.response?.data || error.message;

            console.error('Error:', apiError);
            setFormErrors({
                apiError: apiError.details || apiError.message || 'An unexpected error occurred',
            });
        } finally {
            setLoading(false);
        }
    };



    const openEditModal = (item) => {
        setEditFormData({
            id: item.id,
            title: item.title,
            subtitle: item.subtitle,
            shortDescription: item.shortDescription,
            imageUrl: item.imageUrl,
            button: item.button,
        });
        setIsEditModalOpen(true);
        setIsDeleteModalOpen(false);
    };


    const handleEditInputChange = (e) => {
        const { name, value } = e.target;

        // Update the form data
        setEditFormData((prevState) => ({
            ...prevState,
            [name]: value,
        }));

        // Real-time validation for edited data
        setFormErrors((prevErrors) => {
            const updatedErrors = { ...prevErrors };

            if (name === "title" && value.trim()) {
                delete updatedErrors.title;
            } else if (name === "title") {
                updatedErrors.title = "Title is required";
            }

            if (name === "subtitle" && value.trim()) {
                delete updatedErrors.subtitle;
            } else if (name === "subtitle") {
                updatedErrors.subtitle = "Sub Title is required";
            }

            if (name === "button" && value.trim()) {
                delete updatedErrors.button;
            } else if (name === "button") {
                updatedErrors.button = "Button is required";
            }

            if (name === "shortDescription" && value.trim()) {
                delete updatedErrors.shortDescription;
            } else if (name === "shortDescription") {
                updatedErrors.shortDescription = "Short description is required";
            }

            return updatedErrors;
        });
    };


    const validateEditForm = () => {
        let errors = {};
        if (!editFormData.title) {
            errors.title = "Title is required";
        } else if (editFormData.title.length > 100) {
            errors.title = 'Title must be less than or equal to 100 characters';
        }
        if (!editFormData.subtitle) {
            errors.subtitle = 'Sub Title is required';
        } else if (editFormData.subtitle.length > 100) {
            errors.subtitle = 'Subtitle must be less than or equal to 100 characters';
        }
        if (!editFormData.button) {
            errors.button = 'Button is required';
        } else if (editFormData.button.length > 50) {
            errors.button = 'Button must be less than or equal to 50 characters';
        }
        if (!editFormData.shortDescription) {
            errors.shortDescription = 'Short description is required';
        } else if (editFormData.shortDescription.length > 250) {
            errors.shortDescription = 'Short Description must be less than or equal to 250 characters';
        }
        if (!editFormData.imageUrl) errors.imageUrl = 'Image is required';

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };



    const handleEditSubmit = async () => {
        if (!validateEditForm(addFormData)) return;

        const formData = {
            id: editFormData.id,
            title: editFormData.title,
            subtitle: editFormData.subtitle,
            shortDescription: editFormData.shortDescription,
            button: editFormData.button,
            imageUrl: editFormData.imageUrl,
            image: editFormData.imageFile,
        };

        try {
            setLoading(true);
            const response = await updateHomePageImage(formData);
            console.log('Homepage section updated successfully:', response);
            fetchHome();
            closeModals();
        } catch (error) {
            console.error('Error updating image:', error.response ? error.response.data : error.message);
        } finally {
            setLoading(false);
        }
    };


    const openDeleteModal = (item) => {
        setSelectedItem(item);
        setIsDeleteModalOpen(true);
    };

    const handleDelete = async () => {
        try {
            setLoading(true);
            const response = await deleteHomePageEntry(selectedItem.id);
            console.log('Homepage Delete successfully:', response);
            closeModals();
            fetchHome();
        }
        catch (error) {
            console.error("Error deleting item:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setAddFormData({});
        setEditFormData({});
        setSelectedImage(null);
        setFormErrors({});
        setIsEditModalOpen(false);
        closeModals();
    };


    const closeModals = () => {
        setFormErrors({});
        setAddFormData({});
        setEditFormData({});
        setSelectedImage(null);
        setIsEditModalOpen(false);
        setIsDeleteModalOpen(false);
        setIsAddModalOpen(false);
    };

    const pageCount = Math.ceil(home.length / itemsPerPage);



    return (
        <div className='hero-page'>
            {loading && <Loading />}
            {!loading && (
                <div className="hero-container box-shadow">

                    <div className='hero-head p-15'>
                        <h2>Hero Page </h2>
                        <div className="btns">
                            <span style={{ gap: '5px', cursor: 'pointer' }} onClick={openAddModal}>
                                <FaPlus /> Add Hero
                            </span>
                        </div>
                    </div>

                    <div className="hero-content">
                        <div className="hero-content1" style={{ overflowX: "auto" }}>
                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Sub Title</th>
                                        <th>Description</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {home.map((item, index) => (
                                        <tr key={index}>
                                            <td className="text-left">{item.title.slice(0, 20)}{item.title.length > 20 ? '...' : ''}</td>
                                            <td className="text-left">{item.subtitle.slice(0, 20)}{item.subtitle.length > 20 ? '...' : ''}</td>
                                            <td className="text-left">
                                                {item.shortDescription.slice(0, 20)}{item.shortDescription.length > 20 ? '...' : ''}
                                            </td>
                                            <td className="icons text-center">
                                                <LuFileEdit
                                                    title="Edit"
                                                    onClick={() => openEditModal(item)}
                                                />
                                                <RiDeleteBin6Line
                                                    title="Delete"
                                                    onClick={() => openDeleteModal(item)}
                                                />
                                            </td>
                                        </tr>
                                    ))}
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
                            <div className="screen-container1 h-80">
                                <div className="add-form-head">
                                    <h3>Add Hero</h3>
                                    <div className="close-icon">
                                        <CgCloseR onClick={closeModals} style={{ cursor: 'pointer' }} />
                                    </div>
                                </div>
                                <div className="details-view">
                                    <div className="content1-form">
                                        <div className="content1-form-inputs">
                                            <div className="form2">
                                                <label>Title<span className="error">*</span></label>
                                                <input
                                                    className="content-input"
                                                    type="text"
                                                    name="title"
                                                    maxLength={100}
                                                    value={addFormData.title}
                                                    onChange={handleInputChange}
                                                    placeholder="Title"
                                                />
                                                {formErrors.title && <p className="error">{formErrors.title}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>Sub Title</label>
                                                <input
                                                    className="content-input"
                                                    type="text"
                                                    name="subtitle"
                                                    maxLength={100}

                                                    value={addFormData.subtitle}
                                                    onChange={handleInputChange}
                                                    placeholder="Sub Title"
                                                />
                                                {formErrors.subtitle && <p className="error">{formErrors.subtitle}</p>}
                                            </div>
                                        </div>
                                        <div className="content1-form-inputs">
                                            <div className="form1">
                                                <label>Short Description<span className="error">*</span></label>
                                                <textarea
                                                    className="content-input"
                                                    rows={5}
                                                    maxLength={250}
                                                    name="shortDescription"
                                                    value={addFormData.shortDescription}
                                                    onChange={handleInputChange}
                                                    placeholder="Description"
                                                />
                                                {formErrors.shortDescription && <p className="error">{formErrors.shortDescription}</p>}
                                            </div>
                                        </div>
                                        <div className="content1-form-inputs">
                                            <div className="form4">
                                                <label>
                                                    Add Image<span className="error">*</span>
                                                </label>
                                                <div className="image-upload">
                                                    <input
                                                        className="content-input-img"
                                                        type="file"
                                                        accept=".jpg,.jpeg,.png"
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
                                            <div className="form2">
                                                <label>Button</label>
                                                <input
                                                    className="content-input"
                                                    type="text"
                                                    name="button"
                                                    maxLength={50}
                                                    value={addFormData.button}
                                                    onChange={handleInputChange}
                                                    placeholder="Button"
                                                />
                                                {formErrors.button && <p className="error">{formErrors.button}</p>}
                                            </div>
                                        </div>
                                        <div className="btn-container">
                                            <div className="alert-msg">
                                                <p className="error">*</p> is mandatory.
                                            </div>
                                            <div className="content-btn">
                                                <button className="cancel-btn" onClick={handleCancel} >Cancel</button>
                                                <button
                                                    className="update-btn"
                                                    onClick={handleSubmit}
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


                    {isEditModalOpen && (
                        <div className="screen1">
                            <div className="screen-container1 h-80">
                                <div className="add-form-head">
                                    <h3>Edit Hero</h3>
                                    <div className="close-icon">
                                        <CgCloseR onClick={closeModals} style={{ cursor: 'pointer' }} />
                                    </div>
                                </div>
                                <div className="details-view">
                                    <div className="content1-form">
                                        <div className="content1-form-inputs">
                                            <div className="form2">
                                                <label>
                                                    Title<span className="error">*</span>
                                                </label>
                                                <input
                                                    className="content-input"
                                                    type="text"
                                                    name="title"
                                                    maxLength={100}
                                                    value={editFormData.title}
                                                    onChange={handleEditInputChange}
                                                    placeholder="Title"
                                                />
                                                {formErrors.title && <p className="error">{formErrors.title}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>Sub Title</label>
                                                <input
                                                    className="content-input"
                                                    type="text"
                                                    name="subtitle"
                                                    maxLength={100}
                                                    value={editFormData.subtitle}
                                                    onChange={handleEditInputChange}
                                                    placeholder="Sub Title"
                                                />
                                                {formErrors.subtitle && <p className="error">{formErrors.subtitle}</p>}
                                            </div>
                                        </div>
                                        <div className="content1-form-inputs">
                                            <div className="form1">
                                                <label>
                                                    Short Description<span className="error">*</span>
                                                </label>
                                                <textarea
                                                    className="content-input"
                                                    maxLength={250}
                                                    rows={5}
                                                    name="shortDescription"
                                                    value={editFormData.shortDescription}
                                                    onChange={handleEditInputChange}
                                                    placeholder="Description"
                                                />
                                                {formErrors.shortDescription && <p className="error">{formErrors.shortDescription}</p>}
                                            </div>
                                        </div>
                                        <div className="content1-form-inputs">
                                            <div className="form4">
                                                <label>
                                                    Edit Image<span className="error">*</span>
                                                </label>
                                                <div className="image-upload">
                                                    <input
                                                        type="file"
                                                        className="content-input-img"
                                                        accept=".jpg,.jpeg,.png"
                                                        onChange={(e) => {
                                                            const file = e.target.files[0];
                                                            if (file) {
                                                                setEditFormData(prevState => ({
                                                                    ...prevState,
                                                                    imageFile: file,
                                                                    imageUrl: URL.createObjectURL(file)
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


                                            <div className="form2">
                                                <label>Button</label>
                                                <input
                                                    className="content-input"
                                                    type="text"
                                                    name="button"
                                                    maxLength={50}
                                                    value={editFormData.button}
                                                    onChange={handleEditInputChange}
                                                    placeholder="Button"
                                                />
                                                {formErrors.button && <p className="error">{formErrors.button}</p>}
                                            </div>
                                        </div>
                                        <div className="btn-container">
                                            <div className="alert-msg">
                                                <p className="error">*</p> is mandatory.
                                            </div>
                                            <div className="content-btn">
                                                <button className="cancel-btn" onClick={handleCancel} >
                                                    Cancel
                                                </button>
                                                <button className="update-btn" onClick={handleEditSubmit}>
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
                                <h3>Delete Category</h3>
                                <p className='dlt-content'>Are you sure you want to delete {selectedItem?.title} </p>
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

export default HeroPage;
