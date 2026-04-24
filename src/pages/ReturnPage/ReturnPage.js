import React, { useState, useEffect } from 'react';
import { CiSquareInfo } from 'react-icons/ci';
import './ReturnPage.scss';
import Loading from '../../components/Loading/Loading';
import { FaSearch } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { approveReturnRequest, editProduct, getNotApprovedReturnRequests } from '../../services/api';
import Pagination from '../../utils/Pagenation/Pagenation';

function ReturnPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(false);
    const [showApprovalModal, setShowApprovalModal] = useState(false);
    const [data, setData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const userId = useSelector((state) => state.auth.user.userId);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;

    const fetchReturns = async () => {
        setLoading(true);
        try {
            const response = await getNotApprovedReturnRequests(userId);
            setData(response);
            setFilteredData(response);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReturns();
    }, [userId]);

    const openApprovalModal = (item) => {
        setSelectedItem(item);
        setShowApprovalModal(true);
    };

    const handleCloseModal = () => {
        setShowApprovalModal(false);
        setSelectedItem(null);
    };

    useEffect(() => {
        const filtered = data.filter((item) =>
            item.returnReason.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredData(filtered);
    }, [searchTerm, data]);



    const handleApproval = async () => {
        if (!selectedItem) return;

        try {
            const updatedStockQuantity = selectedItem.stockQuantity + selectedItem.returnQuantity;

            const patchPayload = {
                price: null,
                stockQuantity: updatedStockQuantity,
                discount: null,
                minStockLevel: null,
            };

            const response = await editProduct(selectedItem.productId, patchPayload);
            console.log('Product stock updated successfully');

            console.log('Response after updating product:', response);

            const payload = {
                id: selectedItem.id,
                orderId: selectedItem.orderId,
                returnReason: selectedItem.returnReason,
                returnStatus: 'Approved',
                requestedDate: selectedItem.requestedDate,
                approvedDate: new Date().toISOString(),
                isApproved: true,
                userId: userId,
                createdDate: selectedItem.createdDate,
                returnQuantity: selectedItem.returnQuantity,
                stockQuantity: updatedStockQuantity,
                uniqueOrderId: selectedItem.uniqueOrderId,
                productId: selectedItem.productId,
            };

            await approveReturnRequest(payload);

            const updatedData = data.filter((item) => item.id !== selectedItem.id);
            setData(updatedData);
            setFilteredData(updatedData);
            window.alert('Return request approved successfully!');
            handleCloseModal();
        } catch (error) {
            console.error('Error approving return:', error);
            window.alert('An error occurred while approving the return request. Please try again.');
        }
    };


    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(0); // Reset page to 0 when searching
    };

    const filteredRefund = data.filter(data =>
        data.returnReason.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const pageCount = Math.ceil(filteredRefund.length / itemsPerPage);

    const paginatedRefund = filteredRefund.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
    );

    return (
        <div className="return-page">
            {loading && <Loading />}
            {!loading && (
                <div className="return-container box-shadow">
                    <div className="return-head p-15">
                        <h2>Return Orders</h2>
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
                    <div className="return-content">
                        <div className="return-content1" style={{ overflowX: 'auto' }}>
                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Return Reason</th>
                                        <th>Return Status</th>
                                        <th>Requested Date</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedRefund.length > 0 ? (
                                        paginatedRefund.map((item, intex) => (
                                            <tr key={intex}>
                                                <td className="text-left">{item.returnReason}</td>
                                                <td className="text-left">{item.returnStatus}</td>
                                                <td className="text-center">
                                                    {new Date(item.requestedDate).toLocaleDateString()}
                                                </td>
                                                <td className="icons text-center">
                                                    <CiSquareInfo
                                                        title="Approve"
                                                        onClick={() => openApprovalModal(item)}
                                                    />
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="text-center">No Return Data available</td>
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
                                <h3>Return Approval</h3>
                                <p>
                                    Are you sure you want to approve this return request for{' '}
                                    <strong>{selectedItem?.returnReason}</strong>?
                                </p>
                                <div className="btn-display-request">
                                    <button className="delete btn approve-btn" onClick={handleApproval}>
                                        Approve
                                    </button>
                                    <button className="canceled-btn" onClick={handleCloseModal}>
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

export default ReturnPage;
