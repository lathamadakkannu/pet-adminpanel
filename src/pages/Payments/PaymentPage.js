import React, { useState, useEffect } from 'react';
import { FaPlus } from "react-icons/fa6";
import './PaymentPage.scss';
import { Link } from 'react-router-dom/cjs/react-router-dom.min';
import { getAllVendorStatusWithFilters } from '../../services/api';
import Loading from '../../components/Loading/Loading';
import { FaSearch } from "react-icons/fa";
import Pagination from '../../utils/Pagenation/Pagenation';

function PaymentPage() {
    const [payments, setPayments] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;

    useEffect(() => {
        const fetchPayments = async () => {
            setLoading(true);
            try {
                const response = await getAllVendorStatusWithFilters(2, true);
                setPayments(response);
                console.log(response);
            } catch (error) {
                console.error("Error fetching categories:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPayments();
    }, []);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(0); // Reset page to 0 when searching
    };

    const filteredPayments = payments.filter(payment =>
        payment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.orderAmount.toString().includes(searchTerm)
    );

    const pageCount = Math.ceil(filteredPayments.length / itemsPerPage);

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
                        <h2>Vendor Payment</h2>
                        <div className="btns">
                            <Link to='/add-payment'>
                                <span style={{ cursor: 'pointer', gap: '10px' }}>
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
                                        <th>Vendor Name</th>
                                        <th>Payment Reference</th>
                                        <th>Payment Date</th>
                                        <th>Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedPayments.map(payment => (
                                        <tr key={payment.id}>
                                            <td className="text-left">{payment.name}</td>
                                            <td className="text-left">{payment.paymentReference}</td>
                                            <td className="text-center">
                                                <p>{new Date(payment.orderDate).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
                                                </td>
                                            <td className="text-right">₹ {payment.orderAmount.toFixed(2)}</td>
                                        </tr>
                                    ))}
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

export default PaymentPage;
