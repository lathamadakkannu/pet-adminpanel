import React, { useState, useEffect } from 'react';
import { LuFileEdit } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import useAxiosInstance from '../../services/useAxiosInstance';
import Loading from '../../components/Loading/Loading';
import Pagination from '../../utils/Pagenation/Pagenation';
import { FaSearch } from "react-icons/fa";
import './Messages.scss';
import { useHistory } from 'react-router-dom';

function Messages() {
    const axiosInstance = useAxiosInstance();
    const [message, setMessage] = useState([]);
    const [selectedMessage, setselectedMessage] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const history = useHistory();
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;

    useEffect(() => {
        const fetchmessage = async () => {
            try {
                setLoading(true);
                const response = await axiosInstance.get(``);
                setMessage(response.data);
                console.log(response.data);
            } catch (err) {
                console.error("Error fetching message:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchmessage();
    }, []);


    const handleEditClick = (message) => {
        history.push('/add-message', { message });
    };

    const handleCloseModal = () => {
        setIsViewModalOpen(false);
        setselectedMessage(null);
    };

    const handleUpdatemessage = async () => {
        try {
            setLoading(true);
            handleCloseModal();
            const response = await axiosInstance.put(`${selectedMessage.id}`, selectedMessage);
            console.log("Edit Successfully");
            setMessage((prevmessage) =>
                prevmessage.map((message) => (message.id === selectedMessage.id ? response.data : message))
            );
            handleCloseModal();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDeletemessage = async () => {
        try {
            setLoading(true);
            handleCloseModal();
            await axiosInstance.delete(`${selectedMessage.id}`);
            console.log("Delete Successfully");
            setMessage(message.filter(message => message.id !== selectedMessage.id));
            handleCloseModal();
        } catch (err) {
            console.error("Failed to delete message:", err);
        } finally {
            setLoading(false);
        }
    };

    const pageCount = Math.ceil(message.length / itemsPerPage);

    const filteredmessage = message.filter(message =>
        message.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        message.mobileNumber.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const paginatedmessage = filteredmessage.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
    );

    return (
        <div className='message-management-page'>
            <div className="message-management-container box-shadow">
                <div className='message-management-head p-15'>
                    <h2>Messages</h2>
                </div>
                <div className="message-management-content">
                    {loading && <Loading />}
                    {!loading && (
                        <div
                            className="message-management-content1"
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
                                        placeholder="Search message..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                            </div>

                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Mail Id</th>
                                        <th>Messages</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {/* {paginatedmessage.length > 0 ? (
                                        paginatedmessage.map((message, index) => (
                                            <tr key={index}>
                                                <td className="text-left">{message.firstName}</td>
                                                <td className="text-left">{message.emailId}</td>
                                                <td className="text-center">{message.mobileNumber}</td>
                                                <td className="text-center">
                                                    <p className={message.activeStatus ? "active" : "inactive"}>
                                                        {message.activeStatus ? "Active" : "Inactive"}
                                                    </p>
                                                </td>
                                                <td className="icons text-center">
                                                  <LuFileEdit
                                                title="Edit"
                                                onClick={() => handleEditClick(message)}
                                            />

                                                    <RiDeleteBin6Line title="Delete" onClick={() => handleViewClick(message)} />
                                                    <MdOutlineRemoveRedEye title="view" />
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-center">No message available</td>
                                        </tr>
                                    )} */}

                                    <tr>
                                        <td className="text-left">ABCD01</td>
                                        <td className="text-left">	yogees@gmil.com</td>
                                        <td className="text-left">Lorem ipsum dolor sit amet, consectetur, 
                                        incididunt ut labore dolore.adipiscing elit.</td>
                                        <td className="text-center">
                                            <p className="active">
                                            Replied
                                            </p>
                                        </td>
                                        <td className="icons text-center">
                                            <LuFileEdit
                                                title="Edit"
                                                onClick={() => handleEditClick(message)}
                                            />
                                            <RiDeleteBin6Line title="Delete" />
                                            <MdOutlineRemoveRedEye title="Approve" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="text-left">ABCD01</td>
                                        <td className="text-left">	yogees@gmil.com</td>
                                        <td className="text-left">Lorem ipsum dolor sit amet, consectetur, 
                                        incididunt ut labore dolore.adipiscing elit.</td>
                                        <td className="text-center">
                                            <p className="inactive">
                                            Pending
                                            </p>
                                        </td>
                                        <td className="icons text-center">
                                            <LuFileEdit
                                                title="Edit"
                                                onClick={() => handleEditClick(message)}
                                            />
                                            <RiDeleteBin6Line title="Delete" />
                                            <MdOutlineRemoveRedEye title="Approve" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="text-left">ABCD01</td>
                                        <td className="text-left">	yogees@gmil.com</td>
                                        <td className="text-left">Lorem ipsum dolor sit amet, consectetur, 
                                        incididunt ut labore dolore.adipiscing elit.</td>
                                        <td className="text-center">
                                            <p className="active">
                                            Replied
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
                                        <td className="text-left">	yogees@gmil.com</td>
                                        <td className="text-left">Lorem ipsum dolor sit amet, consectetur, 
                                        incididunt ut labore dolore.adipiscing elit.</td>
                                        <td className="text-center">
                                            <p className="inactive">
                                            Pending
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
                            <button className="delete btn" onClick={handleDeletemessage}>Yes, Delete</button>
                            <button className="btn-cancel" onClick={handleCloseModal}>No, Cancel</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Messages;
