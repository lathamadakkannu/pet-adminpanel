import React, { useState, useEffect } from 'react';
import { useLocation, useHistory } from 'react-router-dom';
import './AddVeterinarian.scss';

import {
    getAllCountries, getAllStates,
    addVeterinarian,
    updateVeterinarian,
    getVeterinarianById
} from '../../../services/api';
import Loading from '../../../components/Loading/Loading';


function AddVeterinarian() {
    const location = useLocation();
    const history = useHistory();
    const [loading, setLoading] = useState(false);
    const [imageFile, setImageFile] = useState(null);

    const [id, setId] = useState(null);


    useEffect(() => {
        if (location.state?.veterinarian) {
            console.log(location.state.veterinarian.id);

            setId(location.state.veterinarian.id);
        }
    }, [location.state]);


    useEffect(() => {
        if (id) {
            setLoading(true);
            const fetchVeterinarians = async () => {
                const response = await getVeterinarianById(id);
                setFormData(response || defaultFormData);
                setLoading(false);
            };
            fetchVeterinarians();
        }

        const fetchCountryData = async () => {
            const data = await getAllCountries();
            setCountryData(data);
            console.log('Country Data:', data);
        };

        const fetchStateData = async () => {
            const data = await getAllStates();
            setStateData(data);
            console.log('State Data:', data);
        };

        fetchCountryData();
        fetchStateData();

    }, [id]);


    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImageFile(file);

        if (file) {
            const imageUrl = URL.createObjectURL(file);
            console.log("Selected image URL:", imageUrl);
        }
    };


    const defaultFormData = {
        userDTO: {
            id: 0,
            firstName: "",
            lastName: "",
            emailId: "",
            mobileNumber: "",
            password: "",
            confirmPassword: "",
            activeStatus: true,
            roleId: 4,
            createdDate: "2024-12-02T09:47:27.196Z",
            modifiedDate: "2024-12-02T09:47:27.196Z"
        },
        veterinarianDTO: {
            id: 0,
            education: "",
            yearsOfExperience: null,
            address: "",
            language: "",
            animalType: "",
            city: "",
            aboutMe: "",
            stateId: 0,
            countryId: 0,
            specializations: ""
        }
    };


    const [formData, setFormData] = useState(defaultFormData);
    const [errors, setErrors] = useState({});
    const [countryData, setCountryData] = useState([]);
    const [stateData, setStateData] = useState([]);





    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => {
            const updatedFormData = { ...prev };

            if (name === "veterinarianDTO.countryId") {
                updatedFormData.veterinarianDTO.countryId = value;
                updatedFormData.veterinarianDTO.stateId = ""; // Reset state when country changes
            } else if (name === "veterinarianDTO.stateId") {
                console.log("Selected State ID:", value);
                updatedFormData.veterinarianDTO.stateId = value;
            } else if (name.startsWith("userDTO.") || name.startsWith("veterinarianDTO.")) {
                const [parent, key] = name.split(".");
                updatedFormData[parent][key] = value;
            } else {
                updatedFormData[name] = value;
            }

            return updatedFormData;
        });

        // Update errors dynamically
        setErrors((prevErrors) => {
            const updatedErrors = { ...prevErrors };

            // Handle validation for specific fields
            if (name === "userDTO.firstName" && value.trim()) {
                delete updatedErrors.firstName;
            }
            if (name === "userDTO.lastName" && value.trim()) {
                delete updatedErrors.lastName;
            }

            if (name === "userDTO.mobileNumber") {
                if (/^\d{10}$/.test(value.trim())) {
                    delete updatedErrors.mobileNumber;
                } else {
                    updatedErrors.mobileNumber = "Mobile Number must be exactly 10 digits";
                }
            }

            if (name === "userDTO.password" || name === "userDTO.confirmPassword") {
                const password = name === "userDTO.password" ? value : formData.userDTO.password;
                const confirmPassword = name === "userDTO.confirmPassword" ? value : formData.userDTO.confirmPassword;
    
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

            if (name === "veterinarianDTO.education" && value.trim()) {
                delete updatedErrors.education;
            }
            if (name === "veterinarianDTO.yearsOfExperience" && value) {
                delete updatedErrors.yearsOfExperience;
            }
            if (name === "veterinarianDTO.language" && value.trim()) {
                delete updatedErrors.language;
            }
            if (name === "veterinarianDTO.animalType" && value.trim()) {
                delete updatedErrors.animalType;
            }
            if (name === "veterinarianDTO.address" && value.trim()) {
                delete updatedErrors.address;
            }
            if (name === "veterinarianDTO.city" && value.trim()) {
                delete updatedErrors.city;
            }
            if (name === "veterinarianDTO.countryId" && value) {
                delete updatedErrors.countryId;
            }
            if (name === "veterinarianDTO.stateId" && value) {
                delete updatedErrors.stateId;
            }
            if (name === "veterinarianDTO.specializations" && value) {
                delete updatedErrors.specializations;
            }

            return updatedErrors;
        });
    };




    const validateForm = () => {
        const formErrors = {};

        if (!formData.userDTO?.firstName?.trim()) {
            formErrors.firstName = 'First Name is required';
        }
        if (!formData.userDTO?.lastName?.trim()) {
            formErrors.lastName = 'Last Name is required';
        }

        if (!formData.userDTO?.emailId?.trim()) {
            formErrors.emailId = "Email ID is required";
        } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.userDTO?.emailId.trim())) {
            formErrors.emailId = "Enter a valid email address";
        }

        if (!formData.userDTO.mobileNumber.trim()) {
            formErrors.mobileNumber = 'Mobile Number is required';
        } else if (!/^\d{10}$/.test(formData.userDTO.mobileNumber.trim())) {
            formErrors.mobileNumber = 'Mobile Number must be exactly 10 digits';
        }

        if (!formData.userDTO?.password?.trim()) {
            formErrors.password = 'Password is required';
        } else if (formData.userDTO?.password.length  < 6 || formData.userDTO?.password.length > 15) {
            formErrors.password = 'Password must be between 6 to 15 characters long';
        } else if (!/[A-Za-z]/.test(formData.userDTO?.password)) {
            formErrors.password = 'Password must contain at least one alphabetic character';
        }

        if (formData.userDTO?.password !== formData.userDTO?.confirmPassword) {
            formErrors.confirmPassword = 'Passwords must match';
        }

        if (!formData.veterinarianDTO?.education?.trim()) {
            formErrors.education = 'Education is required';
        }

        if (!formData.veterinarianDTO?.yearsOfExperience) {
            formErrors.yearsOfExperience = 'Years Of Experience is required';
        }


        if (!formData.veterinarianDTO?.language?.trim()) {
            formErrors.language = 'Language is required';
        }
        if (!formData.veterinarianDTO?.animalType?.trim()) {
            formErrors.animalType = 'Animal Type is required';
        }
        if (!formData.veterinarianDTO?.address?.trim()) {
            formErrors.address = 'Address is required';
        }
        if (!formData.veterinarianDTO?.city?.trim()) {
            formErrors.city = 'City is required';
        }
        if (!formData.veterinarianDTO?.countryId) {
            formErrors.countryId = 'Country is required';
        }
        if (!formData.veterinarianDTO?.stateId) {
            formErrors.stateId = 'State is required';
        }

        if (!formData.veterinarianDTO?.specializations) {
            formErrors.specializations = 'specializations is required';
        }

        if (!formData.veterinarianDTO?.aboutMe) {
            formErrors.aboutMe = 'About is required';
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
        setLoading(true);
        try {
            if (formData.userDTO.id && formData.veterinarianDTO.id) {
                await updateVeterinarian(formData.veterinarianDTO.id, formData);
                alert('Update successfully!');
            } else {
                await addVeterinarian(formData);
                alert('Add Veterinarian successfully!');
            }
            console.log('Success:');
            history.push('/veterinarian-page');
        } catch (err) {
            if (err.response && err.response.status === 409) {
                console.error('Conflict error:', err.response.data);
                alert('The email or phone number already exists. Please use a different one.');
            } else {
                console.error('Error saving user:', err);
            }
        } finally {
            setLoading(false);
        }
    };



    const handleCancel = () => history.push('/veterinarian-page');

    return (
        <div className="addveterinarian-page">
            {loading && <Loading />}
            {!loading && (
                <div className="addveterinarian-container box-shadow">
                    <div className='addveterinarian-head p-15'>
                        <h2>{formData.id ? 'Edit Veterinarian' : 'Add Veterinarian'}</h2>
                    </div>
                    <div className='education-page-contents'>
                        <div className='education-page-content'>
                            <form className="content1-form" onSubmit={handleSubmit}>
                                {/* UserDTO Inputs */}
                                <div className="content1-form-inputs">
                                    <div className="form2">
                                        <label>First Name<span className="error">*</span></label>
                                        <input
                                            name="userDTO.firstName"
                                            maxLength={100}

                                            value={formData.userDTO.firstName}
                                            onChange={handleInputChange}
                                            className={`content-input ${errors.firstName ? 'error' : ''}`}
                                        />
                                        {errors.firstName && <p className="error">{errors.firstName}</p>}
                                    </div>
                                    <div className="form2">
                                        <label>Last Name<span className="error">*</span></label>
                                        <input
                                            name="userDTO.lastName"
                                            maxLength={50}

                                            value={formData.userDTO.lastName}
                                            onChange={handleInputChange}
                                            className={`content-input ${errors.lastName ? 'error' : ''}`}
                                        />
                                        {errors.lastName && <p className="error">{errors.lastName}</p>}
                                    </div>
                                </div>

                                <div className="content1-form-inputs">
                                    <div className="form2">
                                        <label>Email Id<span className="error">*</span></label>
                                        <input
                                            type="text" // Use "text" to allow custom validation
                                            name="userDTO.emailId"
                                            value={formData.userDTO.emailId}
                                            maxLength={100}

                                            onChange={(e) => {
                                                handleInputChange(e); // Update form state
                                            }}
                                            className={`content-input ${errors.emailId ? 'error' : ''}`}
                                        />
                                        {errors.emailId && <p className="error">{errors.emailId}</p>}
                                    </div>



                                    <div className="form2">
                                        <label>Mobile Number<span className="error">*</span></label>
                                        <input
                                            type="text"
                                            name="userDTO.mobileNumber"
                                            maxLength={10}
                                            value={formData.userDTO.mobileNumber}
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

                                <div className="content1-form-inputs">
                                    <div className="form2">
                                        <label>Password<span className="error">*</span></label>
                                        <input
                                            name="userDTO.password"
                                            maxLength={15}

                                            type="password"
                                            value={formData.userDTO.password}
                                            onChange={handleInputChange}
                                            className={`content-input ${errors.password ? 'error' : ''}`}
                                        />
                                        {errors.password && <p className="error">{errors.password}</p>}
                                    </div>
                                    <div className="form2">
                                        <label>Confirm Password<span className="error">*</span></label>
                                        <input
                                            name="userDTO.confirmPassword"
                                            type="password"
                                            maxLength={15}
                                            value={formData.userDTO.confirmPassword}
                                            onChange={handleInputChange}
                                            className={`content-input ${errors.confirmPassword ? 'error' : ''}`}
                                        />
                                        {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}
                                    </div>
                                </div>

                                {/* veterinarianDTO Inputs */}
                                <div className="content1-form-inputs">
                                    <div className="form2">
                                        <label>Education<span className="error">*</span></label>
                                        <input
                                            name="veterinarianDTO.education"
                                            maxLength={100}

                                            value={formData.veterinarianDTO.education}
                                            onChange={handleInputChange}
                                            className={`content-input ${errors.education ? 'error' : ''}`}
                                        />
                                        {errors.education && <p className="error">{errors.education}</p>}
                                    </div>
                                    <div className="form2">
                                        <label>Years Of Experience<span className="error">*</span></label>
                                        <input
                                            type="number"
                                            name="veterinarianDTO.yearsOfExperience"
                                            value={formData.veterinarianDTO.yearsOfExperience}
                                            onChange={(e) => {
                                                let value = e.target.value;

                                                // Prevent negative values
                                                if (value < 0) {
                                                    value = 0;
                                                }

                                                // Limit max length to 2 digits (e.g., 99)
                                                if (value.length > 2) {
                                                    value = value.slice(0, 2);
                                                }

                                                handleInputChange({ target: { name: e.target.name, value } });
                                            }}
                                            className={`content-input ${errors.yearsOfExperience ? 'error' : ''}`}
                                            min="0"
                                            maxLength="2"
                                        />
                                        {errors.yearsOfExperience && <p className="error">{errors.yearsOfExperience}</p>}
                                    </div>


                                </div>

                                <div className="content1-form-inputs">
                                    <div className="form2">
                                        <label>Animal Type<span className="error">*</span></label>
                                        <input
                                            name="veterinarianDTO.animalType"
                                            maxLength={50}

                                            value={formData.veterinarianDTO.animalType}
                                            onChange={handleInputChange}
                                            className={`content-input ${errors.animalType ? 'error' : ''}`}
                                        />
                                        {errors.animalType && <p className="error">{errors.animalType}</p>}
                                    </div>

                                    <div className="form2">
                                        <label>Specializations<span className="error">*</span></label>
                                        <input
                                            name="veterinarianDTO.specializations"
                                            value={formData.veterinarianDTO.specializations}
                                            onChange={handleInputChange}
                                            maxLength={100}

                                            className={`content-input ${errors.specializations ? 'error' : ''}`}
                                        />
                                        {errors.specializations && <p className="error">{errors.specializations}</p>}
                                    </div>
                                </div>

                                <div className="content1-form-inputs">

                                    <div className="form2">
                                        <label>Language<span className="error">*</span></label>
                                        <input
                                            name="veterinarianDTO.language"
                                            value={formData.veterinarianDTO.language}
                                            onChange={handleInputChange}
                                            maxLength={50}

                                            className={`content-input ${errors.language ? 'error' : ''}`}
                                        />
                                        {errors.language && <p className="error">{errors.language}</p>}
                                    </div>

                                    <div className="form2">
                                        <label>Address<span className="error">*</span></label>
                                        <input
                                            name="veterinarianDTO.address"
                                            value={formData.veterinarianDTO.address}
                                            onChange={handleInputChange}
                                            maxLength={100}

                                            className={`content-input ${errors.address ? 'error' : ''}`}
                                        />
                                        {errors.address && <p className="error">{errors.address}</p>}
                                    </div>

                                </div>

                                <div className="content1-form-inputs">

                                    <div className="form2">
                                        <label>City<span className="error">*</span></label>
                                        <input
                                            name="veterinarianDTO.city"
                                            value={formData.veterinarianDTO.city}
                                            onChange={handleInputChange}
                                            maxLength={100}

                                            className={`content-input ${errors.city ? 'error' : ''}`}
                                        />
                                        {errors.city && <p className="error">{errors.city}</p>}
                                    </div>
                                    <div className="form2">
                                        <label>Country<span className="error">*</span></label>
                                        <select
                                            name="veterinarianDTO.countryId"
                                            value={formData.veterinarianDTO.countryId}
                                            onChange={handleInputChange}
                                            className={`content-input ${errors.countryId ? 'error' : ''}`}
                                        >
                                            <option value="">Select Country</option>
                                            {countryData.map((country) => (
                                                <option key={country.id} value={country.id}>
                                                    {country.countryName}
                                                </option>
                                            ))}
                                        </select>

                                        {errors.countryId && <p className="error">{errors.countryId}</p>}
                                    </div>
                                </div>

                                <div className="content1-form-inputs">
                                    <div className="form2">
                                        <label>State<span className="error">*</span></label>
                                        <select
                                            name="veterinarianDTO.stateId"
                                            value={formData.veterinarianDTO.stateId}
                                            onChange={handleInputChange}
                                            className={`content-input ${errors.stateId ? 'error' : ''}`}
                                        >
                                            <option value="">Select State</option>
                                            {stateData

                                                .filter((state) => state.countryId === parseInt(formData.veterinarianDTO.countryId))
                                                .map((state) => (
                                                    <option key={state.id} value={state.id}>
                                                        {state.stateName}
                                                    </option>
                                                ))}
                                        </select>


                                        {errors.stateId && <p className="error">{errors.stateId}</p>}
                                    </div>
                                </div>

                                <div className="content1-form-inputs">
                                    <div className="form1">
                                        <label>About<span className="error">*</span></label>
                                        <textarea
                                            name="veterinarianDTO.aboutMe"
                                            value={formData.veterinarianDTO.aboutMe}
                                            rows={5}
                                            maxLength={500}

                                            onChange={handleInputChange}
                                            className={`content-input ${errors.aboutMe ? 'error' : ''}`}
                                        />
                                        {errors.aboutMe && <p className="error">{errors.aboutMe}</p>}
                                    </div>
                                </div>


                                {/* Form Submission */}
                                <div className="btn-container">
                                    <div className="alert-msg">
                                        <p className="error">*</p> is mandatory.
                                    </div>
                                    <div className="content-btn">
                                        <button type="button" className="cancel-btn" onClick={handleCancel}>Cancel</button>
                                        <button type="submit" className="update-btn">
                                            {formData.userDTO.id ? 'Update' : 'Submit'}
                                        </button>
                                    </div>
                                </div>
                            </form>

                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AddVeterinarian;
