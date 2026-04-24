import React, { useState, useEffect } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import useAxiosInstance from "../../services/useAxiosInstance";
import Loading from "../../components/Loading/Loading";
import Pagination from "../../utils/Pagenation/Pagenation";
import { FaSearch } from "react-icons/fa";
import "./OrderManagement.scss";
import {
  getAllOrders,
  getAllUserAndVendorOrders,
  getAllOrderStatuses,
  getAllUsers,
} from "../../services/api";
import { useSelector } from "react-redux";
import { useHistory } from "react-router-dom";

function OrderManagement() {
  const axiosInstance = useAxiosInstance();
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [orderStatus, setOrderStatus] = useState([]);
  const [selectedOrder, setselectedOrder] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const userId = useSelector((state) => state.auth.user.userId);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 8;
  const history = useHistory();
  const roleId = useSelector((state) => state.auth.user.roleId);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedActiveStatusId, setSelectedActiveStatusId] = useState(0);
  const [selectedStartDate, setSelectedStartDate] = useState("");
  const [selectedUserId, setSelectedUserId] = useState(0);
  const [selectedEndDate, setSelectetEndDate] = useState("");

  const [filterData, setFilterData] = useState({
    selectedFromDates: "",
    selectedToDates: "",
    selectedUserIds: 0,
    selectedActiveStatusIds: 0,
  });

  const handleEditClick = (order) => {
    if (order && order.id) {
      history.push({
        pathname: "/view-order",
        state: { order },
      });
    }
  };

  const today = new Date().toISOString().split("T")[0];


  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getAllUsers();
        setUsers(response || []);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, []);

  const fetchOrderStatus = async () => {
    setLoading(true);
    try {
      const response = await getAllOrderStatuses();
      setOrderStatus(response);
    } catch (error) {
      console.error("Error fetching order statuses:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderStatus();
  }, []);

  const handleViewClick = (order) => {
    setselectedOrder(order);
    setIsViewModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsViewModalOpen(false);
    setselectedOrder(null);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };
  const handleUserChange = (event) =>
    setFilterData((prevData) => ({
      ...prevData,
      selectedUserIds: event.target.value,
    }));

  const handleFromDateChange = (e) => {
    const selectedDate = e.target.value;
    setFilterData((prev) => ({
      ...prev,
      selectedFromDates: selectedDate,
      selectedToDates: selectedDate > prev.selectedToDates ? "" : prev.selectedToDates, 
    }));
  };

  const handleToDateChange = (e) => {
    const selectedDate = e.target.value;
    setFilterData((prev) => ({
      ...prev,
      selectedToDates: selectedDate,
    }));
  };


  const handleActiveStatusChange = (event) => {
    setFilterData((prevData) => ({
      ...prevData,
      selectedActiveStatusIds: event.target.value,
    }));
  };

  const handleSearch = () => {
    setSelectedActiveStatusId(filterData.selectedActiveStatusIds);
    setSelectedStartDate(filterData.selectedFromDates);
    setSelectetEndDate(filterData.selectedToDates);
    setSelectedUserId(filterData.selectedUserIds);
    setCurrentPage(0);
  };

  const clearFilters = () => {
    setSelectedStartDate("");
    setSelectetEndDate("");
    setSelectedActiveStatusId(0);
    setSearchTerm("");
    setSelectedUserId(0);
    setCurrentPage(0);

    setFilterData({
      selectedActiveStatusIds: 0,
      selectedFromDates: "",
      selectedToDates: "",
      selectedUserIds: 0,
    });
  };

  const fetchOrders = async () => {
    setLoading(true);
    console.log(
      selectedActiveStatusId,
      selectedStartDate,
      selectedEndDate,
      selectedUserId
    );
    try {
      const params = {
        userId: parseInt(roleId === 1 ? (selectedUserId || 0) : userId),
        isUser: false,
        OrderStatus: parseInt(selectedActiveStatusId),
        startDate: selectedStartDate,
        endDate: selectedEndDate,
      };
      const response = await getAllUserAndVendorOrders(params);


      setOrders(response || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [
    selectedActiveStatusId,
    selectedStartDate,
    selectedEndDate,
    selectedUserId,
  ]);
  const handleDeleteorder = async () => {
    try {
      setLoading(true);
      handleCloseModal();
      await axiosInstance.delete(`${selectedOrder.id}`);
      console.log("Delete Successfully");
      setOrders(orders.filter((order) => order.id !== selectedOrder.id));
      handleCloseModal();
    } catch (err) {
      console.error("Failed to delete order:", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = orders.filter(
    (order) =>
      order.productName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (order.subCategoryName || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  const paginatedOrders = filteredOrders.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );
  const pageCount = Math.ceil(filteredOrders.length / itemsPerPage);

  return (
    <div className="order-management-page">
      <div className="order-management-container box-shadow">
        <div className="order-management-head p-15">
          <h2>Order Management</h2>
        </div>
        <div className="order-management-content">
          {loading && <Loading />}
          {!loading && (
            <div
              className="order-management-content1"
              style={{ overflowX: "auto" }}
            >
              <div className="table-filters flex-column">
                <div className="search-filter w-start">
                  <label htmlFor="searchName">
                    <FaSearch />
                  </label>
                  <input
                    type="text"
                    id="searchName"
                    placeholder="Search orders..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                  />
                </div>
                <div className="dropdown-filters w-100">
                  <div className="dropdown-filter flex-wrap">
                    {roleId === 1 && (
                      <select
                        onChange={handleUserChange}
                        value={filterData.selectedUserIds}
                      >
                        <option value="">Select Vendor</option>
                        {users.map((user) => (
                          <option key={user.id} value={user.id}>
                            {user.firstName}
                          </option>
                        ))}
                      </select>
                    )}

                    <select
                      onChange={handleActiveStatusChange}
                      value={filterData.selectedActiveStatusIds}
                    >
                      <option value="">All Statuses</option>
                      {orderStatus.map((status) => (
                        <option key={status.id} value={status.id}>
                          {status.name}
                        </option>
                      ))}
                    </select>

                    <input
                      type="date"
                      className="date-input"
                      value={filterData.selectedFromDates}
                      onChange={handleFromDateChange}
                      dateFormat="dd-MM-yyyy"
                      placeholderText="dd-mm-yyyy"
                    />

                    <input
                      type="date"
                      className="date-input"
                      value={filterData.selectedToDates}
                      onChange={handleToDateChange}
                      dateFormat="dd-MM-yyyy"
                      placeholderText="dd-mm-yyyy"
                      min={filterData.selectedFromDates || today}
                      disabled={!filterData.selectedFromDates}
                    />

                  </div>

                  <button onClick={handleSearch} className="s-btn">
                    Search
                  </button>
                  <button
                    className="btn"
                    title="Clear Filter"
                    onClick={clearFilters}
                  >
                    Clear
                  </button>
                </div>
              </div>

              <table className="custom-table">
                <thead>
                  <tr>
                    {roleId === 1 && <th>Vendor Name</th>}
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>SubCategory</th>
                    <th>Order Date</th>
                    <th>Product Price</th>
                    <th>Contact Number</th>
                    <th>Active Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedOrders.length > 0 ? (
                    paginatedOrders.map((order, index) => (
                      <tr key={index}>
                        {roleId === 1 && (
                          <td className="text-left">{order.vendorName}</td>
                        )}
                        <td className="text-left">{order.productName}</td>
                        <td className="text-left">{order.categoryName}</td>
                        <td className="text-left">{order.subCategoryName}</td>
                        <td className="text-center">
                          <p>{new Date(order.orderDate).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
                        </td>
                        <td className="text-right">
                          ₹ {order.productPrice.toFixed(2)}
                        </td>
                        <td className="text-center">{order.contactNumber}</td>
                        <td className="text-center">
                          <p
                            className={
                              {
                                1: "status-pending",
                                2: "status-confirmed",
                                3: "status-packaging",
                                4: "status-shipped",
                                5: "status-outfordelivery",
                                6: "status-delivered",
                                7: "status-cancelled",
                                8: "status-returned",
                                9: "status-refunded",
                              }[order.orderStatusId] || ""
                            }
                          >
                            {{
                              1: "Pending",
                              2: "Confirmed",
                              3: "Packaging",
                              4: "Shipped",
                              5: "Out for Delivery",
                              6: "Delivered",
                              7: "Cancelled",
                              8: "Returned",
                              9: "Refunded",
                            }[order.orderStatusId] || ""}
                          </p>
                        </td>
                        <td className="icons text-center">
                          <MdOutlineRemoveRedEye
                            title="view"
                            onClick={() => handleEditClick(order)}
                          />
                          {roleId === 2 && (
                            <RiDeleteBin6Line
                              title="Delete"
                              onClick={() => handleViewClick(order)}
                            />
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      {roleId === 2 && (
                        <td colSpan="8" className="text-center">
                          No orders available
                        </td>
                      )}
                      {roleId === 1 && (
                        <td colSpan="9" className="text-center">
                          No orders available
                        </td>
                      )}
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
              <p className="dlt-content">Are you sure you want to delete?</p>
              <button className="delete btn" onClick={handleDeleteorder}>
                Yes, Delete
              </button>
              <button className="canceled-btn" onClick={handleCloseModal}>
                No, Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderManagement;
