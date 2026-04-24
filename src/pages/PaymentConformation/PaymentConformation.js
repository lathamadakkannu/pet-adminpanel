import React, { useState, useEffect } from "react";
import { CiSquareInfo } from "react-icons/ci";
import "./PaymentConformation.scss";
import { payVendorconfirm, getUnconfirmedPayments } from "../../services/api";
import Loading from "../../components/Loading/Loading";
import { FaSearch } from "react-icons/fa";
import { useSelector } from 'react-redux';
import Pagination from "../../utils/Pagenation/Pagenation";

function PaymentPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(false);
    const [showApprovalModal, setShowApprovalModal] = useState(false);
    const [payments, setPayments] = useState([]);
    const [selectedPayment, setSelectedPayment] = useState(null);
    const userId = useSelector(state => state.auth.user.userId);
    const [paymentStatus, setPaymentStatus] = useState("false");
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;
    const fetchPayments = async () => {
        setLoading(true);
        try {
            const data = await getUnconfirmedPayments(userId, paymentStatus);
            setPayments(data);
        } catch (error) {
            console.error('Error fetching payments:', error);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchPayments();
    }, [paymentStatus]);

    const openApprovalModal = (payment) => {
        setSelectedPayment(payment);
        setShowApprovalModal(true);
    };

    const handleCloseModal = () => {
        setShowApprovalModal(false);
        setSelectedPayment(null);
    };

    const confirmPayment = async () => {
        if (selectedPayment) {
            try {
                const response = await payVendorconfirm(selectedPayment.id);
                alert(`Payment  confirmed successfully.`);
                console.log("response", response.data);
                setPayments(payments.filter((payment) => payment.id !== selectedPayment.id));
                handleCloseModal();
            } catch (error) {
                console.error("Error confirming payment:", error);
                alert(`Error confirming payment: ${error.message}`);
            }
        }
    };

    const renderTableRows = () => {
        return paginatedPayments
            .filter((payment) =>
                payment.paymentReference.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map((payment) => (
                <tr key={payment.id}>
                    <td className="text-left">{payment.paymentReference}</td>
                    <td className="text-left">{new Date(payment.paymentDate).toLocaleString()}</td>
                    <td className="text-right">₹ {payment.totalAmount.toFixed(2)}</td>
                    {paymentStatus === "false" && (
                        <td className="icons text-center">
                            <CiSquareInfo
                                title="Approve"
                                onClick={() => openApprovalModal(payment)}
                            />
                        </td>
                    )}
                </tr>
            ));
    };

    const handleChange = (e) => {
        setPaymentStatus(e.target.value);
    };



    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(0);
    };

    const filteredPayments = payments.filter(payments =>
        payments.paymentReference.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const pageCount = Math.ceil(filteredPayments.length / itemsPerPage); // Page count based on filtered subcategories

    const paginatedPayments = filteredPayments.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
    );


    return (
        <div className="conformation-page">
            {loading && <Loading />}
            {!loading && (
                <div className="conformation-container box-shadow">
                    <div className="conformation-head p-15">
                        <h2>Payment Confirmation</h2>
                    </div>
                    <div className="table-filters flex-column">
                        <div className="search-filter w-start">
                            <label htmlFor="searchName">
                                <FaSearch />
                            </label>
                            <input
                                type="text"
                                id="searchName"
                                placeholder="Search payment reference..."
                                value={searchTerm}
                                onChange={handleSearchChange}
                            />
                        </div>
                        <div className="dropdown-filters w-100">
                            <div className="dropdown-filter flex-wrap">
                                <select
                                    id="statusSelect"
                                    value={paymentStatus}
                                    onChange={handleChange}
                                >
                                    <option value="false">Unconfirmed</option>
                                    <option value="true">Confirmed</option>
                                </select>
                            </div>

                            <button
                                className="btn"
                                title="Clear Filter"
                                onClick={() => {
                                    setPaymentStatus("false");
                                    setCurrentPage(0)
                                }}
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                    <div className="conformation-content">
                        <div className="conformation-content1" style={{ overflowX: "auto" }}>
                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Payment Reference</th>
                                        <th>Payment Date</th>
                                        <th>Total Amount</th>
                                        {paymentStatus === "false" && <th>Actions</th>}
                                    </tr>
                                </thead>
                                <tbody>{renderTableRows()}</tbody>
                            </table>
                        </div>
                        <Pagination
                            currentPage={currentPage}
                            pageCount={pageCount}
                            setCurrentPage={setCurrentPage}
                        />
                    </div>
                    {showApprovalModal && selectedPayment && (
                        <div className="screen">
                            <div className="screen-container delete-popup">
                                <h3>Payment Confirmation</h3>
                                <p>
                                    Are you sure you want to confirm the payment with reference{" "}
                                    <strong>{selectedPayment.paymentReference}</strong>?
                                </p>
                                <div className="btn-display-request">
                                    <button
                                        className="delete btn approve-btn"
                                        onClick={confirmPayment}
                                    >
                                        Confirm Payment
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

export default PaymentPage;
