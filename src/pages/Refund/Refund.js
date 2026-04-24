import React, { useState, useEffect } from 'react';
import { FaPlus } from "react-icons/fa6";
import { Link } from 'react-router-dom/cjs/react-router-dom.min';
import { fetchRefundStatus, getRefundsByVendor } from '../../services/api';
import Loading from '../../components/Loading/Loading';
import { FaSearch } from "react-icons/fa";
import { useSelector } from 'react-redux';
import Pagination from '../../utils/Pagenation/Pagenation';

function Refund() {
    const [refunds, setRefunds] = useState([]);
    const [loading, setLoading] = useState(false);
    const vendorId = useSelector((state) => state.auth.user.vendorId);
    console.log(vendorId);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadRefundStatus();
    }, []);

    const loadRefundStatus = async () => {
        setLoading(true);
        try {
            const data = await fetchRefundStatus(true);
            setRefunds(data);
        } catch (error) {
            console.error('Failed to fetch refund status:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(0); // Reset page to 0 when searching
    };

    const filteredPayments = refunds.filter(payment =>
        payment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.orderAmount.toString().includes(searchTerm)
    );

    const pageCount = Math.ceil(filteredPayments.length / itemsPerPage); // Page count based on filtered subcategories


    const paginatedPayments = filteredPayments.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
    );
    return (
        <div className='Payment-page'>
            {loading && <Loading />}
            {!loading && (
                <div className='Payment-container box-shadow'>
                    <div className='Payment-head p-15'>
                        <h2>Refund Requests</h2>
                        <div className="btns">
                            <Link to='/add-refund'>
                                <span style={{ cursor: 'pointer', gap: '10px' }} >
                                    <FaPlus /> Add Payment
                                </span>
                            </Link>
                        </div>
                    </div>
                    <div className="table-filters">
                        <div className="search-filter">
                            <label htmlFor="searchName">
                                <FaSearch />
                            </label>
                            <input
                                type="text"
                                id="searchName"
                                placeholder="Search Vendor..."
                                value={searchTerm}
                                onChange={handleSearchChange}
                            />
                        </div>
                    </div>
                    <div className="Payment-content">
                        <div className="Payment-content1" style={{ overflowX: "auto" }}>
                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Order Id</th>
                                        <th>Payment Reference</th>
                                        <th>Payment Date</th>
                                        <th>Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedPayments.length > 0 ? (
                                        paginatedPayments.map((payment, index) => (
                                            <tr key={index}>
                                                <td className="text-center">{payment.orderId}</td>
                                                <td className="text-left">{payment.paymentReference}</td>
                                                <td className="text-center">{payment.paymentDate}</td>
                                                <td className="text-right">₹ {payment.orderAmount.toFixed(2)}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="text-center">No Refunds available</td>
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
                </div>
            )}
        </div>
    );
}

export default Refund;
