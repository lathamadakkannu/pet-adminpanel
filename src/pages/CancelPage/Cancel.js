import React, { useState, useEffect } from 'react';
import { CiSquareInfo } from 'react-icons/ci';
import './Cancel.scss';
import Loading from '../../components/Loading/Loading';
import { FaSearch } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { getNotApprovedCancelRequests, approveCancelRequest, editProduct } from '../../services/api';
import Pagination from '../../utils/Pagenation/Pagenation';

function Cancel() {
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(false);
    const [showApprovalModal, setShowApprovalModal] = useState(false);
    const [data, setData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [selectedId, setSelectedId] = useState(null);
    const userId = useSelector((state) => state.auth.user.userId);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await getNotApprovedCancelRequests(userId);
            setData(response);
            setFilteredData(response);
            console.log(response);

        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [userId]);

    const openApprovalModal = (id) => {
        setSelectedId(id);
        setShowApprovalModal(true);
    };

    const handleCloseModal = () => {
        setShowApprovalModal(false);
        setSelectedId(null);
    };



    const handleApproval = async () => {
        if (!selectedId) return;
    
        try {
            const selectedItem = data.find((item) => item.id === selectedId);
            if (!selectedItem) {
                alert('Item not found.');
                return;
            }
            const updatedStockQuantity = selectedItem.stockQuantity + selectedItem.returnQuantity;
            console.log(selectedItem.stockQuantity);
            console.log(selectedItem.returnQuantity);
    
            const patchPayload = {
                price: null,
                stockQuantity: updatedStockQuantity,
                discount: null,
                minStockLevel: null,
            };
    
            await editProduct(selectedItem.productId, patchPayload);
    
            console.log('Product stock updated successfully');
    
            const approvalPayload = { ...selectedItem, isApproved: true };
    
            await approveCancelRequest(approvalPayload);
            const updatedData = data.filter((item) => item.id !== selectedId);
            setData(updatedData);
            setFilteredData(updatedData);
    
            alert('Cancellation approved successfully!');
            handleCloseModal();
            fetchData();
        } catch (error) {
            console.error('Error approving cancellation:', error);
            alert('Failed to approve cancellation. Please try again.');
        }
    };
    

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(0); 
    };
    
    const filteredCancel = data.filter(data =>
        data.cancelReason.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const pageCount = Math.ceil(filteredCancel.length / itemsPerPage);

    const paginatedCancel = filteredCancel.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
    );



    return (
        <div className="cancel-page">
            {loading && <Loading />}
            {!loading && (
                <div className="cancel-container box-shadow">
                    <div className="cancel-head p-15">
                        <h2>Cancel Orders</h2>
                    </div>
                    <div className="table-filters flex-column">
                        <div className="search-filter">
                            <label htmlFor="searchName">
                                <FaSearch />
                            </label>
                            <input
                                type="text"
                                id="searchName"
                                placeholder="Search Orders..."
                                value={searchTerm}
                                onChange={handleSearchChange}
                            />
                        </div>
                    </div>
                    <div className="cancel-content">
                        <div className="cancel-content1" style={{ overflowX: 'auto' }}>
                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Cancel Reason</th>
                                        <th>Cancel Status</th>
                                        <th>Requested Date</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedCancel.length > 0 ?(
                                        paginatedCancel.map((item) => (
                                            <tr key={item.id}>
                                                <td className="text-left">{item.cancelReason}</td>
                                                <td className="text-left">{item.cancelStatus}</td>
                                                <td className="text-right">{item.requestedDate}</td>
                                                <td className="icons text-center">
                                                    <CiSquareInfo
                                                        title="Approve"
                                                        onClick={() => openApprovalModal(item.id)} // Pass ID
                                                    />
                                                </td>
                                            </tr>
                                       ))
                                    ) : (
                                      <tr>
                                        <td colSpan="4" className="text-center">No Cancel Data available</td>
                                      </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                        <Pagination
                            currentPage={currentPage}
                            pageCount={pageCount}
                            setCurrentPage={setCurrentPage}
                        />
                    </div>
                    {showApprovalModal && (
                        <div className="screen">
                            <div className="screen-container delete-popup">
                                <h3>Payment Confirmation</h3>
                                <p>Are you sure you want to update the status of this product?</p>
                                <div className="btn-display-request">
                                    <button
                                        className="delete btn approve-btn"
                                        onClick={handleApproval}
                                    >
                                        Approve
                                    </button>
                                    <button
                                        className="canceled-btn"
                                        onClick={handleCloseModal}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default Cancel;
