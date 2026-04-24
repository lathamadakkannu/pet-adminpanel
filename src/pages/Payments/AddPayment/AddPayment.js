import React, { useState, useEffect } from "react";
import "./AddPayment.scss";
import { useHistory } from "react-router-dom";
import {
  getAllVendors,
  getPaymentsByUserIdAndOrderStatus,
  getReturnsOrCancellations,
  payVendor,
} from "../../../services/api";
import Loading from "../../../components/Loading/Loading";
import axios from "axios";
import { useSelector } from "react-redux";

function AddPayment() {
  const history = useHistory();
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [payments, setPayments] = useState([]);
  const [selectedVendorId, setSelectedVendorId] = useState(0);
  const [selectedPayments, setSelectedPayments] = useState([]);
  const [selectedReturns, setSelectedReturns] = useState([]);
  const userId = useSelector((state) => state.auth.user.userId);
  const [data, setData] = useState([]);

  const handleVendorChange = (event) => {
    const vendorId = Number(event.target.value);
    setSelectedVendorId(vendorId);
    setSelectedPayments([]);
    setPayments([]);
  };

  const handleCheckboxChange = (payment) => {
    setSelectedPayments((prevSelected) => {
      const isSelected = prevSelected.some(
        (p) => p.orderId === payment.orderId
      );
      let updatedSelectedPayments;

      if (isSelected) {
        updatedSelectedPayments = prevSelected.filter(
          (p) => p.orderId !== payment.orderId
        );
      } else {
        updatedSelectedPayments = [...prevSelected, payment];
        console.log("Selected Payment Details:", payment); // Log payment details
      }

      return updatedSelectedPayments;
    });
  };


  const handleReturnCheckboxChange = (item) => {
    setSelectedReturns((prevSelected) => {
      const isSelected = prevSelected.some((r) => r.orderId === item.orderId);
      const updatedSelectedReturns = isSelected
        ? prevSelected.filter((r) => r.orderId !== item.orderId)
        : [...prevSelected, item];
      console.log("Selected Return/Cancellation Details:", item);
      return updatedSelectedReturns;
    });
  };

  const totalPaymentAmount = selectedPayments.reduce(
    (acc, payment) => acc + payment.totalAmount,
    0
  );

  const totalReturnAmount = selectedReturns.reduce(
    (acc, item) => acc + item.totalAmount,
    0
  );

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
    const fetchPayments = async () => {
      try {
        const response = await getPaymentsByUserIdAndOrderStatus(
          selectedVendorId,
          2
        );

        if (
          response &&
          Array.isArray(response.paymentList) &&
          Array.isArray(response.cancelOrRetrunList)
        ) {
          const sanitizedPayments = response.paymentList.map((payment) => ({
            ...payment,
            orderAmount: payment.orderAmount || 0,
          }));
          const sanitizedReturns = response.cancelOrRetrunList.map((item) => ({
            ...item,
            totalAmount: item.totalAmount || 0,
          }));
          setPayments(sanitizedPayments);
          setData(sanitizedReturns);
          console.log(sanitizedReturns);

        } else {
          console.error("Response doesn't contain expected arrays:", response);
        }
      } catch (error) {
        console.error("Failed to fetch payments:", error);
      }
    };

    if (selectedVendorId) {
      fetchPayments();
    }
  }, [selectedVendorId]);

  const handleSubmit = async () => {
    if (selectedPayments.length === 0 && selectedReturns.length === 0) {
      alert("Please select at least one payment or return/cancellation.");
      return;
    }

    // Prepare the data for the API
    const orderIds = selectedPayments.map((payment) => payment.orderId);
    const deductionOrderIds = selectedReturns.map((item) => item.orderId);

    const payload = {
      orderIds,
      deductionOrderIds,
      totalAmount: totalPaymentAmount - totalReturnAmount,
      paymentMode: "Online",
      paymentReference: "REF123456",
      remarks: "Monthly vendor payment",
    };

    console.log("Submitting payload:", payload);

    setLoading(true);
    try {
      const response = await payVendor(payload );

      console.log("API Response:", response.data);
      alert("Payment submitted successfully!");
      history.push("/payment-page");
    } catch (error) {
      console.error("Error submitting payment:", error);
      alert("Failed to submit payment. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="addpayment-page">
      {loading && <Loading />}
      {!loading && (
        <div className="addpayment-container box-shadow">
          {/* Vendor Selection */}
          <div className="addpayment-head p-15">
            <h2>Vendor Payment</h2>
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

          {/* Payment List */}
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
                  {payments.map((payment) => (
                    <tr key={payment.orderId}>
                      <td className='text-center'>
                        <input
                          type="checkbox"
                          checked={selectedPayments.some(
                            (selected) => selected.orderId === payment.orderId
                          )}
                          onChange={() => handleCheckboxChange(payment)}
                        />
                      </td>
                      <td className='text-left'>{payment.productName || "N/A"}</td>
                      <td className='text-center'>{payment.quantity}</td>
                      <td className='text-right'>{payment.totalAmount.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Return/Cancellation List */}
            {data.length > 0 && (
              <div className="add-payment-table" style={{ overflowX: "auto" }}>
                <h3>Return/Cancellation List</h3>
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
                    {data.map((item) => (
                      <tr key={item.orderId}>
                        <td className='text-center'>
                          <input
                            type="checkbox"
                            checked={selectedReturns.some(
                              (selected) => selected.orderId === item.orderId
                            )}
                            onChange={() => handleReturnCheckboxChange(item)}
                          />
                        </td>
                        <td className='text-left'>{item.productName || "N/A"}</td>
                        <td className='text-center'>{item.quantity}</td>
                        <td className='text-right'>{item.totalAmount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Total Amounts */}
            <div className="total-amount">
              <strong>Payment Amount:</strong> ₹ {totalPaymentAmount.toFixed(
                2
              )}
            </div>
            <div className="total-amount">
              <strong>Return/Cancellation Amount:</strong> ₹ {totalReturnAmount.toFixed(2)}
            </div>

            <div className="total-amount">
              <strong>Total Payment Amount:</strong> ₹ {(totalPaymentAmount - totalReturnAmount).toFixed(2)}
            </div>

            {/* Buttons */}
            <div className="btn-container">
              <div className="alert-msg">
                <p className="error">*</p> is mandatory.
              </div>
              <div className="content-btn">
                <button
                  className="cancel-btn"
                  onClick={() => history.push("/payment-page")}
                >
                  Cancel
                </button>
                <button className="update-btn" disabled={totalPaymentAmount - totalReturnAmount <= 0}
                  onClick={handleSubmit}>
                  Pay Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddPayment;
