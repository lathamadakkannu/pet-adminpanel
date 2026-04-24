import React, { useState, useEffect } from 'react';
import './VendorProfile.scss';
import { useSelector } from 'react-redux';
import Loading from '../../components/Loading/Loading';
import { getOneVendorReg, updateVendorReg } from '../../services/api';
import ProfileImage from './ProfileImage';
import ShopImages from './ShopImages';

function VendorProfile() {
    const vendorId = useSelector(state => state.auth.user.vendorId);
    const roleId = useSelector(state => state.auth.user.roleId);
    const [vendorData, setVendorData] = useState({
        userDTO: {
            id: 0,
            firstName: "",
            lastName: "",
            emailId: "",
            mobileNumber: "",
            password: "",
            confirmPassword: "",
            activeStatus: true,
            roleId: 0,
            createdDate: new Date().toISOString(),
            modifiedDate: new Date().toISOString()
        },
        vendorDTO: {
            id: 0,
            shopName: "",
            contactDetails: "",
            taxId: "",
            registrationNumber: "",
            activeStatus: true,
            userId: 0,
            postalCode: null,
            address: "",
            countryId: "",
            city: "",
            stateId: "",
            createdDate: new Date().toISOString(),
            modifiedDate: new Date().toISOString()
        }
    });
    const [isEditing, setIsEditing] = useState(false);
    const [editedData, setEditedData] = useState(vendorData);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchVendors = async () => {
            if (vendorId) {
                setLoading(true);
                try {
                    const response = await getOneVendorReg(vendorId);
                    setVendorData(response);
                    setEditedData(response);
                } catch (err) {
                    console.error(err);
                } finally {
                    setLoading(false);
                }
            }
        };

        fetchVendors();
    }, [vendorId]);

    const handleInputChange = (e, section, field) => {
        const value = e.target.value;

        // Update the edited data
        setEditedData((prevData) => ({
            ...prevData,
            [section]: {
                ...prevData[section],
                [field]: value
            }
        }));



    };


    const validateForm = () => {
        const newErrors = {};

        // Full Name
        if (!editedData.userDTO.firstName.trim()) {
            newErrors.firstName = 'Full name is required.';
        }

        // Shop Name
        if (!editedData.vendorDTO.shopName.trim()) {
            newErrors.shopName = 'Shop name is required.';
        }
        if (!editedData.vendorDTO.postalCode) {
            newErrors.postalCode = 'postalCode  is required.';
        }
        // Mobile Number Validation
        if (!editedData.userDTO.mobileNumber.trim()) {
            newErrors.mobileNumber = 'Mobile Number is required';
        } else if (!/^\d{10}$/.test(editedData.userDTO.mobileNumber.trim())) {
            newErrors.mobileNumber = 'Mobile Number must be exactly 10 digits';
        }

        // Email Validation
        if (!editedData.userDTO?.emailId?.trim()) {
            newErrors.emailId = "Email ID is required";
        } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(editedData.userDTO?.emailId.trim())) {
            newErrors.emailId = "Enter a valid email address";
        }

        // Address Validation
        if (!editedData.vendorDTO.address.trim()) {
            newErrors.address = 'Address is required.';
        }

        setErrors(newErrors); // Set errors for all fields at once

        return Object.keys(newErrors).length === 0; // Return true if no errors
    };





    const handleSave = async () => {
        if (!validateForm()) return;

        setLoading(true);
        try {
            await updateVendorReg(vendorId, editedData);
            setVendorData(editedData);
            setIsEditing(false);
        } catch (err) {
            console.error('Error saving vendor data:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setEditedData(vendorData);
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

                            {roleId === 2 && (
                                <ShopImages />
                            )}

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
                                                value={editedData.userDTO.firstName}
                                                onChange={(e) => handleInputChange(e, 'userDTO', 'firstName')}
                                                readOnly={!isEditing}
                                            />
                                            {errors.firstName && <p className="error">{errors.firstName}</p>}
                                        </div>
                                    </div>
                                    <div className='vendorpage-form-inputs'>
                                        <div className="form1">
                                            <label>Shop Name</label>
                                            <input
                                                className="vendorpage-content-input"
                                                name="shopName"
                                                maxLength={50}
                                                type="text"
                                                value={editedData.vendorDTO.shopName}
                                                onChange={(e) => handleInputChange(e, 'vendorDTO', 'shopName')}
                                                readOnly={!isEditing}
                                            />
                                            {errors.shopName && <p className="error">{errors.shopName}</p>}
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
                                                value={editedData.userDTO.mobileNumber}
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    if (/^\d*$/.test(value)) {
                                                        handleInputChange(e, 'userDTO', 'mobileNumber');
                                                    }
                                                }}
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
                                                value={editedData.userDTO.emailId}
                                                onChange={(e) => {
                                                    handleInputChange(e, 'userDTO', 'emailId');
                                                }}
                                                readOnly={!isEditing}
                                            />
                                            {errors.emailId && <p className="error">{errors.emailId}</p>}
                                        </div>
                                    </div>
                                    <div className='vendorpage-form-inputs'>
                                        <div className="form1">
                                            <label>Address</label>
                                            <textarea
                                                className="vendorpage-content-input"
                                                name="address"
                                                rows={2}
                                                maxLength={100}
                                                value={editedData.vendorDTO.address}
                                                onChange={(e) => handleInputChange(e, 'vendorDTO', 'address')}
                                                readOnly={!isEditing}
                                            />
                                            {errors.address && <p className="error">{errors.address}</p>}
                                        </div>
                                    </div>
                                    <div className='vendorpage-form-inputs'>
                                        <div className="form1">
                                            <label>Postal Code</label>
                                            <input
                                                className="vendorpage-content-input"
                                                name="postalCode"
                                                type="number"
                                                maxLength={6}
                                                value={editedData.vendorDTO.postalCode}
                                                onChange={(e) => handleInputChange(e, 'vendorDTO', 'postalCode')}
                                                readOnly={!isEditing}
                                            />
                                            {errors.postalCode && <p className="error">{errors.postalCode}</p>}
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

export default VendorProfile;
