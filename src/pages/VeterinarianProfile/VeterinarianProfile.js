import React, { useState, useEffect } from 'react';
import './VeterinarianProfile.scss';
import { useSelector } from 'react-redux';
import Loading from '../../components/Loading/Loading';
import {getVeterinarianById , updateVeterinarian } from '../../services/api';
import ProfileImage from '../Vendor/ProfileImage';

function VeterinarianProfile() {
    const veterinarianId = useSelector(state => state.auth.user.veterinarianId);
    const [veterinarianData, setVeterinarianData] = useState({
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
            veterinarianDTO: {
              id: 0,
              education: "",
              yearsOfExperience: 0,
              address: "",
              city: "",
              language: "",
              animalType: "",
              aboutMe: "",
              stateId: 0,
              specializations: "",
              countryId: 0
            }
    });
    const [isEditing, setIsEditing] = useState(false);
    const [editedData, setEditedData] = useState(veterinarianData);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchVendors = async () => {
            if (veterinarianId) {
                setLoading(true);
                try {
                    const response = await getVeterinarianById(veterinarianId);
                    setVeterinarianData(response);
                    setEditedData(response);
                } catch (err) {
                    console.error(err);
                } finally {
                    setLoading(false);
                }
            }
        };

        fetchVendors();
    }, [veterinarianId]);

    const handleInputChange = (e, section, field) => {
        const value = e.target.value;

        setEditedData((prevData) => ({
            ...prevData,
            [section]: {
                ...prevData[section],
                [field]: value
            }
        }));
    
        if (section === "userDTO" && field === "emailId") {
            let emailError = '';
            if (!value.trim()) {
                emailError = 'Email ID is required.';
            } else if (!/^[a-zA-Z0-9]+@gmail\.com$/.test(value)) {
                emailError = 'Email ID must be alphanumeric and end with @gmail.com';
            }
    
            setErrors((prevErrors) => ({
                ...prevErrors,
                emailId: emailError
            }));
        }
    };


    const validateForm = () => {
        const newErrors = {};
    
        if (!editedData.userDTO.firstName.trim()) {
            newErrors.firstName = 'Full name is required.';
        }
    
        if (!editedData.veterinarianDTO.education.trim()) {
            newErrors.education = 'Education is required.';
        }

        if (!editedData.veterinarianDTO.yearsOfExperience.trim()) {
            newErrors.yearsOfExperience = 'Experience is required.';
        }
    
        if (!editedData.userDTO.mobileNumber.trim()) {
            newErrors.mobileNumber = 'Mobile Number is required';
        } else if (!/^\d{10}$/.test(editedData.userDTO.mobileNumber.trim())) {
            newErrors.mobileNumber = 'Mobile Number must be exactly 10 digits';
        }
    
        if (!editedData.userDTO?.emailId?.trim()) {
            newErrors.emailId = 'Email ID is required';
        } else if (!/^[a-zA-Z0-9]+@gmail\.com$/.test(editedData.userDTO.emailId.trim())) {
            newErrors.emailId = 'Email ID must be alphanumeric and end with @gmail.com';
        }
    
        if (!editedData.veterinarianDTO.address.trim()) {
            newErrors.address = 'Address is required.';
        }

        if (!editedData.veterinarianDTO.aboutMe.trim()) {
            newErrors.aboutMe = 'About is required.';
        }
    
        setErrors(newErrors); 
    
        return Object.keys(newErrors).length === 0; 
    };

   
    


    const handleSave = async () => {
        if (!validateForm()) return; 

        setLoading(true);
        try {
            await updateVeterinarian(veterinarianId, editedData);
            setVeterinarianData(editedData);
            setIsEditing(false);
        } catch (err) {
            console.error('Error saving vendor data:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setEditedData(veterinarianData);
        setIsEditing(false);
        setErrors({});
    };

    return (
        <div className='Veterinarianpage'>
            {loading && <Loading />}
            {!loading && (
                <div className='Veterinarianpage-container'>
                    <div className='Veterinarianpage-contents'>
                        <div className='Veterinarianpage-head'>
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
                        <div className='Veterinarianpage-contents'>
                            <div className='Veterinarianpage-content'>
                                <div className="Veterinarianpage-form">
                                    <div className='Veterinarianpage-form-inputs'>
                                        <div className="form1">
                                            <label>Full Name</label>
                                            <input
                                                className="Veterinarianpage-content-input"
                                                name="firstName"
                                                maxLength={100}
                                                type="text"
                                                value={editedData.userDTO.firstName}
                                                onChange={(e) => handleInputChange(e, 'userDTO', 'firstName')}
                                                readOnly={!isEditing}
                                            />
                                            {errors.firstName && <p className="error">{errors.firstName}</p>}
                                        </div>
                                    </div>

                                    <div className='Veterinarianpage-form-inputs'>
                                        <div className="form1">
                                            <label>Education</label>
                                            <input
                                                className="Veterinarianpage-content-input"
                                                name="education"
                                                maxLength={100}
                                                type="text"
                                                value={editedData.veterinarianDTO.education}
                                                onChange={(e) => handleInputChange(e, 'veterinarianDTO', 'education')}
                                                readOnly={!isEditing}
                                            />
                                            {errors.education && <p className="error">{errors.education}</p>}
                                        </div>
                                    </div>


                                    <div className='Veterinarianpage-form-inputs'>
                                        <div className="form1">
                                        <label>Mobile Number:</label>
                                        <input
                                            type="text"
                                            name="mobileNumber"
                                            className="Veterinarianpage-content-input"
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

                                    <div className='Veterinarianpage-form-inputs'>
                                        <div className="form1">
                                        <label>Email Id:</label>
                                        <input
                                            type="text" 
                                            className="Veterinarianpage-content-input"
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


                                    <div className='Veterinarianpage-form-inputs'>
                                        <div className="form1">
                                            <label>Experience</label>
                                            <input
                                                className="Veterinarianpage-content-input"
                                                name="yearsOfExperience"
                                                maxLength={10}
                                                value={editedData.veterinarianDTO.yearsOfExperience}
                                                onChange={(e) => handleInputChange(e, 'veterinarianDTO', 'yearsOfExperience')}
                                                readOnly={!isEditing}
                                            />
                                            {errors.yearsOfExperience && <p className="error">{errors.yearsOfExperience}</p>}
                                        </div>
                                    </div>

                                    <div className='Veterinarianpage-form-inputs'>
                                        <div className="form1">
                                            <label>About</label>
                                            <textarea
                                                className="Veterinarianpage-content-input"
                                                name="aboutMe"
                                                rows={2}
                                                maxLength={500}
                                                value={editedData.veterinarianDTO.aboutMe}
                                                onChange={(e) => handleInputChange(e, 'veterinarianDTO', 'aboutMe')}
                                                readOnly={!isEditing}
                                            />
                                            {errors.aboutMe && <p className="error">{errors.aboutMe}</p>}
                                        </div>
                                    </div>

                                    <div className='Veterinarianpage-form-inputs'>
                                        <div className="form1">
                                            <label>Address</label>
                                            <textarea
                                                className="Veterinarianpage-content-input"
                                                name="address"
                                                rows={2}
                                                maxLength={100}
                                                value={editedData.veterinarianDTO.address}
                                                onChange={(e) => handleInputChange(e, 'veterinarianDTO', 'address')}
                                                readOnly={!isEditing}
                                            />
                                            {errors.address && <p className="error">{errors.address}</p>}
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

export default VeterinarianProfile;
