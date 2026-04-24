import React, { useState, useEffect } from "react";
import { useLocation, useHistory } from "react-router-dom";
import "./AddVendor.scss";
import axios from "axios";
import { useParams } from "react-router-dom";

import {
  addVendorReg,
  getOneVendorReg,
  updateVendorReg,
  getAllCountries,
  getAllStates,

} from "../../../services/api";
import Loading from "../../../components/Loading/Loading";
import { API_URL } from "../../../services/useAxiosInstance";

function AddVendor() {
  const location = useLocation();
  const history = useHistory();

  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const [imageFile, setImageFile] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);

    if (file) {
      const imageUrl = URL.createObjectURL(file);
      console.log("Selected image URL:", imageUrl);
    }
  };

  // Update the input element to use the new handler

  useEffect(() => {
    if (id) {
      const fetchvendors = async () => {
        const response = await getOneVendorReg(id);
        setFormData(response || defaultFormData);
      };
      fetchvendors();
    }

    const fetchCountryData = async () => {
      const data = await getAllCountries();
      setCountryData(data);
      console.log("Country Data:", data);
    };

    const fetchStateData = async () => {
      const data = await getAllStates();
      setStateData(data);
      console.log("State Data:", data);
    };

    fetchCountryData();
    fetchStateData();
  }, [id]);

  const defaultFormData = {
    userDTO: {
      id: null,
      firstName: "",
      lastName: "",
      emailId: "",
      mobileNumber: "",
      password: "",
      confirmPassword: "",
      activeStatus: true,
      roleId: 2,
      createdDate: "2024-12-02T09:47:27.196Z",
      modifiedDate: "2024-12-02T09:47:27.196Z",
    },
    vendorDTO: {
      id: 0,
      shopName: "",
      imageUrl: null,
      contactDetails: "",
      taxId: "",
      registrationNumber: "",
      activeStatus: true,
      userId: 0,
      postalCode: 0,
      address: "",
      countryId: "",
      city: "",
      gstNumber: "",
      stateId: "",
      createdDate: "2024-12-02T09:47:27.196Z",
      modifiedDate: "2024-12-02T09:47:27.196Z",
    },
  };

  const [formData, setFormData] = useState(defaultFormData);
  const [errors, setErrors] = useState({});
  const [countryData, setCountryData] = useState([]);
  const [stateData, setStateData] = useState([]);

  useEffect(() => {
    if (location.state?.vendor) {
      setFormData({ ...location.state.vendor });
    }
  }, [location.state]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
        const updatedFormData = { ...prev };

        if (name === "activeStatus") {
            updatedFormData.userDTO.activeStatus = value === "true";
            updatedFormData.vendorDTO.activeStatus = value === "true";
        } else if (name === "vendorDTO.countryId") {
            updatedFormData.vendorDTO.countryId = value;
            updatedFormData.vendorDTO.stateId = ""; // Reset state when country changes
        } else if (name === "vendorDTO.stateId") {
            updatedFormData.vendorDTO.stateId = value;
        } else if (name.startsWith("userDTO.") || name.startsWith("vendorDTO.")) {
            const [parent, key] = name.split(".");
            updatedFormData[parent][key] = value;
        } else {
            updatedFormData[name] = value;
        }

        return updatedFormData;
    });

    // Update errors dynamically
    setErrors((prevErrors) => {
        let updatedErrors = { ...prevErrors };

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

        // Mobile Number Validation
        if (name === "userDTO.mobileNumber") {
            if (/^\d{10}$/.test(value.trim())) {
                delete updatedErrors.mobileNumber;
            } else {
                updatedErrors.mobileNumber = "Mobile Number must be exactly 10 digits";
            }
        }

        return updatedErrors;
    });
};



  const validateForm = () => {
    const formErrors = {};

    if (!formData.userDTO.firstName.trim())
      formErrors.firstName = "First Name is required";
    if (!formData.userDTO.lastName.trim())
      formErrors.lastName = "Last Name is required";


    if (!formData.userDTO?.emailId?.trim()) {
      formErrors.emailId = "Email ID is required";
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.userDTO?.emailId.trim())) {
      formErrors.emailId = "Enter a valid email address";
    }

    if (!formData.userDTO.mobileNumber.trim()) {
      formErrors.mobileNumber = "Mobile Number is required";
    } else if (!/^\d{10}$/.test(formData.userDTO.mobileNumber.trim())) {
      formErrors.mobileNumber = "Mobile Number must be exactly 10 digits";
    }

    if (!formData.userDTO?.password?.trim()) {
      formErrors.password = "Password is required";
    } else if (formData.userDTO?.password.length < 6 || formData.userDTO?.password.length > 15) {
      formErrors.password = "Password must be between 6 to 15 characters long";
    } else if (!/[A-Za-z]/.test(formData.userDTO?.password)) {
      formErrors.password =
        "Password must contain at least one alphabetic character";
    }

    if (formData.userDTO?.password !== formData.userDTO?.confirmPassword) {
      formErrors.confirmPassword = "Passwords must match";
    }

    if (!formData.vendorDTO.shopName.trim())
      formErrors.shopName = "Shop Name is required";
    if (!formData.vendorDTO.contactDetails.trim())
      formErrors.contactDetails = "Contact Details are required";
    if (!formData.vendorDTO.taxId.trim())
      formErrors.taxId = "Tax Id is required";
    if (!formData.vendorDTO.registrationNumber.trim())
      formErrors.registrationNumber = "Registration Number is required";
    if (!formData.vendorDTO.address.trim())
      formErrors.address = "Address is required";
    if (!formData.vendorDTO.city.trim()) formErrors.city = "City is required";
    if (!formData.vendorDTO.countryId)
      formErrors.countryId = "Country is required";
    if (!formData.vendorDTO.stateId) formErrors.stateId = "State is required";
    if (!formData.vendorDTO.gstNumber)
      formErrors.gstNumber = "Gst Number is required";

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      let response;

      if (formData.userDTO.id && formData.vendorDTO.id) {
        response = await updateVendorReg(formData.vendorDTO.id, formData);
        alert("Update successful!");
      } else {
        response = await addVendorReg(formData);
        alert("Add Vendor successfully!");
      }

      if (response && response.vendorDTO) {
        formData.vendorDTO.id = response.vendorDTO.id;

        if (imageFile) {
          const formDataForImageUpload = new FormData();
          formDataForImageUpload.append("file", imageFile);

          try {
            const imageUploadResponse = await axios.post(
              `${API_URL}/api/public/ShopImages/upload?vendorId=${formData.vendorDTO.id}&positionId=1`,
              formDataForImageUpload,
              {
                headers: {
                  "Content-Type": "multipart/form-data",
                },
              }
            );

            // Handle image upload response
            if (
              imageUploadResponse.status === 200 ||
              imageUploadResponse.status === 201
            ) {
              console.log("Shop image uploaded successfully!");
              // Optionally update formData with imageUrl from response
              if (
                imageUploadResponse.data &&
                imageUploadResponse.data[0].imageUrl
              ) {
                formData.vendorDTO.imageUrl =
                  imageUploadResponse.data[0].imageUrl;
              }
            } else {
              console.error(
                "Image upload failed with status:",
                imageUploadResponse.status
              );
              // Handle specific error based on status code (e.g., 400, 500)
            }
          } catch (error) {
            console.error("Error uploading shop image:", error);
            // Handle image upload errors (optional)
          }
        }

        history.push("/vendor-management");
      }
    } catch (err) {
      if (err.response && err.response.status === 409) {
        console.error("Error saving user:", err.response.data);
        alert(
          "The email or phone number already exists. Please use a different one."
        );
      } else {
        console.error("Error saving user:", err);
        alert("An error occurred while saving the vendor."); // Generic error message for the user
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => history.push("/vendor-management");

  return (
    <div className="addvendor-page">
      {loading && <Loading />}
      {!loading && (
        <div className="addvendor-container box-shadow">
          <div className="addvendor-head p-15">
            <h2>{formData.id ? "Edit vendor" : "Add vendor"}</h2>
          </div>
          <div className="education-page-contents">
            <div className="education-page-content">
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
                      className={`content-input ${errors.firstName ? "error" : ""
                        }`}
                    />
                    {errors.firstName && (
                      <p className="error">{errors.firstName}</p>
                    )}
                  </div>
                  <div className="form2">
                    <label>Last Name<span className="error">*</span></label>
                    <input
                      name="userDTO.lastName"
                      maxLength={50}
                      value={formData.userDTO.lastName}
                      onChange={handleInputChange}
                      className={`content-input ${errors.lastName ? "error" : ""
                        }`}
                    />
                    {errors.lastName && (
                      <p className="error">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                <div className="content1-form-inputs">
                  <div className="form2">
                    <label>Email Id<span className="error">*</span></label>
                    <input
                      type="text" // Use "text" to allow custom validation
                      name="userDTO.emailId"
                      maxLength={100}
                      value={formData.userDTO.emailId}
                      onChange={(e) => {
                        handleInputChange(e); // Update form state
                      }}
                      className={`content-input ${errors.emailId ? "error" : ""
                        }`}
                    />
                    {errors.emailId && (
                      <p className="error">{errors.emailId}</p>
                    )}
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
                      className={`content-input ${errors.mobileNumber ? "error" : ""
                        }`}
                    />
                    {errors.mobileNumber && (
                      <p className="error">{errors.mobileNumber}</p>
                    )}
                  </div>
                </div>

                {/* VendorDTO Inputs */}
                <div className="content1-form-inputs">
                  <div className="form2">
                    <label>Shop Name<span className="error">*</span></label>
                    <input
                      name="vendorDTO.shopName"
                      maxLength={50}
                      value={formData.vendorDTO.shopName}
                      onChange={handleInputChange}
                      className={`content-input ${errors.shopName ? "error" : ""
                        }`}
                    />
                    {errors.shopName && (
                      <p className="error">{errors.shopName}</p>
                    )}
                  </div>
                  <div className="form2">
                    <label>Shop contact Number<span className="error">*</span></label>
                    <input
                      type="text"
                      name="vendorDTO.contactDetails"
                      maxLength={10}
                      value={formData.vendorDTO.contactDetails}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^\d*$/.test(value)) {
                          handleInputChange(e);
                        }
                      }}
                      className={`content-input ${errors.contactDetails ? "error" : ""
                        }`}
                    />
                    {errors.contactDetails && (
                      <p className="error">{errors.contactDetails}</p>
                    )}
                  </div>
                </div>

                <div className="content1-form-inputs">
                  <div className="form2">
                    <label>Tax Id<span className="error">*</span></label>
                    <input
                      name="vendorDTO.taxId"
                      value={formData.vendorDTO.taxId}
                      maxLength={50}
                      onChange={handleInputChange}
                      className={`content-input ${errors.taxId ? "error" : ""}`}
                    />
                    {errors.taxId && <p className="error">{errors.taxId}</p>}
                  </div>
                  <div className="form2">
                    <label>Registration Number<span className="error">*</span></label>
                    <input
                      name="vendorDTO.registrationNumber"
                      maxLength={50}
                      value={formData.vendorDTO.registrationNumber}
                      onChange={handleInputChange}
                      className={`content-input ${errors.registrationNumber ? "error" : ""
                        }`}
                    />
                    {errors.registrationNumber && (
                      <p className="error">{errors.registrationNumber}</p>
                    )}
                  </div>
                </div>

                <div className="content1-form-inputs">
                  <div className="form2">
                    <label>Gst Number<span className="error">*</span></label>
                    <input
                      name="vendorDTO.gstNumber"
                      maxLength={50}
                      value={formData.vendorDTO.gstNumber}
                      onChange={handleInputChange}
                      className={`content-input ${errors.gstNumber ? "error" : ""
                        }`}
                    />
                    {errors.gstNumber && (
                      <p className="error">{errors.gstNumber}</p>
                    )}
                  </div>

                  <div className="form2">
                    <label>Address<span className="error">*</span></label>
                    <input
                      name="vendorDTO.address"
                      value={formData.vendorDTO.address}
                      maxLength={100}
                      onChange={handleInputChange}
                      className={`content-input ${errors.address ? "error" : ""
                        }`}
                    />
                    {errors.address && (
                      <p className="error">{errors.address}</p>
                    )}
                  </div>
                </div>

                <div className="content1-form-inputs">
                  <div className="form2">
                    <label>Country<span className="error">*</span></label>
                    <select
                      name="vendorDTO.countryId"
                      value={formData.vendorDTO.countryId}
                      onChange={handleInputChange}
                      className={`content-input ${errors.countryId ? "error" : ""
                        }`}
                    >
                      <option value="">Select Country</option>
                      {countryData.map((country) => (
                        <option key={country.id} value={country.id}>
                          {country.countryName}
                        </option>
                      ))}
                    </select>

                    {errors.countryId && (
                      <p className="error">{errors.countryId}</p>
                    )}
                  </div>

                  <div className="form2">
                    <label>State<span className="error">*</span></label>
                    <select
                      name="vendorDTO.stateId"
                      value={formData.vendorDTO.stateId}
                      onChange={handleInputChange}
                      className={`content-input ${errors.stateId ? "error" : ""
                        }`}
                    >
                      <option value="">Select State</option>
                      {stateData

                        .filter(
                          (state) =>
                            state.countryId ===
                            parseInt(formData.vendorDTO.countryId)
                        )
                        .map((state) => (
                          <option key={state.id} value={state.id}>
                            {state.stateName}
                          </option>
                        ))}
                    </select>
                    {errors.stateId && (
                      <p className="error">{errors.stateId}</p>
                    )}
                  </div>
                </div>
                <div className="content1-form-inputs">
                  <div className="form2">
                    <label>City<span className="error">*</span></label>
                    <input
                      name="vendorDTO.city"
                      value={formData.vendorDTO.city}
                      maxLength={100}
                      onChange={handleInputChange}
                      className={`content-input ${errors.city ? "error" : ""}`}
                    />
                    {errors.city && <p className="error">{errors.city}</p>}
                  </div>

                  <div className="form2">
                    <label>postalCode<span className="error">*</span></label>
                    <input
                      name="vendorDTO.postalCode"
                      type="number"
                      value={formData.vendorDTO.postalCode}
                      onChange={handleInputChange}
                      className={`content-input ${errors.postalCode ? "error" : ""
                        }`}
                      maxLength={6}
                    />
                    {errors.postalCode && (
                      <p className="error">{errors.postalCode}</p>
                    )}
                  </div>
                </div>
                <div className="content1-form-inputs">
                  <div className="form2">
                    <label>Password<span className="error">*</span></label>
                    <input
                      name="userDTO.password"
                      type="password"
                      maxLength={15}
                      value={formData.userDTO.password}
                      onChange={handleInputChange}
                      className={`content-input ${errors.password ? "error" : ""
                        }`}
                    />
                    {errors.password && (
                      <p className="error">{errors.password}</p>
                    )}
                  </div>

                  <div className="form2">
                    <label>Confirm Password<span className="error">*</span></label>
                    <input
                      name="userDTO.confirmPassword"
                      type="password"
                      maxLength={15}
                      value={formData.userDTO.confirmPassword}
                      onChange={handleInputChange}
                      className={`content-input ${errors.confirmPassword ? "error" : ""
                        }`}
                    />
                    {errors.confirmPassword && (
                      <p className="error">{errors.confirmPassword}</p>
                    )}
                  </div>
                </div>
                <div className="content1-form-inputs">
                  {formData.userDTO.id && (
                    <div className="form2">
                      <label>Active Status:</label>
                      <div className="radio-group custom-radio-group">
                        <label className="custom-radio-label">
                          <input
                            type="radio"
                            name="activeStatus"
                            value="true"
                            checked={formData.vendorDTO.activeStatus === true}
                            onChange={handleInputChange}
                            className="custom-radio-input"
                          />
                          Active
                        </label>
                        <label className="custom-radio-label">
                          <input
                            type="radio"
                            name="activeStatus"
                            value="false"
                            checked={formData.vendorDTO.activeStatus === false}
                            onChange={handleInputChange}
                            className="custom-radio-input"
                          />
                          Inactive
                        </label>
                      </div>
                    </div>
                  )}
                </div>
                {/* Form Submission */}
                <div className="btn-container">
                  <div className="alert-msg">
                    <p className="error">*</p> is mandatory.
                  </div>
                  <div className="content-btn">
                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={handleCancel}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="update-btn">
                      {formData.userDTO.id ? "Update" : "Submit"}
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

export default AddVendor;
