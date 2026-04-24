import React, { useState, useEffect } from 'react';
import { FaPlus } from "react-icons/fa6";
import './PaymentPage.scss';
import { Link } from 'react-router-dom';
import { getAllVendorStatusWithFilters } from '../../services/api';
import Loading from '../../components/Loading/Loading';
import { FaSearch } from "react-icons/fa";

function PaymentPage() {
    const [payments, setPayments] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchPayments = async () => {
            setLoading(true);
            try {
                const response = await getAllVendorStatusWithFilters(2, true);
                setPayments(response);
                console.log(response);
            } catch (error) {
                console.error("Error fetching payments:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPayments();
    }, []);

    const filteredPayments = payments.filter(payment =>
        (payment.name && payment.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (payment.orderAmount && payment.orderAmount.toString().includes(searchQuery))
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
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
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
                                        <th>Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredPayments.length > 0 ? (
                                        filteredPayments.map(payment => (
                                            <tr key={payment.id}>
                                                <td className="text-left">{payment.name}</td>
                                                <td className="text-left">{payment.paymentReference}</td>
                                                <td className="text-right">
                                                    ₹ {payment.orderAmount ? payment.orderAmount.toFixed(2) : '0.00'}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="3" className="text-center">No Payments available</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default PaymentPage;
