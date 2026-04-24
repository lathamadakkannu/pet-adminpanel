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
import './OrderStatus.scss';
import { FaPlus } from "react-icons/fa6";
import { Link } from 'react-router-dom';

function OrderStatus() {
    const axiosInstance = useAxiosInstance();
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setselectedOrder] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;

    useEffect(() => {
        const fetchorders = async () => {
            try {
                setLoading(true);
                const response = await axiosInstance.get(``);
                setOrders(response.data);
                console.log(response.data);
            } catch (err) {
                console.error("Error fetching orders:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchorders();
    }, []);


    const handleEditClick = (order) => {
        setselectedOrder(order);
        setIsEditModalOpen(true);
    };

    const handleViewClick = (order) => {
        setselectedOrder(order);
        setIsViewModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsEditModalOpen(false);
        setIsViewModalOpen(false);
        setselectedOrder(null);
    };

    const handleUpdateorder = async () => {
        try {
            setLoading(true);
            handleCloseModal();
            const response = await axiosInstance.put(`${selectedOrder.id}`, selectedOrder);
            console.log("Edit Successfully");
            setOrders((prevorders) =>
                prevorders.map((order) => (order.id === selectedOrder.id ? response.data : order))
            );
            handleCloseModal();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteorder = async () => {
        try {
            setLoading(true);
            handleCloseModal();
            await axiosInstance.delete(`${selectedOrder.id}`);
            console.log("Delete Successfully");
            setOrders(orders.filter(order => order.id !== selectedOrder.id));
            handleCloseModal();
        } catch (err) {
            console.error("Failed to delete order:", err);
        } finally {
            setLoading(false);
        }
    };

    const pageCount = Math.ceil(orders.length / itemsPerPage);

    const filteredorders = orders.filter(orders =>
        orders.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        orders.mobileNumber.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const paginatedorders = filteredorders.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
    );

    return (
        <div className='orderstatus-management-page'>
            <div className="orderstatus-management-container box-shadow">
                <div className='orderstatus-management-head p-15'>
                    <h2>Order Status</h2>
                </div>
                <div className="orderstatus-management-content">
                    {loading && <Loading />}
                    {!loading && (
                        <div
                            className="orderstatus-management-content1"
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
                                        placeholder="Search orders..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                            </div>

                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Tracking ID</th>
                                        <th>Product Name</th>
                                        <th>Category</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {/* {paginatedorders.length > 0 ? (
                                        paginatedorders.map((order) => (
                                            <tr key={order.id}>
                                                <td className="text-left">{order.firstName}</td>
                                                <td className="text-left">{order.emailId}</td>
                                                <td className="text-center">{order.mobileNumber}</td>
                                                <td className="text-center">
                                                    <p className={order.activeStatus ? "active" : "inactive"}>
                                                        {order.activeStatus ? "Active" : "Inactive"}
                                                    </p>
                                                </td>
                                                <td className="icons text-center">
                                                    <LuFileEdit title="Edit" onClick={() => handleEditClick(order)} />
                                                    <RiDeleteBin6Line title="Delete" onClick={() => handleViewClick(order)} />
                                                    <MdOutlineRemoveRedEye title="view" />
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="text-center">No orders available</td>
                                        </tr>
                                    )} */}
                                    <tr >
                                        <td className="text-left">ABCD01 </td>
                                        <td className="text-left">Name</td>
                                        <td className="text-center">product</td>
                                        <td className="text-center">
                                            <p className="inactive">
                                            Cancelled
                                            </p>
                                        </td>
                                        <td className="icons text-center">
                                            <LuFileEdit title="Edit" />
                                            <RiDeleteBin6Line title="Delete" />
                                            <MdOutlineRemoveRedEye title="Approve" />
                                        </td>
                                    </tr>
                                    <tr >
                                        <td className="text-left">ABCD01 </td>
                                        <td className="text-left">Name</td>
                                        <td className="text-center">Animal</td>
                                        <td className="text-center">
                                            <p className="active">
                                            Completed
                                            </p>
                                        </td>
                                        <td className="icons text-center">
                                            <LuFileEdit title="Edit" />
                                            <RiDeleteBin6Line title="Delete" />
                                            <MdOutlineRemoveRedEye title="Approve" />
                                        </td>
                                    </tr>
                                    <tr >
                                        <td className="text-left">ABCD01 </td>
                                        <td className="text-left">Name</td>
                                        <td className="text-center">Animal</td>
                                        <td className="text-center">
                                            <p className="inactive">
                                            Cancelled
                                            </p>
                                        </td>
                                        <td className="icons text-center">
                                            <LuFileEdit title="Edit" />
                                            <RiDeleteBin6Line title="Delete" />
                                            <MdOutlineRemoveRedEye title="Approve" />
                                        </td>
                                    </tr>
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
                                <h3>Edit order</h3>
                                <div className="close-icon">
                                    <CgCloseR onClick={handleCloseModal} style={{ cursor: 'pointer' }} />
                                </div>
                            </div>
                            <div className='details-view'>
                                <div className="content1-form">
                                    <div className='content1-form-inputs'>
                                        <div className="form2">
                                            <label>order Name<span className='error'>*</span></label>
                                            <input
                                                className='content-input'
                                                type="text"
                                                value={selectedOrder?.firstName || ''}
                                                placeholder="order Name"
                                                onChange={(e) => setselectedOrder({ ...selectedOrder, firstName: e.target.value })}
                                            />
                                        </div>
                                        <div className="form2">
                                            <label>Email Id<span className='error'>*</span></label>
                                            <input
                                                className='content-input'
                                                type="text"
                                                value={selectedOrder?.emailId || ''}
                                                placeholder="Email Id"
                                                onChange={(e) => setselectedOrder({ ...selectedOrder, emailId: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className='content1-form-inputs'>
                                        <div className="form2">
                                            <label>Mobile Number<span className='error'>*</span></label>
                                            <input
                                                className='content-input'
                                                type="number"
                                                value={selectedOrder?.mobileNumber || ''}
                                                placeholder="Mobile Number"
                                                onChange={(e) => setselectedOrder({ ...selectedOrder, mobileNumber: e.target.value })}
                                            />
                                        </div>
                                        <div className='form2'>
                                            <label>Active Status:</label>
                                            <div className="radio-group custom-radio-group">
                                                <label className="custom-radio-label">
                                                    <input
                                                        type="radio"
                                                        name="activeStatus"
                                                        value="true"
                                                        checked={selectedOrder.activeStatus === true}
                                                        onChange={() => setselectedOrder({ ...selectedOrder, activeStatus: true })}
                                                        className="custom-radio-input"
                                                    />
                                                    True
                                                </label>
                                                <label className="custom-radio-label">
                                                    <input
                                                        type="radio"
                                                        name="activeStatus"
                                                        value="false"
                                                        checked={selectedOrder.activeStatus === false}
                                                        onChange={() => setselectedOrder({ ...selectedOrder, activeStatus: false })}
                                                        className="custom-radio-input"
                                                    />
                                                    False
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="btn-container">
                                        <div className="alert-msg">
                                            <p className="error">*</p> is mandatory.
                                        </div>
                                        <div className='content-btn'>
                                            <button className="cancel-btn" onClick={handleCloseModal}>Cancel</button>
                                            <button className="update-btn" onClick={handleUpdateorder}>Submit</button>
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
                            <button className="delete btn" onClick={handleDeleteorder}>Yes, Delete</button>
                            <button className="btn-cancel" onClick={handleCloseModal}>No, Cancel</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default OrderStatus;
