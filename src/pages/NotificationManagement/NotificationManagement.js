import React, { useState, useEffect } from 'react';
import { LuFileEdit } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import useAxiosInstance from '../../services/useAxiosInstance';
import Loading from '../../components/Loading/Loading';
import Pagination from '../../utils/Pagenation/Pagenation';
import { FaSearch } from "react-icons/fa";
import './NotificationManagement.scss';

function NotificationManagement() {
    const axiosInstance = useAxiosInstance();
    const [notification, setNotification] = useState([]);
    const [selectedNotification, setSelectedNotification] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;

    useEffect(() => {
        const fetchnotification = async () => {
            try {
                setLoading(true);
                const response = await axiosInstance.get(``);
                setNotification(response.data);
                console.log(response.data);
            } catch (err) {
                console.error("Error fetching notification:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchnotification();
    }, []);


    const handleEditClick = (notification) => {
        notification.push('/add-notification', { notification });
    };

    const handleViewClick = (notification) => {
        setSelectedNotification(notification);
        setIsViewModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsViewModalOpen(false);
        setSelectedNotification(null);
    };

    const handleUpdatenotification = async () => {
        try {
            setLoading(true);
            handleCloseModal();
            const response = await axiosInstance.put(`${selectedNotification.id}`, selectedNotification);
            console.log("Edit Successfully");
            setNotification((prevnotification) =>
                prevnotification.map((notification) => (notification.id === selectedNotification.id ? response.data : notification))
            );
            handleCloseModal();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDeletenotification = async () => {
        try {
            setLoading(true);
            handleCloseModal();
            await axiosInstance.delete(`${selectedNotification.id}`);
            console.log("Delete Successfully");
            setNotification(notification.filter(notification => notification.id !== selectedNotification.id));
            handleCloseModal();
        } catch (err) {
            console.error("Failed to delete notification:", err);
        } finally {
            setLoading(false);
        }
    };

    const pageCount = Math.ceil(notification.length / itemsPerPage);

    const filterednotification = notification.filter(notification =>
        notification.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        notification.mobileNumber.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const paginatednotification = filterednotification.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
    );

    return (
        <div className='notification-management-page'>
            <div className="notification-management-container box-shadow">
                <div className='notification-management-head p-15'>
                    <h2>Notification Management</h2>
                </div>
                <div className="notification-management-content">
                    {loading && <Loading />}
                    {!loading && (
                        <div
                            className="notification-management-content1"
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
                                        placeholder="Search notification..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                            </div>

                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Notification</th>
                                        <th>Product Name</th>
                                        <th>Category</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {/* {paginatednotification.length > 0 ? (
                                        paginatednotification.map((notification) => (
                                            <tr key={notification.id}>
                                                <td className="text-left">{notification.firstName}</td>
                                                <td className="text-left">{notification.emailId}</td>
                                                <td className="text-center">{notification.mobileNumber}</td>
                                                <td className="text-center">
                                                    <p className={notification.activeStatus ? "active" : "inactive"}>
                                                        {notification.activeStatus ? "Active" : "Inactive"}
                                                    </p>
                                                </td>
                                                <td className="icons text-center">
                                                  <LuFileEdit
                                                title="Edit"
                                                onClick={() => handleEditClick(notification)}
                                            />

                                                    <RiDeleteBin6Line title="Delete" onClick={() => handleViewClick(notification)} />
                                                    <MdOutlineRemoveRedEye title="view" />
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-center">No notification available</td>
                                        </tr>
                                    )} */}

                                    <tr>
                                        <td className="text-left">10% Offer</td>
                                        <td className="text-left">	Name</td>
                                        <td className="text-left">Animal</td>
                                        <td className="text-center">
                                            <p className="active">
                                            Available
                                            </p>
                                        </td>
                                        <td className="icons text-center">
                                            <LuFileEdit
                                                title="Edit"
                                                onClick={() => handleEditClick(notification)}
                                            />
                                            <RiDeleteBin6Line title="Delete" />
                                            <MdOutlineRemoveRedEye title="Approve" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="text-left">Restocked</td>
                                        <td className="text-left">	Name</td>
                                        <td className="text-left">product</td>
                                        <td className="text-center">
                                            <p className="inactive">
                                            Finished
                                            </p>
                                        </td>
                                        <td className="icons text-center">
                                            <LuFileEdit
                                                title="Edit"
                                                onClick={() => handleEditClick(notification)}
                                            />
                                            <RiDeleteBin6Line title="Delete" />
                                            <MdOutlineRemoveRedEye title="Approve" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="text-left">New launch</td>
                                        <td className="text-left">	Name</td>
                                        <td className="text-left">product</td>
                                        <td className="text-center">
                                            <p className="active">
                                            Available
                                            </p>
                                        </td>
                                        <td className="icons text-center">
                                            <LuFileEdit title="Edit" />
                                            <RiDeleteBin6Line title="Delete" />
                                            <MdOutlineRemoveRedEye title="Approve" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="text-left">Restocked</td>
                                        <td className="text-left">	Name</td>
                                        <td className="text-left">Animal</td>
                                        <td className="text-center">
                                            <p className="inactive">
                                            Finished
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

                {isViewModalOpen && (
                    <div className="screen">
                        <div className="screen-container delete-popup">
                            <h3>Confirm Deletion</h3>
                            <p className='dlt-content'>Are you sure you want to delete?</p>
                            <button className="delete btn" onClick={handleDeletenotification}>Yes, Delete</button>
                            <button className="btn-cancel" onClick={handleCloseModal}>No, Cancel</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default NotificationManagement;
