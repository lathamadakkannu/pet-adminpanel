import React, { useState, useEffect } from 'react';
import { LuFileEdit } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { CiSquareInfo } from 'react-icons/ci';
import Loading from '../../components/Loading/Loading';
import Pagination from '../../utils/Pagenation/Pagenation';
import { FaSearch } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { useHistory } from 'react-router-dom';
import './Veterinarian.scss';

import { deleteVeterinarian, getAllVeterinarians } from '../../services/api';

function Veterinarian() {
    const [veterinarians, setVeterinarians] = useState([]);
    const [selectedVeterinarians, setselectedVeterinarians] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;
    const history = useHistory();
    const [showApprovalModal, setShowApprovalModal] = useState(false);

    const fetchveterinarians = async () => {
        try {
            setLoading(true);
            const data = await getAllVeterinarians();
            setVeterinarians(data);
            console.log(data);
        }
        catch (err) {
            console.error("Error fetching veterinarians:", err);
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchveterinarians();
    }, []);


    const handleEditClick = (veterinarian) => {
        history.push({
            pathname: '/add-veterinarian',
            state: { veterinarian },
        });
    };

    const handleViewClick = (veterinarian) => {
        console.log("Selected vendor: ", veterinarian);
        setselectedVeterinarians(veterinarian.veterinarianDTO);
    };

    const handleCloseModal = () => {
        setIsViewModalOpen(false);
        setselectedVeterinarians(null);
    };

    const handleDeleteIconClick = (veterinarian) => {
        setselectedVeterinarians(veterinarian);
        setIsViewModalOpen(true);
    };

    const handleDeleteUser = async () => {
        if (!selectedVeterinarians || !selectedVeterinarians.veterinarianDTO?.id) {
            console.error("No vendor selected or vendor ID is missing");
            return;
        }

        try {
            setLoading(true);
            await deleteVeterinarian(selectedVeterinarians.veterinarianDTO.id);
            fetchveterinarians();
            console.log("Vendor deleted successfully");
        }
        catch (err) {
            console.error("Failed to delete vendor:", err);
        }
        finally {
            setLoading(false);
            handleCloseModal();
        }
    };

    
    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(0); // Reset page to 0 when searching
    };



    const filteredveterinarians = veterinarians.filter((Veterinarian) =>
        (Veterinarian?.userDTO?.firstName?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (Veterinarian?.veterinarianDTO?.education?.toLowerCase() || "").includes(searchTerm.toLowerCase())
    );

    const pageCount = Math.ceil(filteredveterinarians.length / itemsPerPage);

    const paginatedveterinarians = filteredveterinarians.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
    );

    return (
        <div className='veterinarian-management-page'>
            <div className="veterinarian-management-container box-shadow">
                <div className='veterinarian-management-head p-15'>
                    <h2>Veterinarian Management</h2>
                    <div className="btns">
                        <Link to="/add-veterinarian">
                            <span style={{ gap: '5px', cursor: 'pointer' }}>
                                <FaPlus /> Add Veterinarian
                            </span>
                        </Link>
                    </div>
                </div>
                <div className="veterinarian-management-content">
                    {loading && <Loading />}
                    {!loading && (
                        <div className="veterinarian-management-content1" style={{ overflowX: "auto" }}>
                            <div className="table-filters">
                                <div className="search-filter">
                                    <label htmlFor="searchName"><FaSearch /></label>
                                    <input
                                        type="text"
                                        id="searchName"
                                        placeholder="Search Veterinarian..."
                                        value={searchTerm}
                                        onChange={handleSearchChange}
                                    />
                                </div>
                            </div>

                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Veterinarian Name</th>
                                        <th>Education</th>
                                        <th>Experience</th>
                                        <th>Email</th>
                                        <th>Mobile Number</th>
                                        <th>Animal Type</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedveterinarians.length > 0 ? (
                                        paginatedveterinarians.map((veterinarian, index) => (
                                            <tr key={index}>
                                                <td className="text-left">{veterinarian.firstName }</td>
                                                <td className="text-left">{veterinarian.education}</td>
                                                <td className="text-center">{veterinarian.yearsOfExperience }</td>
                                                <td className="text-left">{veterinarian.emailId.length > 15 ? veterinarian.emailId.substring(0, 15) + "....." : veterinarian.emailId }</td>
                                                <td className="text-center">{veterinarian.mobileNumber }</td>
                                                <td className="text-left">{veterinarian.animalType }</td>
                                                <td className="icons text-center">
                                                    <LuFileEdit title="Edit" onClick={() => handleEditClick(veterinarian)} />
                                                    <RiDeleteBin6Line title="Delete" onClick={() => handleDeleteIconClick(veterinarian)} />
                                                    {/* <CiSquareInfo title="Approve" onClick={() => handleViewClick(vendor)} /> */}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="text-center">No Veterinarians found </td>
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
                            <button className="btn-cancel" onClick={handleCloseModal}>No, Cancel</button>
                        </div>
                    </div>
                )}

                {showApprovalModal && (
                    <div className="screen">
                        <div className="screen-container delete-popup">
                            <h3>Vendor Approvals</h3>
                            <p>Are you sure you want to update the status of this Vendor?</p>
                            <div className="btn-display-request">


                                <button className="canceled-btn" onClick={handleCloseModal}>
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Veterinarian;
