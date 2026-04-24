import React, { useState, useEffect } from 'react';
import { FaPlus } from "react-icons/fa6";
import Loading from '../../components/Loading/Loading';
import Pagination from '../../utils/Pagenation/Pagenation';
import { FaSearch } from "react-icons/fa";
import './Schedule.scss';
import { useSelector } from 'react-redux';
import { getDaySchedulesByDays, scheduleSlot, updateSchedule } from '../../services/api';
import { CgCloseR } from "react-icons/cg";
import { LuFileEdit } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";

function Schedule() {
    const [schedule, setschedule] = useState([]);
    const [selectedschedule, setselectedschedule] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const veterinarianId = useSelector(state => state.auth.user.veterinarianId);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 8;
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [formErrors, setFormErrors] = useState({});


    const [addFormData, setAddFormData] = useState({
        id: 0,
        startTime: "",
        endTime: "",
        slotDurationMinutes: 0,
        daysOfWeek: "",
    });


    const [editFormData, setEditFormData] = useState({
        id: 0,
        startTime: "",
        endTime: "",
        slotDurationMinutes: 0,
        daysOfWeek: "",
    });




    console.log(veterinarianId);
    const daysOfWeek = [
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
    ];

    const getToday = () => {
        const date = new Date();
        const todayIndex = date.getDay();
        return daysOfWeek[todayIndex === 0 ? 6 : todayIndex - 1];
    };

    const [selectedDays, setSelectedDays] = useState([getToday()]);





    const fetchSchedule = async () => {
        setLoading(true);
        try {
            const response = await getDaySchedulesByDays(veterinarianId, selectedDays);
            setschedule(response || []);
            console.log('Schedule fetched:', response);
        } catch (error) {
            console.error('Error fetching schedule:', error);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        if (selectedDays.length === 0) {
            console.warn('No days selected. Skipping fetch.');
            return;
        }

        fetchSchedule();
    }, [selectedDays, veterinarianId]);


    const openEditModal = (schedule) => {
        setselectedschedule(schedule);
        setEditFormData({
            id: schedule.id,
            startTime: schedule.startTime,
            endTime: schedule.endTime,
            slotDurationMinutes: schedule.slotDurationMinutes,
            daysOfWeek: schedule.daysOfWeek
        });
        setIsEditModalOpen(true);
    };

    const openAddModal = () => setIsAddModalOpen(true);


    const handleViewClick = (schedule) => {
        setselectedschedule(schedule);
        setIsViewModalOpen(true);
    };


    const handleDeleteschedule = async () => {
        try {
            setLoading(true);
            setIsViewModalOpen(false);
            const response = await handleDeleteschedule(schedule.veterinarianId, schedule.id);
            console.log('Schedule deleted successfully:', response);
            alert('Schedule deleted successfully!');
            setIsViewModalOpen(false);
        } catch (error) {
            console.error('Error deleting schedule:', error);
            alert('Failed to delete schedule. Please try again.');
        } finally {
            setLoading(false);
        }
    };



    const handleChange = (e) => {
        const { name, value } = e.target;
        setAddFormData({
            ...addFormData,
            [name]: value,
        });
    };


    const validateAddForm = () => {
        const errors = {};

        if (!addFormData.startTime) {
            errors.startTime = "Start Time is required.";
        }

        if (!addFormData.endTime) {
            errors.endTime = "End Time is required.";
        }

        if (!addFormData.slotDurationMinutes) {
            errors.slotDurationMinutes = "Slot Duration Minutes is required.";
        }

        if (!addFormData.daysOfWeek) {
            errors.daysOfWeek = "Day Of Week is required.";
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };


    const handleSubmit = async () => {
        if (!validateAddForm(addFormData)) return;

        const requestData = {
            startTime: addFormData.startTime,
            endTime: addFormData.endTime,
            slotDurationMinutes: addFormData.slotDurationMinutes,
            daysOfWeek: addFormData.daysOfWeek,
        };

        try {
            console.log('Submitting payload:', requestData);

            setLoading(true);
            handleCloseModal();

            const response = await scheduleSlot(veterinarianId, requestData);

            console.log('Entry added successfully:', response);
            setFormErrors({});
            setAddFormData({ startTime: "", endTime: "", slotDurationMinutes: 0, daysOfWeek: "" });
            fetchSchedule();

            alert('Schedule added successfully!');
        } catch (error) {
            console.error('Error:', error.response || error.message);

            if (error.response) {
                const errorMessage = error.response.data?.message || 'Error occurred while submitting';
                console.error('API Error:', errorMessage);
                setFormErrors({ apiError: errorMessage });
                alert(errorMessage);
            } else {
                setFormErrors({ apiError: 'An unexpected error occurred' });
                alert('An unexpected error occurred');
            }
        } finally {
            setLoading(false);
        }
    };



    const handleEditSubmit = async () => {
        try {
            setLoading(true);
            setIsEditModalOpen(false);
            if (!editFormData.startTime || !editFormData.endTime || !editFormData.slotDurationMinutes || !editFormData.daysOfWeek) {
                alert('All fields marked with * are mandatory.');
                return;
            }

            const response = await updateSchedule(veterinarianId, editFormData.id, editFormData);
            console.log('Schedule updated successfully:', response);
            alert('Schedule updated successfully!');
            setIsEditModalOpen(false);
            fetchSchedule();
        } catch (error) {
            console.error('Error updating schedule:', error);
            alert('Failed to update schedule. Please try again.');
        } finally {
            setLoading(false);
        }
    };



    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setEditFormData({
            ...editFormData,
            [name]: value,
        });
    };




    const pageCount = Math.ceil(schedule.length / itemsPerPage);

    const filteredschedule = schedule.filter((schedule) =>
    (schedule.productName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (schedule.subscheduleName || "").toLowerCase().includes(searchQuery.toLowerCase()))
    );


    const paginatedschedule = filteredschedule.slice(
        currentPage * itemsPerPage,
        currentPage * itemsPerPage + itemsPerPage
    );


    const handleCloseModal = () => {
        setIsViewModalOpen(false);
        setIsAddModalOpen(false);
        setselectedschedule(null);
        setIsEditModalOpen(false);
    };


    const handleCancel = () => {
        setFormErrors({});
        setAddFormData({});
        setEditFormData({});
        handleCloseModal();
    };

    return (
        <div className='schedule-management-page'>
            <div className="schedule-management-container box-shadow">
                <div className='schedule-management-head p-15'>
                    <h2>Schedule</h2>
                    <div className="btns">
                        <span style={{ cursor: 'pointer' }} onClick={openAddModal}>
                            <FaPlus /> Add Schedule
                        </span>
                    </div>
                </div>
                <div className="schedule-management-content">
                    {loading && <Loading />}
                    {!loading && (
                        <div
                            className="schedule-management-content1"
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
                                        placeholder="Search schedule..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                                <div className="dropdown-filters w-100">
                                    <div className="dropdown-filter flex-wrap">

                                        <select
                                            id="day-select"
                                            value={selectedDays[0] || ''}
                                            onChange={(e) => setSelectedDays([e.target.value])}
                                        >
                                            <option value="" disabled>
                                                Select Day
                                            </option>
                                            {daysOfWeek.map((day) => (
                                                <option key={day} value={day}>
                                                    {day}
                                                </option>
                                            ))}
                                        </select>

                                    </div>
                                </div>
                            </div>

                            <table className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Days Of Week</th>
                                        <th>Slot Duration Minutes</th>
                                        <th>Start Time</th>
                                        <th>End Time</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {paginatedschedule.length > 0 ? (
                                        paginatedschedule.map((schedule, index) => (
                                            <tr key={index}>
                                                <td className="text-left">{schedule.daysOfWeek}</td>
                                                <td className="text-center">{schedule.slotDurationMinutes}</td>
                                                <td className="text-center">{schedule.startTime}</td>
                                                <td className="text-center">{schedule.endTime}</td>
                                                <>
                                                    <td className="icons text-center">
                                                        <LuFileEdit title="Edit" onClick={() => openEditModal(schedule)} />
                                                        <RiDeleteBin6Line title="Delete" onClick={() => handleViewClick(schedule)} />
                                                    </td>
                                                </>


                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-center">No schedule available</td>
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
                            <button className="delete btn" onClick={handleDeleteschedule}>Yes, Delete</button>
                            <button className="canceled-btn" onClick={handleCloseModal}>No, Cancel</button>
                        </div>
                    </div>
                )}


                {isAddModalOpen && (
                    <div className="screen1">
                        <div className="screen-container1">
                            
                            <div className="add-form-head">
                                <h3>Add New Schedule</h3>
                                <div className="close-icon">
                                    <CgCloseR onClick={handleCloseModal} style={{ cursor: "pointer" }} />
                                </div>
                            </div>
                            <div className="details-view">
                                <div className="content1-form">
                                    <div className="content1-form-inputs">
                                        <div className="form2">
                                            <label>
                                                Start Time:<span className="error">*</span>
                                            </label>
                                            <input
                                                type="time"
                                                className="content-input"
                                                name="startTime"
                                                value={addFormData.startTime}
                                                onChange={handleChange}
                                            />
                                            {formErrors.startTime && <p className="error">{formErrors.startTime}</p>}
                                        </div>

                                        <div className="form2">
                                            <label>
                                                End Time:<span className="error">*</span>
                                            </label>
                                            <input
                                                type="time"
                                                className="content-input"
                                                name="endTime"
                                                value={addFormData.endTime}
                                                onChange={handleChange}
                                            />
                                            {formErrors.endTime && <p className="error">{formErrors.endTime}</p>}
                                        </div>
                                    </div>

                                    <div className="content1-form-inputs">
                                        <div className="form2">
                                            <label>
                                                Slot Duration (Minutes):<span className="error">*</span>
                                            </label>
                                            <select
                                                name="slotDurationMinutes"
                                                className="content-input"
                                                value={addFormData.slotDurationMinutes}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Minutes</option>
                                                {[5, 10, 15, 20, 30, 45, 60, 75, 90].map((minute) => (
                                                    <option key={minute} value={minute}>
                                                        {minute}
                                                    </option>
                                                ))}
                                            </select>
                                            {formErrors.slotDurationMinutes && <p className="error">{formErrors.slotDurationMinutes}</p>}
                                        </div>

                                        <div className="form2">
                                            <label>
                                                Days of the Week:<span className="error">*</span>
                                            </label>
                                            <select
                                                name="daysOfWeek"
                                                className="content-input"
                                                value={addFormData.daysOfWeek}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Date</option>
                                                <option value="MONDAY">MONDAY</option>
                                                <option value="TUESDAY">TUESDAY</option>
                                                <option value="WEDNESDAY">WEDNESDAY</option>
                                                <option value="THURSDAY">THURSDAY</option>
                                                <option value="FRIDAY">FRIDAY</option>
                                                <option value="SATURDAY">SATURDAY</option>
                                                <option value="SUNDAY">SUNDAY</option>
                                            </select>
                                            {formErrors.daysOfWeek && <p className="error">{formErrors.daysOfWeek}</p>}
                                        </div>

                                    </div>

                                    <div className="btn-container">
                                        <div className="alert-msg">
                                            <p className="error">*</p> is mandatory.
                                        </div>
                                        <div className="content-btn">
                                            <button className="cancel-btn" onClick={handleCancel}>
                                                Cancel
                                            </button>
                                            <button className="update-btn" onClick={handleSubmit}>
                                                Submit
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}



                {isEditModalOpen && (
                    <div className="screen1">
                        <div className="screen-container1">
                            <div className="add-form-head">
                                <h3>Edit Schedule</h3>
                                <div className="close-icon">
                                    <CgCloseR onClick={handleCloseModal} style={{ cursor: "pointer" }} />
                                </div>
                            </div>
                            <div className="details-view">
                                <div className="content1-form">
                                    <div className="content1-form-inputs">
                                        <div className="form2">
                                            <label>
                                                Start Time:<span className="error">*</span>
                                            </label>
                                            <input
                                                type="time"
                                                name="startTime"
                                                value={editFormData.startTime}
                                                onChange={handleInputChange}
                                                className="content-input"
                                            />
                                        </div>

                                        <div className="form2">
                                            <label>
                                                End Time:<span className="error">*</span>
                                            </label>
                                            <input
                                                type="time"
                                                name="endTime"
                                                placeholder="Hour"
                                                value={editFormData.endTime}
                                                onChange={handleInputChange}
                                                className="content-input"
                                            />
                                        </div>
                                    </div>


                                    <div className="content1-form-inputs">
                                        <div className="form2">
                                            <label>
                                                Slot Duration (Minutes):<span className="error">*</span>
                                            </label>
                                            <select
                                                name="slotDurationMinutes"
                                                className="content-input"
                                                value={editFormData.slotDurationMinutes}
                                                onChange={handleInputChange}
                                            >
                                                <option value="">Select Minutes</option>
                                                {[5, 10, 15, 20, 30, 45, 60, 75, 90].map((minute) => (
                                                    <option key={minute} value={minute}>
                                                        {minute}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="form2">
                                            <label>
                                                Days of the Week:<span className="error">*</span>
                                            </label>

                                            <select
                                                name="daysOfWeek"
                                                value={editFormData.daysOfWeek || ""}
                                                onChange={handleInputChange}
                                                className="content-input"
                                            >
                                                <option value="">Select Date</option>
                                                <option value="MONDAY">Monday</option>
                                                <option value="TUESDAY">Tuesday</option>
                                                <option value="WEDNESDAY">Wednesday</option>
                                                <option value="THURSDAY">Thursday</option>
                                                <option value="FRIDAY">Friday</option>
                                                <option value="SATURDAY">Saturday</option>
                                                <option value="SUNDAY">Sunday</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Buttons */}
                                    <div className="btn-container">
                                        <div className="alert-msg">
                                            <p className="error">*</p> is mandatory.
                                        </div>
                                        <div className="content-btn">
                                            <button className="cancel-btn" onClick={handleCancel}>
                                                Cancel
                                            </button>
                                            <button className="update-btn" onClick={handleEditSubmit}>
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
        </div>
    );
}

export default Schedule;
