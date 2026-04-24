import React, { useState, useEffect } from 'react';
import { LuFileEdit } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { CgCloseR } from "react-icons/cg";
import useAxiosInstance from '../../services/useAxiosInstance';
import DeletePopup from '../../utils/DeletePopup/DeletePopup';
import Loading from '../../components/Loading/Loading';
import Pagination from '../../utils/Pagenation/Pagenation';
import { FaSearch } from "react-icons/fa";
import './ProductApprovel.scss';
import { FaPlus } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { useHistory } from 'react-router-dom';

import { getAllApprovals, getApprovalById ,updateApprovalList} from '../../services/api';

function ProductApprovel() {
    const axiosInstance = useAxiosInstance();
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;
    const history = useHistory();

    useEffect(() => {
        const fetchproducts = async () => {
            try {
                setLoading(true);
                const data = await getAllApprovals();
                console.log("Data from API:", data); 
                setProducts(data); 
            } 
            catch (err) {
                console.error("Error fetching products:", err);
            }
             finally {
                setLoading(false);
            }
        };
        fetchproducts();
    }, []);
    


    // const handleEditClick = (product) => {
    //     history.push('/add-product', { product });
    // };

    // const handleViewClick = (product) => {
    //     setSelectedProduct(product);
    //     setIsViewModalOpen(true);
    // };

    // const handleCloseModal = () => {
    //     setIsEditModalOpen(false);
    //     setIsViewModalOpen(false);
    //     setSelectedProduct(null);
    // };

    // const handleUpdateproduct = async () => {
    //     try {
    //         setLoading(true);
    //         handleCloseModal();
    //         const response = await axiosInstance.put(`${selectedProduct.id}`, selectedProduct);
    //         console.log("Edit Successfully");
    //         setProducts((prevproducts) =>
    //             prevproducts.map((product) => (product.id === selectedProduct.id ? response.data : product))
    //         );
    //         handleCloseModal();
    //     } catch (err) {
    //         console.error(err);
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    // const handleDeleteproduct = async () => {
    //     try {
    //         setLoading(true);
    //         handleCloseModal();
    //         await axiosInstance.delete(`${selectedProduct.id}`);
    //         console.log("Delete Successfully");
    //         setProducts(products.filter(product => product.id !== selectedProduct.id));
    //         handleCloseModal();
    //     } catch (err) {
    //         console.error("Failed to delete product:", err);
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    const pageCount = Math.ceil(products.length / itemsPerPage);

    const filteredproducts = products.filter(products =>
        products.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        products.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        products.productName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const paginatedproducts = filteredproducts.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
    );

    return (
        <div className='product-management-page'>
            <div className="product-management-container box-shadow">
                <div className='product-management-head p-15'>
                    <h2>Product Approvel</h2>
                    <div className="btns">
                        <Link to="/add-product">
                            <span style={{ cursor: 'pointer' }}>
                                <FaPlus /> Add product
                            </span>
                        </Link>
                    </div>
                </div>
                <div className="product-management-content">
                    {loading && <Loading />}
                    {!loading && (
                        <div
                            className="product-management-content1"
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
                                        placeholder="Search products..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                            </div>

                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>User Name</th>
                                        <th>Shop Name</th>
                                        <th>Product Name</th>
                                        <th>Active Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {paginatedproducts.length > 0 ? (
                                        paginatedproducts.map((product) => (
                                            <tr key={product.id}>
                                                <td className="text-left">{product.userName}</td>
                                                <td className="text-left">{product.shopName}</td>
                                                <td className="text-center">{product.productName}</td>
                                                <td className="text-center">
                                                    <p className={product.activeStatus ? "active" : "inactive"}>
                                                        {product.activeStatus ? "Active" : "Inactive"}
                                                    </p>
                                                </td>
                                            </tr>

                                        ))
                                        ) : (
                                        <tr>
                                                <td colSpan="5" className="text-center">No products available</td>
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


                
            </div>
        </div>
    );
}

export default ProductApprovel;
