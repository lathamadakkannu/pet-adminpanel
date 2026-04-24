import React, { useState, useEffect } from 'react';
import { LuFileEdit } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import useAxiosInstance from '../../services/useAxiosInstance';
import DeletePopup from '../../utils/DeletePopup/DeletePopup';
import Loading from '../../components/Loading/Loading';
import Pagination from '../../utils/Pagenation/Pagenation';
import { FaSearch } from "react-icons/fa";
import './UserManagement.scss';
import { FaPlus } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { useHistory } from 'react-router-dom';
import { deleteUser, getAllUsers } from '../../services/api';

function UserAll() {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const history = useHistory();
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;
    const [searchTerm, setSearchTerm] = useState('');


    const fetchUsers = async () => {
        try {
            setLoading(true);
            const data = await getAllUsers();
            setUsers(data);
            console.log(data);
        } catch (err) {
            console.error("Error fetching users:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);


    const handleEditClick = (user) => {
        history.push({
            pathname: '/add-user',
            state: { user },
        });
    };

    const handleViewClick = (user) => {
        setSelectedUser(user);
        setIsViewModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsViewModalOpen(false);
        setSelectedUser(null);
    };

    const handleDeleteUser = async () => {
        try {
            setLoading(true);
            handleCloseModal();
            await deleteUser(selectedUser.id)
                .then(() => {
                    fetchUsers();
                    handleCloseModal();
                    console.log("Delete Successfully");
                })
        } catch (err) {
            console.error("Failed to delete user:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(0); // Reset page to 0 when searching
      };
      
      // Filter users based on the search term
      const filteredUsers = users.filter(user =>
        user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.mobileNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
      
      // Calculate page count based on filtered users
      const pageCount = Math.ceil(filteredUsers.length / itemsPerPage);
      
      // Paginate filtered users
      const paginatedUsers = filteredUsers.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
      );
      

    return (
        <div className='user-management-page'>
            <div className="user-management-container box-shadow">
                <div className='user-management-head p-15'>
                    <h2>User Management</h2>
                    <div className="btns">
                        <Link to="/add-user">
                            <span style={{ gap: '5px', cursor: 'pointer' }}>
                                <FaPlus /> Add User
                            </span>
                        </Link>
                    </div>
                </div>
                <div className="user-management-content">
                    {loading && <Loading />}
                    {!loading && (
                        <div
                            className="user-management-content1"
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
                                        placeholder="Search Users..."
                                        value={searchTerm}
                                        onChange={handleSearchChange}
                                    />
                                </div>
                            </div>

                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>User Name</th>
                                        <th>Email Id</th>
                                        <th>Contact Number</th>
                                        <th>ActiveStatus</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {paginatedUsers.length > 0 ? (
                                        paginatedUsers.map((user, index) => (
                                            <tr key={index}>
                                                <td className="text-left">{user.firstName}</td>
                                                <td className="text-left">{user.emailId}</td>
                                                <td className="text-center">{user.mobileNumber}</td>
                                                <td className="text-center">
                                                    <p className={user.activeStatus ? "active" : "inactive"}>
                                                        {user.activeStatus ? "Active" : "Inactive"}
                                                    </p>
                                                </td>
                                                <td className="icons text-center">
                                                    <LuFileEdit
                                                        title="Edit"
                                                        onClick={() => handleEditClick(user)} // Pass the correct  object
                                                    />


                                                    <RiDeleteBin6Line title="Delete" onClick={() => handleViewClick(user)} />
                                                    {/* <MdOutlineRemoveRedEye title="view" /> */}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-center">No Users available</td>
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

                {isViewModalOpen && (
                    <div className="screen">
                        <div className="screen-container delete-popup">
                            <h3>Confirm Deletion</h3>
                            <p className='dlt-content'>Are you sure you want to delete?</p>
                            <button className="delete btn" onClick={handleDeleteUser}>Yes, Delete</button>
                            <button className="canceled-btn" onClick={handleCloseModal}>No, Cancel</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default UserAll;
