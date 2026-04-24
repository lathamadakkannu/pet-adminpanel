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
import './VendorManagement.scss';

import { deleteVendor, getAllVendorRegs } from '../../services/api';

function VendorManagement() {
    const [vendors, setVendors] = useState([]);
    const [selectedVendor, setselectedVendor] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;
    const history = useHistory();
    const [showApprovalModal, setShowApprovalModal] = useState(false);
    const fetchvendors = async () => {
        try {
            setLoading(true);
            const data = await getAllVendorRegs();
            setVendors(data);
            console.log(data);
        }
        catch (err) {
            console.error("Error fetching vendors:", err);
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchvendors();
    }, []);


    const handleEditClick = (vendor) => {
        history.push({
            pathname: '/add-vendor',
            state: { vendor },
        });
    };

    const handleViewClick = (vendor) => {
        console.log("Selected vendor: ", vendor);
        setselectedVendor(vendor.vendorDTO);
    };

    const handleCloseModal = () => {
        setIsViewModalOpen(false);
        setselectedVendor(null);
    };

    const handleDeleteIconClick = (vendor) => {
        setselectedVendor(vendor);
        setIsViewModalOpen(true);
    };

    const handleDeleteUser = async () => {
        if (!selectedVendor || !selectedVendor.vendorDTO?.id) {
            console.error("No vendor selected or vendor ID is missing");
            return;
        }

        try {
            setLoading(true);
            await deleteVendor(selectedVendor.vendorDTO.id);
            fetchvendors();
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



    const filteredVendors = vendors.filter((vendor) =>
        (vendor?.userDTO?.firstName?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (vendor?.vendorDTO?.shopName?.toLowerCase() || "").includes(searchTerm.toLowerCase())
    );
    const paginatedVendors = filteredVendors.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
    );
    const pageCount = Math.ceil(filteredVendors.length / itemsPerPage);


    return (
        <div className='vendor-management-page'>
            <div className="vendor-management-container box-shadow">
                <div className='vendor-management-head p-15'>
                    <h2>Vendor Management</h2>
                    <div className="btns">
                        <Link to="/add-vendor">
                            <span style={{ gap: '5px', cursor: 'pointer' }}>
                                <FaPlus /> Add Vendor
                            </span>
                        </Link>
                    </div>
                </div>
                <div className="vendor-management-content">
                    {loading && <Loading />}
                    {!loading && (
                        <div className="vendor-management-content1" style={{ overflowX: "auto" }}>
                            <div className="table-filters">
                                <div className="search-filter">
                                    <label htmlFor="searchName"><FaSearch /></label>
                                    <input
                                        type="text"
                                        id="searchName"
                                        placeholder="Search Vendors..."
                                        value={searchTerm}
                                        onChange={handleSearchChange}
                                    />
                                </div>
                            </div>

                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Vendor Name</th>
                                        <th>Shop Name</th>
                                        <th>Contact Number</th>
                                        <th>Active Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedVendors.length > 0 ? (
                                        paginatedVendors.map((vendor, index) => (
                                            <tr key={index}>
                                                <td className="text-left">{vendor?.userDTO?.firstName || "N/A"}</td>
                                                <td className="text-left">{vendor?.vendorDTO?.shopName || "N/A"}</td>
                                                <td className="text-center">{vendor?.vendorDTO?.contactDetails || "N/A"}</td>
                                                <td className="text-center">
                                                    <p className={vendor?.vendorDTO?.activeStatus ? "active" : "inactive"}>
                                                        {vendor?.vendorDTO?.activeStatus ? "Active" : "Inactive"}
                                                    </p>
                                                </td>
                                                <td className="icons text-center">
                                                    <LuFileEdit title="Edit" onClick={() => handleEditClick(vendor)} />
                                                    <RiDeleteBin6Line title="Delete" onClick={() => handleDeleteIconClick(vendor)} />
                                                    {/* <CiSquareInfo title="Approve" onClick={() => handleViewClick(vendor)} /> */}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-center">No vendors found matching the search criteria.</td>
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

export default VendorManagement;
