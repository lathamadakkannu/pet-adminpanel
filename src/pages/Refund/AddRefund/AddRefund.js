import React, { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import {
    getAllVendors,
    getRefundsByVendor,
    processRefund,
} from "../../../services/api";
import Loading from "../../../components/Loading/Loading";

function AddRefund() {
    const history = useHistory();
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [refunds, setRefunds] = useState([]);
    const [selectedVendorId, setSelectedVendorId] = useState(0);
    const [selectedPayments, setSelectedPayments] = useState([]);

    const paymentMode = "Credit Card";
    const paymentReference = "TXN123456789";
    const remarks = "Payment for order 12345";

    const handleVendorChange = (event) => {
        const vendorId = Number(event.target.value);
        setSelectedVendorId(vendorId);
        console.log(vendorId, "vendorI");
        setSelectedPayments([]);
        setRefunds([]);
    };

    const handleCheckboxChange = (payment) => {
        setSelectedPayments((prevSelected) => {
            if (prevSelected.some((selected) => selected.orderId === payment.orderId)) {
                return prevSelected.filter((selected) => selected.orderId !== payment.orderId);
            } else {
                return [...prevSelected, payment];
            }
        });
    };


    useEffect(() => {
        const fetchVendors = async () => {
            setLoading(true);
            try {
                const response = await getAllVendors();
                setVendors(response);
            } catch (error) {
                console.error("Error fetching vendors:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchVendors();
    }, []);



    useEffect(() => {
        fetchRefunds();
    }, [selectedVendorId]);

    console.log(selectedVendorId);


    const fetchRefunds = async () => {
        try {
            const data = await getRefundsByVendor(selectedVendorId);
            setRefunds(data);
        } catch (error) {
            console.error('Failed to fetch refunds:', error);
        }
    };

    const submitRefund = async () => {
        if (selectedPayments.length === 0) {
            alert("Please select at least one payment to refund.");
            return;
        }
    
        const payload = {
            orderIds: selectedPayments.map((payment) => payment.orderId),
            totalAmount: selectedPayments.reduce((acc, payment) => acc + payment.totalAmount, 0),
            paymentMode: paymentMode,
            paymentReference: paymentReference,
            remarks: remarks,
        };
    
        try {
            const response = await processRefund(payload);
            if (response.ok) {
                alert("Refund processed successfully!");
                history.push("/refund-page");
            } else {
                const errorText = await response.text();
                console.error("Error:", errorText);
                alert("Failed to process refund. Please check the API and try again.");
            }
        } catch (error) {
            console.error("Error submitting refund:", error);
            alert("An error occurred while processing the refund. Please try again.");
        }
    };
    
    



    return (
        <div className="addpayment-page">
            {loading && <Loading />}
            {!loading && (

                <div className="addpayment-container box-shadow">
                    <div className="addpayment-head p-15">
                        <h2>Refund Payment</h2>
                        <div className="table-filters">
                            <select
                                id="statusSelect"
                                className="padding-20"
                                onChange={handleVendorChange}
                            >
                                <option>Select Vendor</option>
                                {vendors.map((vendor) => (
                                    <option key={vendor.id} value={vendor.id}>
                                        {vendor.userName}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="add-payment">
                        <div className="add-payment-table" style={{ overflowX: "auto" }}>
                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Select</th>
                                        <th>Product Name</th>
                                        <th>Quantity</th>
                                        <th>Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {refunds.map((payment) => (
                                        <tr key={payment.orderId}>
                                            <td className="text-center">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedPayments.some(
                                                        (selected) => selected.orderId === payment.orderId
                                                    )}
                                                    onChange={() => handleCheckboxChange(payment)}
                                                />

                                            </td>
                                            <td className="text-left">{payment.productName || "N/A"}</td>
                                            <td className="text-center">{payment.quantity}</td>
                                            <td className="text-right">
                                                {payment.totalAmount.toFixed(2) || "0.00"}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="total-amount">
                            <strong>Total Payment Amount:</strong> $
                            {selectedPayments
                                .reduce((acc, payment) => acc + payment.totalAmount, 0)
                                .toFixed(2)}
                        </div>


                        <div className="btn-container">
                            <div className="alert-msg">
                                <p className="error">*</p> is mandatory.
                            </div>
                            <div className="content-btn">
                                <button
                                    className="cancel-btn"
                                    onClick={() => history.push("/refund-page")}
                                >
                                    Cancel
                                </button>
                                <button className="update-btn" onClick={submitRefund} >
                                    Submit
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AddRefund;
