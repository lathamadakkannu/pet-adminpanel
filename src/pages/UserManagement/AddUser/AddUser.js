import React, { useState, useEffect } from 'react';
import { useLocation, useHistory } from 'react-router-dom';
import './AddUser.scss';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { addUser, getUserById, updateUser } from '../../../services/api';

function AddUser() {
    const location = useLocation();
    const history = useHistory();
    const userId = useSelector((state) => state.auth.user.userId);


    const { id } = useParams();
    useEffect(() => {
        if (id) {
            const fetchUser = async () => {
                const response = await getUserById(id);
                setFormData(response.data);
            };
            fetchUser();
        }
    }, [id]);

    const defaultFormData = {
        id: null,
        firstName: "",
        lastName: "",
        emailId: "",
        mobileNumber: "",
        password: "",
        confirmPassword: "",
        activeStatus: true,
        roleId: 3,
        createdDate: new Date().toISOString(),
        modifiedDate: new Date().toISOString()
    };

    const [formData, setFormData] = useState(defaultFormData);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (location.state?.user) {
            setFormData({ ...location.state.user });
        }
    }, [location.state]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        // Update form data
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));

        // Real-time validation
        setErrors((prevErrors) => {
            const updatedErrors = { ...prevErrors };

            // Validation logic for specific fields
            if (name === "firstName" && value.trim()) {
                delete updatedErrors.firstName;
            }

            if (name === "lastName" && value.trim()) {
                delete updatedErrors.lastName;
            }


            if (name === "mobileNumber") {
                if (value.trim() && /^\d{10}$/.test(value)) {
                    delete updatedErrors.mobileNumber;
                } else {
                    updatedErrors.mobileNumber = "Mobile Number must be 10 digits";
                }
            }

            if (name === "password" || name === "confirmPassword") {
                const password = name === "password" ? value : formData.password;
                const confirmPassword = name === "confirmPassword" ? value : formData.confirmPassword;
                
                const passwordRegex = /^(?=.*[A-Za-z]).{6,15}$/;
            
                if (!password.trim()) {
                    updatedErrors.password = "Password is required";
                } else if (!passwordRegex.test(password)) {
                    updatedErrors.password = "Password must be 6-15 characters long and contain at least one alphabetic character";
                } else {
                    delete updatedErrors.password;
                }
            
                if (!confirmPassword.trim()) {
                    updatedErrors.confirmPassword = "Confirm password is required";
                } else if (password !== confirmPassword) {
                    updatedErrors.confirmPassword = "Passwords do not match";
                } else {
                    delete updatedErrors.confirmPassword;
                }
            }
            


            return updatedErrors;
        });
    };


    const validateForm = () => {
        const formErrors = {};
        if (!formData.firstName.trim()) formErrors.firstName = 'First Name is required';
        if (!formData.lastName.trim()) formErrors.lastName = 'Last Name is required';

        if (!formData.emailId?.trim()) {
            formErrors.emailId = "Email ID is required";
          } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.emailId.trim())) {
            formErrors.emailId = "Enter a valid email address";
          }
          
        if (!formData.mobileNumber.trim()) {
            formErrors.mobileNumber = 'Mobile Number is required';
        } else if (!/^\d{10}$/.test(formData.mobileNumber.trim())) {
            formErrors.mobileNumber = 'Mobile Number must be exactly 10 digits';
        }

        if (!formData.password.trim()) {
            formErrors.password = "Password is required";
        } else if (formData.password.length < 6 || formData.password.length > 15) {
            formErrors.password = "Password must be between 6 to 15 characters long";
        } else if (!/[A-Za-z]/.test(formData.password)) {
            formErrors.password = "Password must contain at least one alphabetic character";
        }        

        if (formData.password !== formData.confirmPassword) {
            formErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(formErrors);


        return Object.keys(formErrors).length === 0;
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            console.log('Form validation failed');
            return;
        }
        try {
            if (formData.id) {
                await updateUser(formData.id, formData);
            } else {
                await addUser(formData);
            }
            console.log('Success:');
            history.push('/user-management');
        } catch (err) {
            if (err.response && err.response.status === 409) {
                console.error('Error saving user:', err.response.data);
                alert('The email or phone number already exists. Please use a different one.');
            } else {
                console.error('Error saving user:', err);
            }
        }

    };


    const handleCancel = () => history.push('/user-management');

    return (
        <div className="adduser-page">
            <div className="adduser-container box-shadow">
                <div className='adduser-head p-15'>
                    <h2>{formData.id ? 'Edit User' : 'Add User'}</h2>
                </div>
                <div className='education-page-contents'>
                    <div className='education-page-content'>
                        <form onSubmit={handleSubmit} className="content1-form">
                            <div className='content1-form-inputs'>
                                <div className="form2">
                                    <label>First Name<span className="error">*</span></label>
                                    <input
                                        name="firstName"
                                        maxLength={100}
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.firstName ? 'error' : ''}`}
                                    />
                                    {errors.firstName && <p className="error">{errors.firstName}</p>}
                                </div>
                                <div className="form2">
                                    <label>Last Name<span className="error">*</span></label>
                                    <input
                                        name="lastName"
                                        maxLength={50}
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.lastName ? 'error' : ''}`}
                                    />
                                    {errors.lastName && <p className="error">{errors.lastName}</p>}
                                </div>
                            </div>
                            <div className='content1-form-inputs'>
                                <div className="form2">
                                    <label>Email Id<span className="error">*</span></label>
                                    <input
                                        type="text" 
                                        name="emailId"
                                        maxLength={100}
                                        value={formData.emailId}
                                        onChange={(e) => {
                                            handleInputChange(e); 
                                        }}
                                        className={`content-input ${errors.emailId ? 'error' : ''}`}
                                    />
                                    {errors.emailId && <p className="error">{errors.emailId}</p>}
                                </div>
                                <div className="form2">
                                    <label>Mobile Number<span className="error">*</span></label>
                                    <input
                                        type="text"
                                        name="mobileNumber"
                                        maxLength={10}
                                        value={formData.mobileNumber}
                                        onChange={(e) => {
                                            const value = e.target.value;
                                            if (/^\d*$/.test(value)) {
                                                handleInputChange(e);
                                            }
                                        }}
                                        className={`content-input ${errors.mobileNumber ? 'error' : ''}`}
                                    />
                                    {errors.mobileNumber && <p className="error">{errors.mobileNumber}</p>}
                                </div>
                            </div>
                            <div className='content1-form-inputs'>
                                <div className="form2">
                                    <label>Password<span className="error">*</span></label>
                                    <input
                                        type="password"
                                        name="password"
                                        maxLength={15}
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.password ? 'error' : ''}`}
                                    />
                                    {errors.password && <p className="error">{errors.password}</p>}
                                </div>
                                <div className="form2">
                                    <label>Confirm Password<span className="error">*</span></label>
                                    <input
                                        type="password"
                                        maxLength={15}
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.confirmPassword ? 'error' : ''}`}
                                    />
                                    {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}
                                </div>
                            </div>
                            <div className="btn-container">
                                <div className="alert-msg">
                                    <p className="error">*</p> is mandatory.
                                </div>
                                <div className='content-btn'>
                                    <button type="button" className="cancel-btn" onClick={handleCancel}>Cancel</button>
                                    <button type="submit" className="update-btn">
                                        {formData.id ? 'Update' : 'Submit'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddUser;
