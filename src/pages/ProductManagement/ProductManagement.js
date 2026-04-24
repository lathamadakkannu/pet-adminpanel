import React, { useState, useEffect } from 'react';
import { LuFileEdit } from 'react-icons/lu';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { CiSquareInfo } from 'react-icons/ci';
import { FaSearch} from 'react-icons/fa';
import { FaPlus } from "react-icons/fa6";
import { Link, useHistory } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Loading from '../../components/Loading/Loading';
import Pagination from '../../utils/Pagenation/Pagenation';
import DeletePopup from '../../utils/DeletePopup/DeletePopup';
import {
    deleteProduct,
    getAllCategories,
    getAllProducts,
    getAllProductStatuses,
    getAllSubCategoriesById,
    getAllUsers,
    updateProductApproval,
} from '../../services/api';
import './ProductManagement.scss';


function ProductManagement() {
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;

    const [filterData, setFilterData] = useState({
        selectedCategoryIds: 0,
        selectedSubCategoryIds: 0,
        selectedUserIds: 0,
        selectedStatusIds: 0
    });

    const roleId = useSelector((state) => state.auth.user.roleId);
    const userId = useSelector((state) => state.auth.user.userId);
    const history = useHistory();

    const [categories, setCategories] = useState([]);
    const [subCategories, setSubCategories] = useState([]);
    const [users, setUsers] = useState([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState(0);
    const [selectedSubCategoryId, setSelectedSubCategoryId] = useState(0);
    const [selectedUserId, setSelectedUserId] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');

    const [selectedProductId, setSelectedProductId] = useState(0);
    const [showApprovalModal, setShowApprovalModal] = useState(false);
    const [statuses, setStatuses] = useState([]);
    const [selectedStatusId, setSelectedStatusId] = useState(0);
    const [selectedProductStatusId, setSelectedProductStatusId] = useState(null);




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
            if (filterData.selectedCategoryIds) {
                try {
                    const response = await getAllSubCategoriesById(parseInt(filterData.selectedCategoryIds));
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
    }, [filterData.selectedCategoryIds]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await getAllUsers();
                setUsers(response || []);
            } catch (error) {
                console.error('Error fetching users:', error);
                setUsers([]);
            }
        };
        fetchUsers();
    }, []);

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


    useEffect(() => {
      
        fetchProducts();
    }, [selectedUserId, selectedCategoryId, selectedSubCategoryId, selectedStatusId]);
    const handleCategoryChange = (event) => {
        setFilterData(prevData => ({
            ...prevData,
            selectedCategoryIds: event.target.value
        }));
    };
    
    const handleSubCategoryChange = (event) => {
        setFilterData(prevData => ({
            ...prevData,
            selectedSubCategoryIds: event.target.value
        }));
    };
    
    const handleStatusChange = (event) => {
        setFilterData(prevData => ({
            ...prevData,
            selectedStatusIds: event.target.value
        }));
    };
    
    const handleUserChange = (event) => {
        setFilterData(prevData => ({
            ...prevData,
            selectedUserIds: event.target.value
        }));
    };
    

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(0);
    };



    const handleSearch = () => {
        setSelectedStatusId(filterData.selectedStatusIds);
        setSelectedSubCategoryId(filterData.selectedSubCategoryIds);
        setSelectedCategoryId(filterData.selectedCategoryIds)
        setSelectedUserId(filterData.selectedUserIds);
        setCurrentPage(0);
      };
   


      const fetchProducts = async () => {
        try {
            setLoading(true);
            console.log(selectedUserId, selectedCategoryId, selectedSubCategoryId, selectedStatusId);
    
            const params = {
                userId: parseInt(roleId === 1 ? (selectedUserId || 0) : userId),
                categoryId: selectedCategoryId || 0,
                subCategoryId: selectedSubCategoryId || 0,
                minPrice: 0,
                maxPrice: 0,
                isAdmin: true,
                ProductStatusId: selectedStatusId || 0,
            };
    
            const response = await getAllProducts(params);
            setProducts(response || []);
        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setLoading(false);
        }
    };
    

    const clearFilters = () => {
        setSelectedCategoryId(0);
        setSelectedStatusId(0);
        setSelectedSubCategoryId(0);
        setSelectedUserId(0); 
        setSearchTerm("");
        setCurrentPage(0);

        setFilterData({
            selectedCategoryIds: 0,
            selectedSubCategoryIds: 0,
            selectedUserIds: 0,
            selectedStatusIds: 0
        });
    };
    


    const handleEditClick = (product) => {
        setLoading(true);
        history.push({
            pathname: '/add-product',
            state: { product },
        });
        setLoading(false);
    };

    const handleViewClick = (product) => {
        setSelectedProduct(product);
        setIsViewModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsViewModalOpen(false);
        setSelectedProduct(null);
        setShowApprovalModal(false)

    };


    const openApprovalModal = (product) => {
        setShowApprovalModal(true);
        setSelectedProductId(product.id);
        setSelectedProductStatusId(product.productStatusId);
        console.log('Modal state updated:', {
            showApprovalModal: true,
            selectedProductId: product.id,
            selectedProductStatusId: product.productStatusId,
        });
    };



    useEffect(() => {
        const fetchStatuses = async () => {
            try {
                const statuses = await getAllProductStatuses();
                console.log('Fetched product statuses:', statuses);
            } catch (error) {
                console.error('Error fetching product statuses:', error);
            }
        };
        fetchStatuses();
    }, []);



    const handleUpdateStatus = async (statusId) => {
        if (!selectedProductId) {
            console.log('No selected product ID');
            return;
        }
        console.log('Selected Product ID:', selectedProductId);
        console.log('Updating status to:', statusId);

        setShowApprovalModal(false);
        setLoading(true);

        try {
            const response = await updateProductApproval({
                productId: selectedProductId,
                productStatusId: statusId,
            });
            console.log('Status updated successfully:', response);
            fetchProducts();
            setProducts((prevProducts) => {
                const updatedProducts = prevProducts.map((product) =>
                    product.id === selectedProductId
                        ? { ...product, statusId }
                        : product
                );
                return updatedProducts;
            });

        } catch (error) {
            console.error('Error updating product status:', error.response?.data || error.message);
        } finally {
            setLoading(false);
        }
    };


    const handleDeleteproduct = async () => {
        try {
            setLoading(true);
            handleCloseModal();
            await deleteProduct(selectedProduct.id);
            console.log("Delete Successfully");
            fetchProducts();
            handleCloseModal();
        } catch (err) {
            console.error("Failed to delete product:", err);
        } finally {
            setLoading(false);
        }
    };


    const filteredProducts = products.filter(
        (p) =>
            p.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.productName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const pageCount = Math.ceil(filteredProducts.length / itemsPerPage);

    const paginatedProducts = filteredProducts.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
    );



    return (
        <div className='product-management-page'>
            <div className='product-management-container box-shadow'>
                <div className='product-management-head p-15'>
                    <h2>Product Management</h2>

                    {roleId === 2 && (
                    <div className='btns'>
                        <Link to='/add-product'>
                            <span style={{ gap: '5px', cursor: 'pointer' }}>
                                <FaPlus /> Add Product
                            </span>
                        </Link>
                    </div>
                    )}

                </div>
                <div className='product-management-content'>
                    {loading && <Loading />}
                    {!loading && (
                        <div className='product-management-content1' style={{ overflowX: 'auto' }}>
                            <div className='table-filters flex-column '>
                                <div className='search-filter   w-start'>
                                    <label htmlFor='searchName'>
                                        <FaSearch />
                                    </label>
                                    <input
                                        type='text'
                                        id='searchName'
                                        placeholder='Search product...'
                                        value={searchTerm}
                                        onChange={handleSearchChange}
                                    />
                                </div>
                                <div className="dropdown-filters w-100">
                                    <div className="dropdown-filter flex-wrap">

                                        <select id="statusSelect" value={filterData.selectedStatusIds} onChange={handleStatusChange}>
                                            <option value="" >
                                                ProductStatus
                                            </option>
                                            {statuses.map((status) => (
                                                <option key={status.id} value={status.id}>
                                                    {status.name}
                                                </option>
                                            ))}
                                        </select>

                                        <select onChange={handleCategoryChange} value={filterData.selectedCategoryIds}>
                                            <option value="">Category</option>
                                            {categories.map((category) => (
                                                <option key={category.id} value={category.id}>
                                                    {category.name}
                                                </option>
                                            ))}
                                        </select>

                                        <select onChange={handleSubCategoryChange} value={filterData.selectedSubCategoryIds}>
                                            <option value="">SubCategory</option>
                                            {subCategories.map((subCategory) => (
                                                <option key={subCategory.id} value={subCategory.id}>
                                                    {subCategory.name}
                                                </option>
                                            ))}
                                        </select>

                                        {roleId === 1 && (
                                            <select onChange={handleUserChange} value={filterData.selectedUserIds}>
                                                <option value="">Select Vendor</option>
                                                {users.map((user) => (
                                                    <option key={user.id} value={user.id}>
                                                        {user.firstName}
                                                    </option>
                                                ))}
                                            </select>
                                        )}
                                    </div>
                                    <div className="dropdown-filter flex-wrap">
                                        
                                        </div>


                                    <button
                                        onClick={handleSearch}
                                        className="s-btn"
                                    >
                                        Search
                                    </button>


                                    <button className="btn" title="Clear Filter" onClick={() => {
                                        clearFilters();

                                        fetchProducts();
                                    }}>
                                        Clear
                                    </button>
                                </div>
                            </div>
                            <table className='custom-table'>
                                <thead>
                                    <tr>
                                        {roleId === 1 && (
                                            <th>Vendor Name</th>
                                        )}
                                        <th>Product Name</th>
                                        <th>Category</th>
                                        <th>Sub Category</th>
                                        <th>Price</th>
                                        <th>Product Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedProducts.length > 0 ? (
                                        paginatedProducts.map((product, index) => (
                                            <tr key={index}>
                                                {roleId === 1 && (
                                                    <td className='text-left'>{product.userName}</td>
                                                )}
                                                <td className='text-left'>{product.productName.length > 20 ? product.productName.substring(0, 20) + "....." : product.productName}</td>
                                                <td className='text-left'>{product.categoryName}</td>
                                                <td className='text-left'>{product.subCategoryName}</td>
                                                <td className='text-right'>₹ {product.price.toFixed(2)}</td>
                                                <td className='text-center'>
                                                    <p className={
                                                        product.productStatusId === 2 ? 'status-approved' :
                                                            product.productStatusId === 1 ? 'status-pending' :
                                                                product.productStatusId === 3 ? 'status-rejected' :
                                                                    product.productStatusId === 4 ? 'status-disable' :
                                                                        product.productStatusId === 5 ? 'status-outofstock' :
                                                                            product.productStatusId === 6 ? 'status-restock' :
                                                                                product.productStatusId === 7 ? 'status-available' :
                                                                                    ''
                                                    }>
                                                        {product.productStatusId === 2 ? 'Approved' :
                                                            product.productStatusId === 1 ? 'Pending' :
                                                                product.productStatusId === 3 ? 'Reject' :
                                                                    product.productStatusId === 4 ? 'Disable' :
                                                                        product.productStatusId === 5 ? 'Out of Stock' :
                                                                            product.productStatusId === 6 ? 'Restock' :
                                                                                product.productStatusId === 7 ? 'Available' :

                                                                                    ''}
                                                    </p>
                                                </td>

                                                <td className="icons text-center">
                                                    <LuFileEdit
                                                        title="Edit"
                                                        onClick={() => handleEditClick(product)}
                                                    />

                                                    <RiDeleteBin6Line title="Delete" onClick={() => handleViewClick(product)} />

                                                    <CiSquareInfo title="Approve" onClick={() => openApprovalModal(product)} />



                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            {roleId === 1 && (
                                                <td colSpan="7" className="text-center">No product available</td>
                                            )}
                                            {roleId === 2 && (
                                                <td colSpan="6" className="text-center">No product available</td>
                                            )}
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

                {showApprovalModal && selectedProductId && (
                    <div className="screen">
                        <div className="screen-container delete-popup">
                            <h3>Product Approvals</h3>
                            <p>Are you sure you want to update the status of this Product?</p>
                            <div className="btn-display-request">
                                {roleId === 1 && (
                                    <>
                                        {selectedProductStatusId === 1 && (
                                            <button
                                                className="delete btn approve-btn"
                                                onClick={() => handleUpdateStatus(2)}
                                            >
                                                Approve Product
                                            </button>
                                        )}

                                        {selectedProductStatusId === 1 && (
                                            <button
                                                className="delete btn reject-btn"
                                                onClick={() => handleUpdateStatus(3)}
                                            >
                                                Reject Product
                                            </button>
                                        )}

                                        {selectedProductStatusId !== 4 && selectedProductStatusId !== 1 && (
                                            <button
                                                className="delete btn disable-btn"
                                                onClick={() => handleUpdateStatus(4)}
                                            >
                                                Disable Product
                                            </button>
                                        )}
                                        {selectedProductStatusId === 4 && (
                                            <button
                                                className="delete btn enable-btn"
                                                onClick={() => handleUpdateStatus(7)}
                                            >
                                                Enable Product
                                            </button>
                                        )}
                                    </>
                                )}

                                {roleId === 2 && (
                                    <>
                                        {selectedProductStatusId !== 4 && (
                                            <button
                                                className="delete btn disable-btn"
                                                onClick={() => handleUpdateStatus(4)}
                                            >
                                                Disable Product
                                            </button>
                                        )}
                                        {selectedProductStatusId === 4 && (
                                            <button
                                                className="delete btn approve-btn"
                                                onClick={() => handleUpdateStatus(1)}
                                            >
                                                Enable Product
                                            </button>
                                        )}
                                    </>
                                )}

                                <button className="canceled-btn" onClick={handleCloseModal}>
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}




                {isViewModalOpen && (
                    <div className="screen">
                        <div className="screen-container delete-popup">
                            <h3>Confirm Deletion</h3>
                            <p className='dlt-content'>Are you sure you want to delete?</p>
                            <button className="delete btn" onClick={handleDeleteproduct}>Yes, Delete</button>
                            <button className="canceled-btn" onClick={handleCloseModal}>No, Cancel</button>
                        </div>
                    </div>
                )}
            </div>
        </div >
    );
}

export default ProductManagement;
