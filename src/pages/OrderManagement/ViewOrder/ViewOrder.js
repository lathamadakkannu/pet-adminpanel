import React, { useState, useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import "./ViewOrder.scss";
import { BsFillPrinterFill } from "react-icons/bs";
import { CgCloseR } from "react-icons/cg";
import { IoCallOutline } from "react-icons/io5";
import { IoMailOutline } from "react-icons/io5";
import { IoLocationOutline } from "react-icons/io5";
import { FaRegUser } from "react-icons/fa6";
import {
  getAllOrderStatuses,
  getOrderById,
  updateOrderStatusIdPatch,
  getProductById,
} from "../../../services/api";
import Loading from "../../../components/Loading/Loading";
import { useSelector } from "react-redux";
import { jsPDF } from "jspdf";
import { MdArrowBack } from "react-icons/md";

function ViewOrder() {
  const location = useLocation();
  const { id } = useParams();
  const [order, setOrder] = useState([]);
  const [product, setProduct] =useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [statusOptions, setStatusOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editFormData, setEditFormData] = useState({
    reason: "",
    orderStatusId: 0,
  });
  const userId = useSelector((state) => state.auth.user.userId);
  const roleId = useSelector((state) => state.auth.user.roleId);

  const [orderId, setOrderId] = useState(id);

  const fetchOrder = async () => {
    if (orderId) {
      setLoading(true);
      try {
        const response = await getOrderById(orderId);
        setOrder(response);
        console.log(response);
      } catch (error) {
        console.error("Error fetching order data:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  
  useEffect(() => {
    if (location.state?.order) {
      setOrder({ ...location.state.order });
      setOrderId(location.state.order.id);
    }
  }, [location.state]);

  const fetchStatusOptions = async () => {
    try {
      const response = await getAllOrderStatuses();
      setStatusOptions(response);
    } catch (error) {
      console.error("Error fetching status options:", error);
    }
  };

  useEffect(() => {
    fetchStatusOptions();
  }, []);

  const openEditModal = () => {
    setEditFormData({
      reason: "",
      orderStatusId: order.orderStatusId || "",
    });
    setIsEditModalOpen(true);
  };

  const closeModals = () => {
    setIsEditModalOpen(false);
    setEditFormData({ reason: "", orderStatusId: 0 });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleEditSave = async () => {
    setLoading(true);
    closeModals();
    const params = {
      orderStatusId: parseInt(editFormData.orderStatusId),
      userId: userId,
      reason: editFormData.reason,
    };
    try {
      console.log("Request parameters:", params);
      await updateOrderStatusIdPatch(orderId, params);
      console.log("Order updated successfully.");
      await fetchOrder();
    } catch (error) {
      console.error("Error updating order status:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => closeModals();

  const handleBack = () => {
    window.history.back();
  };
  
  const generatePDF = () => {
    const doc = new jsPDF();
    let yPosition = 10;

    const addText = (text, x, y, bold = false) => {
      if (text && typeof text === "string") {
        if (bold) {
          doc.setFont("times", "bold");
        } else {
          doc.setFont("times", "normal");
        }
        doc.text(text, x, y);
      }
    };

    const orderDetails = [
      { label: "Order Date", value: order.orderDate },
      { label: "OrderID", value: order.id },
      {
        label: "Total Price",
        value: ` ${order?.totalAmount ? order.totalAmount.toFixed(2) : "0.00"}`,
      },
      { label: "Order Status ", value: order.orderStatusName },
    ];

    orderDetails.forEach((detail) => {
      addText(`${detail.label}:`, 10, yPosition, true);
      addText(`${detail.value}`, 100, yPosition);
      yPosition += 10;
    });

    const vendorDetails = [
      { label: "Sold By", value: order.vendorName },
      { label: "Shop", value: order.shopName },
      { label: "Address", value: order.address },
    ];

    vendorDetails.forEach((detail) => {
      addText(`${detail.label}:`, 10, yPosition, true);
      addText(`${detail.value}`, 100, yPosition);
      yPosition += 10;
    });

    // Add Billing Address
    addText("Billing Address:", 10, yPosition, true); 
    yPosition += 10;
    addText(order.shippingAddress?.fullName, 10, yPosition);
    yPosition += 10;
    addText(order.shippingAddress?.addressLine1, 10, yPosition);
    yPosition += 10;
    addText(
      `${order.shippingAddress?.city}, ${order.shippingAddress?.state} ${order.shippingAddress?.postalCode}`,
      10,
      yPosition
    );
    yPosition += 10;
    addText(order.shippingAddress?.country, 10, yPosition);
    yPosition += 20;

    // Add Shipping Address
    addText("Shipping Address:", 10, yPosition, true); 
    yPosition += 10;
    addText(order.shippingAddress?.fullName, 10, yPosition);
    yPosition += 10;
    addText(order.shippingAddress?.addressLine1, 10, yPosition);
    yPosition += 10;
    addText(
      `${order.shippingAddress?.city}, ${order.shippingAddress?.state} ${order.shippingAddress?.postalCode}`,
      10,
      yPosition
    );
    yPosition += 10;
    addText(order.shippingAddress?.country, 10, yPosition);

    doc.save("OrderDetails.pdf");
  };
  
  const fetchProduct = async () => {
    if (order.productId) {
      setLoading(true);
      try {
        const response = await getProductById(order.productId);
        setProduct(response);
        console.log(response,"dsfdsfsd");
      } catch (error) {
        console.error("Error fetching order data:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [order.productId]);
  
  return (
    <div className="view-order">
      {loading && <Loading />}
      {!loading && (
        <div className="view-order-container box-shadow">
          <div className="view-order-head p-15">
            <h2>OrderID : {order.uniqueId}</h2>
            <div className="btns">
            <span
                style={{ gap: "5px", cursor: "pointer" }}
                onClick={handleBack}
              >
                <MdArrowBack /> Back
              </span>

              <span
                style={{ gap: "5px", cursor: "pointer" }}
                onClick={generatePDF}
              >
                <BsFillPrinterFill /> Print
              </span>
             
              {roleId === 2 && ![7, 8, 9].includes(order.orderStatusId) && (
                <span
                  style={{ gap: "5px", cursor: "pointer" }}
                  onClick={openEditModal}
                >
                  Update Status
                </span>
              )}
            </div>
          </div>
     
          <div className="order-details">
            <div className="order-details-container">
              
              <div className="orderdetails-content">
                <div className="order-details-content-left">
                  <div className="order-details-head">
                    <h2>Order Item</h2>
                  </div>
                  <div className="content-left-container">
                    <div className="left-content1">
                      <img src={order.imageUrl} alt="img" />
                      <div className="content-left-content">
                        <p>{order.productName}</p> 
                        <p>{order.shopName}</p>
                        <h3>{order.categoryName} |</h3> 
                        <h3>| {order.subCategoryName}</h3> 
                      </div>
                    </div>
                    <div className="left-content2">
                      <div className="left-content2-input">
                        {order.quantity} X ₹{order.unitPrice}
                      </div>
                      <div className="left-content2-total">
                      ₹ {order.quantity * order.unitPrice}
                      </div>
                    </div>
                  </div>
                </div>

                 <div className="order-right-common">
                  <div className="order-details-content-right">
                    <h2>Customers</h2>
                    <div className="order-details-content-address">
                      <p><FaRegUser /> {order.shippingAddress?.fullName}</p>
                    </div>
                  </div>

                  <div className="order-details-content-rights">
                     <h2>Contact Information</h2>
                     <div className="order-details-content-address">
                      <p><IoCallOutline /> {order.userEmail}</p>
                      <p><IoMailOutline /> {order.shippingAddress?.phoneNumber}</p>
                    </div>
                  </div>
                </div>              
              </div>

              <div className="orderdetails-summary">
                <div className="orderdetails-summary-left">
                  <div className="summary-head">
                    <h2>Order Summary</h2>
                      <p
                        className={
                          {
                            Pending: "status-pending",
                            Confirmed: "status-confirmed",
                            Packaging: "status-packaging",
                            Shipped: "status-shipped",
                            "Out for Delivery": "status-outfordelivery",
                            Delivered: "status-delivered",
                            Cancelled: "status-cancelled",
                            Returned: "status-returned",
                            Refunded: "status-refunded",
                          }[order.orderStatusName] || ""
                        }
                      >
                      {{
                        Pending: "Pending",
                        Confirmed: "Confirmed",
                        Packaging: "Packaging",
                        Shipped: "Shipped",
                        "Out for Delivery": "Out for Delivery",
                        Delivered: "Delivered",
                        Cancelled: "Cancelled",
                        Returned: "Returned",
                        Refunded: "Refunded",
                      }[order.orderStatusName] || ""}
                    </p>
                  </div> 
                    <div className="orderdetails-summary-left-content">
                        <div className="summary-left">
                            <p>Subtotal</p>
                            <p>₹ {order.quantity * order.unitPrice}</p>
                        </div>
                        <div className="summary-left">
                            <p>Tax</p>
                            <p>{order.tax}</p>
                        </div>
                        <div className="summary-left">
                            <p>Shipping</p>
                            <p>{order.shippingCharge}</p>
                        </div>
                        <div className="summary-left">
                            <b>Total</b>
                            <p>{order.totalAmount}</p>
                        </div>
                    </div>
                  </div>

                  <div className="orderdetails-summary-right">
                    <h2>Billing Address</h2> 
                    <div className="orderdetails-content-address">
                    <p><FaRegUser />  {order.shippingAddress?.fullName}</p>

                    <p><IoLocationOutline  /> {order.shippingAddress?.addressLine1}</p>
                    <p> {order.shippingAddress?.addressLine2}</p>
                    <p> {order.shippingAddress?.countryName}</p>
                    <p> {order.shippingAddress?.postalCode}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {isEditModalOpen && (
            <div className="screen2">
              <div className="screen-container2">
                <div className="add-form-head">
                  <h3>Update Status</h3>
                  <div className="close-icon">
                    <CgCloseR
                      onClick={closeModals}
                      style={{ cursor: "pointer" }}
                    />
                  </div>
                </div>
                <div className="details-view">
                  <div className="content1-form">
                    <div className="content1-form-inputs">
                      <div className="form2">
                        <label htmlFor="activeStatus">Order Status:</label>
                        <select
                          id="activeStatus"
                          name="orderStatusId"
                          value={editFormData.orderStatusId}
                          onChange={handleInputChange}
                          className="content-input"
                        >
                          <option value="" disabled>
                            Select Status
                          </option>
                          {statusOptions
                            .filter(
                              (status) => status.id >= 1 && status.id <= 6
                            )
                            .map((status) => (
                              <option key={status.id} value={status.id}>
                                {status.name}
                              </option>
                            ))}
                        </select>
                      </div>
                    </div>
                    <div className="btn-container1">
                      <div className="content-btn">
                        <button className="cancel-btn" onClick={handleCancel}>
                          Cancel
                        </button>
                        <button className="update-btn" onClick={handleEditSave}>
                          Submit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ViewOrder;
