import React, { useState, useEffect } from 'react';
import { LuFileEdit } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import useAxiosInstance from '../../services/useAxiosInstance';
import Loading from '../../components/Loading/Loading';
import Pagination from '../../utils/Pagenation/Pagenation';
import { FaSearch } from "react-icons/fa";
import './OrderHistory.scss';
import { useHistory } from 'react-router-dom';

function OrderHistory() {
    const axiosInstance = useAxiosInstance();
    const [historys, setHistorys] = useState([]);
    const [selectedHistorys, setSelectedHistorys] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const history = useHistory();
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;

    useEffect(() => {
        const fetchhistorys = async () => {
            try {
                setLoading(true);
                const response = await axiosInstance.get(``);
                setHistorys(response.data);
                console.log(response.data);
            } catch (err) {
                console.error("Error fetching historys:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchhistorys();
    }, []);


    const handleEditClick = (historys) => {
        historys.push('/add-historys', { historys });
    };

    const handleViewClick = (historys) => {
        setSelectedHistorys(historys);
        setIsViewModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsEditModalOpen(false);
        setIsViewModalOpen(false);
        setSelectedHistorys(null);
    };

    const handleUpdatehistorys = async () => {
        try {
            setLoading(true);
            handleCloseModal();
            const response = await axiosInstance.put(`${selectedHistorys.id}`, selectedHistorys);
            console.log("Edit Successfully");
            setHistorys((prevhistorys) =>
                prevhistorys.map((historys) => (historys.id === selectedHistorys.id ? response.data : historys))
            );
            handleCloseModal();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDeletehistorys = async () => {
        try {
            setLoading(true);
            handleCloseModal();
            await axiosInstance.delete(`${selectedHistorys.id}`);
            console.log("Delete Successfully");
            setHistorys(historys.filter(historys => historys.id !== selectedHistorys.id));
            handleCloseModal();
        } catch (err) {
            console.error("Failed to delete historys:", err);
        } finally {
            setLoading(false);
        }
    };

    const pageCount = Math.ceil(historys.length / itemsPerPage);

    const filteredhistorys = historys.filter(historys =>
        historys.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        historys.mobileNumber.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const paginatedhistorys = filteredhistorys.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
    );

    return (
        <div className='orderhistory-management-page'>
            <div className="orderhistory-management-container box-shadow">
                <div className='orderhistory-management-head p-15'>
                    <h2>Order History</h2>
                </div>
                <div className="orderhistorys-management-content">
                    {loading && <Loading />}
                    {!loading && (
                        <div
                            className="orderhistorys-management-content1"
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
                                        placeholder="Search historys..."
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
                                    {/* {paginatedhistorys.length > 0 ? (
                                        paginatedhistorys.map((historys) => (
                                            <tr key={historys.id}>
                                                <td className="text-left">{historys.firstName}</td>
                                                <td className="text-left">{historys.emailId}</td>
                                                <td className="text-center">{historys.mobileNumber}</td>
                                                <td className="text-center">
                                                    <p className={historys.activeStatus ? "active" : "inactive"}>
                                                        {historys.activeStatus ? "Active" : "Inactive"}
                                                    </p>
                                                </td>
                                                <td className="icons text-center">
                                                  <LuFileEdit
                                                title="Edit"
                                                onClick={() => handleEditClick(historys)}
                                            />

                                                    <RiDeleteBin6Line title="Delete" onClick={() => handleViewClick(historys)} />
                                                    <MdOutlineRemoveRedEye title="view" />
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-center">No historys available</td>
                                        </tr>
                                    )} */}

                                    <tr>
                                        <td className="text-left">ABCD01</td>
                                        <td className="text-left">	Name</td>
                                        <td className="text-left">Animal</td>
                                        <td className="text-center">
                                            <p className="active">
                                            Completed
                                            </p>
                                        </td>
                                        <td className="icons text-center">
                                            <LuFileEdit
                                                title="Edit"
                                                onClick={() => handleEditClick(historys)}
                                            />
                                            <RiDeleteBin6Line title="Delete" />
                                            <MdOutlineRemoveRedEye title="Approve" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="text-left">ABCD01</td>
                                        <td className="text-left">	Name</td>
                                        <td className="text-left">product</td>
                                        <td className="text-center">
                                            <p className="inactive">
                                            In-Transit
                                            </p>
                                        </td>
                                        <td className="icons text-center">
                                            <LuFileEdit
                                                title="Edit"
                                                onClick={() => handleEditClick(historys)}
                                            />
                                            <RiDeleteBin6Line title="Delete" />
                                            <MdOutlineRemoveRedEye title="Approve" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="text-left">ABCD01</td>
                                        <td className="text-left">	Name</td>
                                        <td className="text-left">product</td>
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
                                    <tr>
                                        <td className="text-left">ABCD01</td>
                                        <td className="text-left">	Name</td>
                                        <td className="text-left">Animal</td>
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

                {isViewModalOpen && (
                    <div className="screen">
                        <div className="screen-container delete-popup">
                            <h3>Confirm Deletion</h3>
                            <p className='dlt-content'>Are you sure you want to delete?</p>
                            <button className="delete btn" onClick={handleDeletehistorys}>Yes, Delete</button>
                            <button className="btn-cancel" onClick={handleCloseModal}>No, Cancel</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default OrderHistory;
