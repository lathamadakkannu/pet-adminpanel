import React, { useState, useEffect } from 'react';
import { LuFileEdit } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import Loading from '../../components/Loading/Loading';
import Pagination from '../../utils/Pagenation/Pagenation';
import { FaSearch } from "react-icons/fa";
import './InventoryManagement.scss';
import { deleteProduct, editProduct, getAllCategories, getAllProducts, getAllProductStatuses, getAllSubCategoriesById, updateProduct } from '../../services/api';
import { useSelector } from 'react-redux';
import { CgCloseR } from "react-icons/cg";

function InventoryManagement() {
    const [inventory, setInventory] = useState([]);
    const [selectedInventory, setselectedInventory] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;
    const [categories, setCategories] = useState([]);
    const [subCategories, setSubCategories] = useState([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState('');
    const [selectedSubCategoryId, setSelectedSubCategoryId] = useState('');
    const roleId = useSelector((state) => state.auth.user.roleId);
    const userId = useSelector((state) => state.auth.user.userId);
    const [searchTerm, setSearchTerm] = useState('');
    const [statuses, setStatuses] = useState([]);
    const [selectedStatusId, setSelectedStatusId] = useState("");
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [formErrors, setFormErrors] = useState({});

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getAllCategories();
                setCategories(response || []);
            } catch (error) {
                console.error('Error fetching categories:', error);
                setCategories([]);
            }
        };
        fetchCategories();
    }, []);

    useEffect(() => {
        const fetchSubCategories = async () => {
            if (selectedCategoryId) {
                try {
                    const response = await getAllSubCategoriesById(parseInt(selectedCategoryId));
                    setSubCategories(response || []);
                } catch (error) {
                    console.error('Error fetching subcategories:', error);
                    setSubCategories([]);
                }
            } else {
                setSubCategories([]);
            }
        };
        fetchSubCategories();
    }, [selectedCategoryId]);

    useEffect(() => {
        const fetchStatuses = async () => {
            try {
                const response = await getAllProductStatuses();
                setStatuses(response);
            } catch (error) {
                console.error("Error fetching product statuses:", error);
            }
        };

        fetchStatuses();
    }, []);

    const fetchInventory = async () => {
        try {
            setLoading(true);
            const params = {
                userId: roleId === 1 ? 0 : userId,
                categoryId: selectedCategoryId || 0,
                subCategoryId: selectedSubCategoryId || 0,
                minPrice: 0,
                maxPrice: 0,
                isAdmin: true,
                ProductStatusId: selectedStatusId,
            };
            const response = await getAllProducts(params);
            setInventory(response || []);
        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInventory();
    }, []);

    const handleEditClick = (inventory) => {
        setselectedInventory(inventory);
        setIsEditModalOpen(true);
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(0);
    };

    const handleCategoryChange = (event) => {
        setSelectedCategoryId(event.target.value);
        setCurrentPage(0);
    };

    const handleSubCategoryChange = (event) => {
        setSelectedSubCategoryId(event.target.value);
        setCurrentPage(0);
    };

    const handleStatusChange = (event) => {
        setSelectedStatusId(event.target.value);
        setCurrentPage(0);
        console.log("Selected Status:", event.target.value);
    };

    const handleViewClick = (inventory) => {
        setselectedInventory(inventory);
        setIsViewModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsViewModalOpen(false);
        setselectedInventory(null);
        setIsEditModalOpen(false);
    };


    const validateForm = () => {
        const errors = {};
        if (!selectedInventory.stockQuantity) {
            errors.stockQuantity = "Stock Quantity is required.";
        }

        if (!selectedInventory.minStockLevel) {
            errors.minStockLevel = "Min StockLevel is required.";
        }

        if (!selectedInventory.discount) {
            errors.discount = "Discount is required.";
        }

        if (!selectedInventory.price) {
            errors.price = "Price is required.";
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };


    const handleUpdateInventory = async () => {
        if (!validateForm()) return;
        try {
            setLoading(true);
            handleCloseModal();
            const response = await editProduct(selectedInventory.id, selectedInventory);
            console.log(response, "Edit Successfully");
            await fetchInventory();
        } catch (err) {
            console.error("Failed to update inventory:", err);
        } finally {
            setLoading(false);
        }
    };


    const handleDeleteInventory = async () => {
        try {
            setLoading(true);
            handleCloseModal();
            await deleteProduct(selectedInventory.id);
            console.log("Delete Successfully");
            fetchInventory();
        } catch (err) {
            console.error("Failed to delete inventory:", err);
        } finally {
            setLoading(false);
        }
    };



    const filteredInventory = inventory.filter(
        (p) =>
            p.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.productName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const pageCount = Math.ceil(filteredInventory.length / itemsPerPage);


    const paginatedInventory = filteredInventory.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
    );

    const clearFilters = () => {
        setSelectedCategoryId("");
        setSelectedStatusId("");
        setSelectedSubCategoryId("");
        setSearchTerm("");
        setCurrentPage(0);
        fetchInventory();
    };

    return (
        <div className='inventory-management-page'>
            <div className="inventory-management-container box-shadow">
                <div className='inventory-management-head p-15'>
                    <h2>Inventory Management</h2>
                </div>
                <div className="inventory-management-content">
                    {loading && <Loading />}
                    {!loading && (
                        <div
                            className="inventory-management-content1"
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
                                        placeholder="Search inventory..."
                                        value={searchTerm}
                                        onChange={handleSearchChange}
                                    />
                                </div>
                                <div className="dropdown-filters">
                                    <div className="dropdown-filter">

                                        <select id="statusSelect" value={selectedStatusId} onChange={handleStatusChange}>
                                            <option value="" disabled>
                                                ProductStatus
                                            </option>
                                            {statuses.map((status) => (
                                                <option key={status.id} value={status.id}>
                                                    {status.name}
                                                </option>
                                            ))}
                                        </select>

                                        <select onChange={handleCategoryChange} value={selectedCategoryId}>
                                            <option value="">Category</option>
                                            {categories.map((category) => (
                                                <option key={category.id} value={category.id}>
                                                    {category.name}
                                                </option>
                                            ))}
                                        </select>

                                        <select onChange={handleSubCategoryChange} value={selectedSubCategoryId}>
                                            <option value="">SubCategory</option>
                                            {subCategories.map((subCategory) => (
                                                <option key={subCategory.id} value={subCategory.id}>
                                                    {subCategory.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {(selectedCategoryId || searchTerm || selectedStatusId || selectedSubCategoryId) && (
                                        <button
                                            onClick={() => {
                                                setCurrentPage(0);
                                                fetchInventory();
                                            }}
                                            className="s-btn"
                                        >
                                            Search
                                        </button>
                                    )}

                                    <button className="btn" title="Clear Filter" onClick={clearFilters}>
                                        Clear
                                    </button>
                                </div>
                            </div>

                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Product Name</th>
                                        <th>Sub Category</th>
                                        <th>Stock Quantity</th>
                                        <th>MinStock Level</th>
                                        <th>Discount</th>
                                        <th>Price</th>
                                        <th>Product Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {paginatedInventory.length > 0 ? (
                                        paginatedInventory.map((inventory, index) => (
                                            <tr key={index}>
                                                <td className='text-left'>{inventory.productName}</td>
                                                <td className='text-left'>{inventory.subCategoryName}</td>
                                                <td className='text-center'>{inventory.stockQuantity}</td>
                                                <td className='text-center'>{inventory.minStockLevel}</td>
                                                <td className='text-center'>{inventory.discount}</td>
                                                <td className='text-center'>{inventory.price}</td>
                                                <td className='text-center'>
                                                    <p className={
                                                        inventory.productStatusId === 2 ? 'status-approved' :
                                                            inventory.productStatusId === 1 ? 'status-pending' :
                                                                inventory.productStatusId === 3 ? 'status-rejected' :
                                                                    inventory.productStatusId === 4 ? 'status-disable' :
                                                                        inventory.productStatusId === 5 ? 'status-outofstock' :
                                                                            inventory.productStatusId === 6 ? 'status-restock' :
                                                                                inventory.productStatusId === 7 ? 'status-available' :
                                                                                    ''
                                                    }>
                                                        {inventory.productStatusId === 2 ? 'Approved' :
                                                            inventory.productStatusId === 1 ? 'Pending' :
                                                                inventory.productStatusId === 3 ? 'Reject' :
                                                                    inventory.productStatusId === 4 ? 'Disable' :
                                                                        inventory.productStatusId === 5 ? 'Out of Stock' :
                                                                            inventory.productStatusId === 6 ? 'Restock' :
                                                                                inventory.productStatusId === 7 ? 'Available' :
                                                                                    ''}
                                                    </p>
                                                </td>
                                                <td className="icons text-center">
                                                    <LuFileEdit
                                                        title="Edit"
                                                        onClick={() => handleEditClick(inventory)}
                                                    />

                                                    <RiDeleteBin6Line title="Delete" onClick={() => handleViewClick(inventory)} />
                                                    <MdOutlineRemoveRedEye title="view" />
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="8" className="text-center">No inventory available</td>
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
                                <h3>Edit Product</h3>
                                <div className="close-icon">
                                    <CgCloseR onClick={handleCloseModal} style={{ cursor: 'pointer' }} />
                                </div>
                            </div>
                            <div className='details-view'>
                                <div className="content1-form">
                                    <div className='content1-form-inputs'>
                                        <div className="form2">
                                            <label>Stock Quantity<span className='error'>*</span></label>
                                            <input
                                                className='content-input'
                                                type="text"
                                                maxLength={5}
                                                value={selectedInventory?.stockQuantity || ''}
                                                placeholder="Stock Quantity"
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    if (/^\d+(\.\d{0,2})?$/.test(value) || value === '') {
                                                        setselectedInventory({ ...selectedInventory, stockQuantity: value });
                                                    }
                                                }}
                                            />
                                            {formErrors.stockQuantity && <p className="error">{formErrors.stockQuantity}</p>}
                                        </div>
                                        <div className="form2">
                                            <label>MinStock Level<span className='error'>*</span></label>
                                            <input
                                                className='content-input'
                                                type="text"
                                                maxLength={5}
                                                value={selectedInventory?.minStockLevel || ''}
                                                placeholder="MinStock Level"
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    if (/^\d+(\.\d{0,2})?$/.test(value) || value === '') {
                                                        setselectedInventory({ ...selectedInventory, minStockLevel: value });
                                                    }
                                                }}
                                            />
                                            {formErrors.minStockLevel && <p className="error">{formErrors.minStockLevel}</p>}
                                        </div>
                                    </div>
                                    <div className='content1-form-inputs'>
                                        <div className="form2">
                                            <label>Discount<span className='error'>*</span></label>
                                            <input
                                                className='content-input'
                                                type="text"
                                                maxLength={3}
                                                value={selectedInventory?.discount || ''}
                                                placeholder="Discount"
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    if (/^\d+(\.\d{0,2})?$/.test(value) || value === '') {
                                                        setselectedInventory({ ...selectedInventory, discount: value });
                                                    }
                                                }}
                                            />
                                            {formErrors.discount && <p className="error">{formErrors.discount}</p>}
                                        </div>
                                        <div className="form2">
                                            <label>Price<span className='error'>*</span></label>
                                            <input
                                                className='content-input'
                                                type="text"
                                                maxLength={10}
                                                value={selectedInventory?.price || ''}
                                                placeholder="Price"
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    if (/^\d+(\.\d{0,2})?$/.test(value) || value === '') {
                                                        setselectedInventory({ ...selectedInventory, price: value });
                                                    }
                                                }}
                                            />
                                            {formErrors.price && <p className="error">{formErrors.price}</p>}
                                        </div>
                                    </div>
                                    <div className="btn-container">
                                        <div className="alert-msg">
                                            <p className="error">*</p> is mandatory.
                                        </div>
                                        <div className='content-btn'>
                                            <button className="cancel-btn" onClick={handleCloseModal}>Cancel</button>
                                            <button className="update-btn" onClick={handleUpdateInventory}>Submit</button>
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
                            <p className='dlt-content'>Are you sure you want to delete?</p>
                            <button className="delete btn" onClick={handleDeleteInventory}>Yes, Delete</button>
                            <button className="canceled-btn" onClick={handleCloseModal}>No, Cancel</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default InventoryManagement;
