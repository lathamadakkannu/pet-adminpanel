import React, { useState, useEffect } from 'react';
import './UserProfile.scss';
import { useSelector } from 'react-redux';
import Loading from '../../components/Loading/Loading';
import { getUserById, updateUser } from '../../services/api';
import ProfileImage from '../Vendor/ProfileImage';

function UserProfile() {
    const userId = useSelector(state => state.auth.user.userId);
    const roleId = useSelector(state => state.auth.user.roleId);

    const [userData, setUserData] = useState({
        id: null,
        firstName: "",
        lastName: "",
        emailId: "",
        mobileNumber: "",
        password: "",
        confirmPassword: "",
        activeStatus: true,
        roleId: roleId,
        createdDate: new Date().toISOString(),
        modifiedDate: new Date().toISOString()
    });

    const [isEditing, setIsEditing] = useState(false);
    const [editedData, setEditedData] = useState(userData);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchUsers = async () => {
            if (userId) {
                setLoading(true);
                try {
                    const response = await getUserById(userId);
                    setUserData(response);
                    setEditedData(response);
                } catch (err) {
                    console.error(err);
                } finally {
                    setLoading(false);
                }
            }
        };

        fetchUsers();
    }, [userId]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditedData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const validateForm = () => {
        const newErrors = {};

        // Full Name
        if (!editedData.firstName.trim()) {
            newErrors.firstName = 'Full name is required.';
        }

        // Mobile Number Validation
        if (!editedData.mobileNumber.trim()) {
            newErrors.mobileNumber = 'Mobile Number is required';
        } else if (!/^\d{10}$/.test(editedData.mobileNumber.trim())) {
            newErrors.mobileNumber = 'Mobile Number must be exactly 10 digits';
        }

        // Email Validation
        if (!editedData.emailId?.trim()) {
            newErrors.emailId = "Email ID is required";
        } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(editedData.emailId.trim())) {
            newErrors.emailId = "Enter a valid email address";
        }

        setErrors(newErrors); // Set errors for all fields at once

        return Object.keys(newErrors).length === 0; // Return true if no errors
    };

    const handleSave = async () => {
        if (!validateForm()) return;

        setLoading(true);
        try {
            await updateUser(userId, editedData);
            setUserData(editedData);
            setIsEditing(false);
            console.log("Update Success");
            
        } catch (err) {
            console.error('Error saving vendor data:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setEditedData(userData);
        setIsEditing(false);
        setErrors({});
    };

    return (
        <div className='vendorpage'>
            {loading && <Loading />}
            {!loading && (
                <div className='vendorpage-container'>
                    <div className='vendorpage-contents'>
                        <div className='vendorpage-head'>
                            <h2>User Profile</h2>
                            <div className="btns">
                                {isEditing ? (
                                    <>
                                        <span style={{ cursor: 'pointer', marginRight: '10px' }} onClick={handleSave}>
                                            Save
                                        </span>
                                        <span style={{ cursor: 'pointer' }} onClick={handleCancel}>
                                            Cancel
                                        </span>
                                    </>
                                ) : (
                                    <span style={{ cursor: 'pointer' }} onClick={() => setIsEditing(true)}>
                                        Edit
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="profile-header">
                            <ProfileImage />
                        </div>
                        <div className='vendorpage-contents'>
                            <div className='vendorpage-content'>
                                <div className="vendorpage-form">
                                    <div className='vendorpage-form-inputs'>
                                        <div className="form1">
                                            <label>Full Name</label>
                                            <input
                                                className="vendorpage-content-input"
                                                name="firstName"
                                                type="text"
                                                maxLength={100}
                                                value={editedData.firstName}
                                                onChange={handleInputChange}
                                                readOnly={!isEditing}
                                            />
                                            {errors.firstName && <p className="error">{errors.firstName}</p>}
                                        </div>
                                    </div>
                                    <div className='vendorpage-form-inputs'>
                                        <div className="form1">
                                            <label>Mobile Number:</label>
                                            <input
                                                type="text"
                                                name="mobileNumber"
                                                className="vendorpage-content-input"
                                                maxLength={10}
                                                value={editedData.mobileNumber}
                                                onChange={handleInputChange}
                                                readOnly={!isEditing}
                                            />
                                            {errors.mobileNumber && <p className="error">{errors.mobileNumber}</p>}
                                        </div>
                                    </div>
                                    <div className='vendorpage-form-inputs'>
                                        <div className="form1">
                                            <label>Email Id:</label>
                                            <input
                                                type="text"
                                                className="vendorpage-content-input"
                                                name="emailId"
                                                maxLength={100}
                                                value={editedData.emailId}
                                                onChange={handleInputChange}
                                                readOnly={!isEditing}
                                            />
                                            {errors.emailId && <p className="error">{errors.emailId}</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default UserProfile;