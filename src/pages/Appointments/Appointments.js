import React, { useState, useEffect } from 'react';
import { RiDeleteBin6Line } from "react-icons/ri";
import Loading from '../../components/Loading/Loading';
import Pagination from '../../utils/Pagenation/Pagenation';
import { FaSearch } from "react-icons/fa";
import './Appointments.scss';
import { deleteAppointment, getAppointmentById, getAppointmentsById, updateAppointmentStatuses } from '../../services/api';
import { CiSquareInfo } from 'react-icons/ci';
import { useSelector } from 'react-redux';
import { IoEye } from "react-icons/io5";
import { CgCloseR } from "react-icons/cg";

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [selectedAppointments, setselectedAppointments] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 8;
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [appointmentId, setAppointmentId] = useState(null);
  const veterinarianId = useSelector(state => state.auth.user.veterinarianId);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedAppointment, setSelectedAppointment] = useState({ id: null, status: null });

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState(null);
  const [appointmentData, setAppointmentData] = useState({
    petType: '',
    appointmentReason: '',
    startTime: '',
  });

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const appointments = await getAppointmentsById(veterinarianId, true, selectedStatus);
      console.log('Fetched appointments:', appointments);
      setAppointments(appointments);
    } catch (error) {
      console.error('Failed to fetch appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);


  const openAddModal = async (appointmentId) => {
    setIsAddModalOpen(true);
    setSelectedAppointmentId(appointmentId);
    try {
      setLoading(true);
      const response = await getAppointmentById(appointmentId);
      setAppointmentData(response);
    } catch (error) {
      console.error('Error fetching appointment data:', error);
    } finally {
      setLoading(false);
    }
  };


  const handleViewClick = (appointment) => {
    setselectedAppointments(appointment);
    setIsViewModalOpen(true);
  };

  const openApprovalModal = (appointmentId, status) => {
    setSelectedAppointment({ id: appointmentId, status });
    setShowApprovalModal(true);
  };

  const handleCloseModal = () => {
    setIsViewModalOpen(false);
    setselectedAppointments(null);
    setShowApprovalModal(false);
    setAppointmentId(null);
    setIsAddModalOpen(false);
    setAppointmentData({
      petType: '',
      appointmentReason: '',
      startTime: ''
    });
  };

  const handleDeleteappointment = async () => {
    try {
      setLoading(true);
      handleCloseModal();
      await deleteAppointment(`${selectedAppointments.id}`);
      console.log("Delete Successfully");
      setAppointments(appointments.filter(appointment => appointment.id !== selectedAppointments.id));
      handleCloseModal();
    } catch (err) {
      console.error("Failed to delete appointment:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (appointmentId, newStatus) => {
    try {
      setLoading(true);
      handleCloseModal();

      const response = await updateAppointmentStatuses(appointmentId, newStatus);

      console.log('Appointment status updated successfully:', response);
      alert('Appointment status updated successfully!');
      fetchAppointments();
    } catch (error) {
      console.error('Failed to update appointment status:', error);
      alert('Failed to update appointment status. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    fetchAppointments();
    setCurrentPage(0);
    setSelectedStatus("");
  };


  const pageCount = Math.ceil(appointments.length / itemsPerPage);

  const filteredappointments = appointments.filter((appointment) =>
    appointment.petType?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (appointment.appointmentReason || "").toLowerCase().includes(searchQuery.toLowerCase())
  );
  console.log('Filtered appointments:', filteredappointments);

  const paginatedappointments = filteredappointments.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );
  console.log('Paginated appointments:', paginatedappointments);


  return (
    <div className='appointment-management-page'>
      <div className="appointment-management-container box-shadow">
        <div className='appointment-management-head p-15'>
          <h2>Appointments</h2>
        </div>
        <div className="appointment-management-content">
          {loading && <Loading />}
          {!loading && (
            <div
              className="appointment-management-content1"
              style={{ overflowX: "auto" }}
            >
              <div className="table-filters">
                <div className="search-filter">
                  <label htmlFor="searchName">
                    <FaSearch />
                  </label>
                  <input
                    type="text"
                    id="searchName"
                    placeholder="Search Appointments..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="dropdown-filters w-100">
                  <div className="dropdown-filter flex-wrap">

                    <select
                      id="status-select"
                      value={selectedStatus || ''}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                    >
                      <option value="" >
                        Select Status
                      </option>
                      {['PENDING', 'SCHEDULED', 'COMPLETED'].map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  {(selectedStatus) && (
                    <button
                      onClick={() => {
                        fetchAppointments();
                        setCurrentPage(0);
                      }}
                      className="s-btn"
                    >
                      Search
                    </button>
                  )}

                  <button className="btn" title="Clear Filter" onClick={clearFilters}>
                    Clear
                  </button>
                </div>
              </div>

              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Pet Type</th>
                    <th>Appointment Reason</th>
                    <th>Requested Date</th>
                    <th>Start Time</th>
                    <th>Active Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedappointments.length > 0 ? (
                    paginatedappointments.map((appointment, index) => {
                      return (
                        <tr key={index}>
                          <td className="text-left">{appointment.petType}</td>
                          <td className="text-center">
                            {appointment.appointmentReason?.length > 15
                              ? `${appointment.appointmentReason.slice(0, 15)}...`
                              : appointment.appointmentReason}
                          </td>
                          <td className="text-center">{appointment.appointmentRequestedDate}</td>
                          <td className="text-center">{appointment.startTime}</td>
                          <td className="text-center">
                            <p className={appointment.status}>{appointment.status}</p>
                          </td>
                          <td className="icons text-center">
                            <IoEye title="View" onClick={() => openAddModal(appointment.id)} />
                            <CiSquareInfo
                              title="Approve"
                              onClick={() => openApprovalModal(appointment.id, appointment.status)}
                            />

                            <RiDeleteBin6Line title="Delete" onClick={() => handleViewClick(appointment)} />
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center">No Appointments available</td>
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
              <p className='dlt-content'>Are you sure you want to delete?</p>
              <button className="delete btn" onClick={handleDeleteappointment}>Yes, Delete</button>
              <button className="canceled-btn" onClick={handleCloseModal}>No, Cancel</button>
            </div>
          </div>
        )}


        {isAddModalOpen && (
          <div className="screen1">
            <div className="screen-container1">
              <div className="add-form-head">
                <h3>Appointment Details</h3>
                <div className="close-icon">
                  <CgCloseR onClick={handleCloseModal} style={{ cursor: 'pointer' }} />
                </div>
              </div>
              <div className="details-view">
                <div className="content1-form">
                  <div className="content1-form-inputs">
                    <div className="form2">
                      <label>Pet Type:<span className="error">*</span></label>
                      <input
                        className="content-input"
                        type="text"
                        name="petType"
                        value={appointmentData.petType}
                        readOnly
                      />
                    </div>
                    <div className="form2">
                      <label>Start Time:<span className="error">*</span></label>
                      <input
                        className="content-input"
                        type="text"
                        name="startTime"
                        value={appointmentData.startTime}
                        readOnly
                      />
                    </div>

                  </div>

                  <div className="content1-form-inputs">
                    <div className="form1">
                      <label>Appointment Reason:<span className="error">*</span></label>
                      <textarea
                        className="content-input"
                        rows={3}
                        type="text"
                        name="appointmentReason"
                        value={appointmentData.appointmentReason}
                        readOnly
                      />
                    </div>
                  </div>

                  <div className="btn-container">
                    <div className="alert-msg">
                      <p className="error">*</p> is mandatory.
                    </div>
                    <div className="content-btn">
                      <button className="cancel-btn" onClick={handleCloseModal}>Close</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}


        {showApprovalModal && (
          <div className="screen">
            <div className="screen-container delete-popup">
              <h3>Appointment Approval</h3>
              <p>Are you sure you want to update the status of this Appointment?</p>
              <div className="btn-display-request">
                {selectedAppointment.status === 'PENDING' && (
                  <button
                    className="delete btn approve-btn"
                    onClick={() => handleUpdateStatus(selectedAppointment.id, 'SCHEDULED')}
                  >
                    Confirm
                  </button>
                )}
                <button className="canceled-btn" onClick={() => setShowApprovalModal(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Appointments;
