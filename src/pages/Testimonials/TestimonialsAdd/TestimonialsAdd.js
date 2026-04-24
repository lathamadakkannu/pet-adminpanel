import React, { useState, useEffect } from "react";
import { useLocation, useHistory } from "react-router-dom";
import "./TestimonialsAdd.scss";
import { addTestimonial, getTestimonialById, updateTestimonial } from "../../../services/api";
import { MdDeleteForever } from 'react-icons/md';
import Loading from "../../../components/Loading/Loading";
import { API_URL } from "../../../services/useAxiosInstance";

function AddTestimonials() {
  const history = useHistory();
  const location = useLocation();
  const [errors, setErrors] = useState({});
  const date = new Date().toISOString().split('T')[0]; 
  const [loading, setLoading] = useState(false);
  const defaultFormData = {
    id: 0,
    name: "",
    activeStatus: true,
    description: "",
    createDate: date,
    rating: null,
    modifiedDate: date,
    imageUrl: "",
    image: null,
  };

  const [formData, setFormData] = useState(defaultFormData);

  console.log("das" , formData);

  const fetchTestimonialById = async () => {
    setLoading(true);
    try {
      const response = await getTestimonialById(location.state.testimonials.id);
      console.log("ddd", response);

      setFormData({
        id: response.id,
        name: response.name,
        activeStatus: response.activeStatus,
        rating: response.rating,
        description: response.description,
        createDate: response.createdDate,
        modifiedDate: response.modifiedDate,
        imageUrl: response.imageUrl,
        image: response.image,
      });

    } catch (error) {
      console.error("Error fetching :", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (location.state && location.state.testimonials && location.state.testimonials.id) {
      fetchTestimonialById(location.state.testimonials.id);
    } else {
      setFormData(defaultFormData);

    }
  }, [location.state]);

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    let updatedValue = value;
  
    if (type === "radio" && name === "activeStatus") {
      updatedValue = value === "true";
    }
  
    if (name === "rating") {
      const regex = /^(?:[0-5](?:\.\d{0,2})?)?$/;
      if (!regex.test(value)) return; 
    }
  
    setFormData((prevState) => ({
      ...prevState,
      [name]: updatedValue,
    }));
    setErrors({});
  };
  
  

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setFormData((prevState) => ({
      ...prevState,
      image: file,
      imageUrl: URL.createObjectURL(file),
    }));
  };

  const handleRemoveImage = () => {
    setFormData((prevState) => ({
      ...prevState,
      image: null,
      imageUrl: "",
    }));
  };

  const validateForm = () => {
    let formErrors = {};
    if (!formData.name.trim()) formErrors.name = "Please enter a Name";

    if (!formData.rating) {
      formErrors.rating = "Please enter a Rating";
    }
    
    if (!formData.description.trim()) {
      formErrors.description = "Description is required";
    } else if (formData.description.trim().length > 10000) {
      formErrors.description =
        "Description cannot exceed 10000 characters";
    }

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
  
    if (!validateForm()) {
      console.log("Form validation failed");
      return;
    }
  
    console.log("Submitting form data:", formData);
  
    // Create FormData object
    const data = new FormData();
    data.append("id", formData.id);

    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("rating", Number(formData.rating));
    data.append("activeStatus", formData.activeStatus ? "true" : "false");
    data.append("createdDate", new Date(formData.createDate).toISOString());
    data.append("modifiedDate", new Date(formData.modifiedDate).toISOString());
    data.append("imageUrl", formData.imageUrl);
  
    if (formData.image) {
      data.append("image", formData.image);
    }
    for (var pair of data.entries()) {
      console.log(pair[0] + ": " + pair[1]);
    }
    try {
      setLoading(true);
      let response;
  
      if (formData.id) {
        console.log("Updating Testimonial...");
  
        const url = `${API_URL}/api/public/testimonial/update`;
  
        response = await fetch(url, {
          method: "PUT",
          body: data, 
        });
  
        if (!response.ok) {
          throw new Error("Failed to update testimonial");
        }
      } else {
        console.log("Adding new Testimonial...");
        response = await addTestimonial(data); 
      }
  
      console.log("Operation successful", await response.json());
      history.push("/testimonials-page");
    } catch (error) {
      console.error("Error during form submission:", error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleCancel = () => {
    history.push("/testimonials-page");
  };

  return (
    <div className="addtestimonials-page">
      {loading && <Loading />}
      {!loading && (
        <div className="addtestimonials-container box-shadow">
          <div className="addtestimonials-head p-15">
            <h3>{formData.id ? "Edit Testimonials" : "Add Testimonials"}</h3>
          </div>
          <div className="education-page-contents">
            <div className="education-page-content">
              <div className="content1-form">
                <div className="content1-form-inputs">
                  <div className="form2">
                    <label>Name</label>
                    <input
                      className={`content-input ${errors.name ? "error" : ""}`}
                      type="text"
                      name="name"
                      maxLength={100}
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Name"
                    />
                    {errors.name && <p className="error">{errors.name}</p>}
                  </div>

                  <div className="form2">
                    <label>Rating</label>
                    <input
                      className={`content-input ${errors.rating ? "error" : ""}`}
                      type="text"
                      name="rating"
                      maxLength={3}
                      value={formData.rating}
                      onChange={handleInputChange}
                      placeholder="Rating"
                    />

                    {errors.rating && <p className="error">{errors.rating}</p>}
                  </div>

                </div>
                <div className="content1-form-inputs">
                  <div className="form1">
                    <label>Description</label>
                    <textarea
                      name="description"
                      rows={6}
                      onChange={handleInputChange}
                      className={`content-input ${errors.description ? "error" : ""
                        }`}
                        maxLength={1000}
                      value={formData.description}
                    />
                    {errors.description && (
                      <p className="error">{errors.description}</p>
                    )}
                  </div>
                </div>

                <div className="content1-form-inputs">
                  <div className="form4">
                    <label>
                      Add Image<span className="error">*</span>
                    </label>
                    <div className="image-upload">
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png"
                        className="content-input-img"
                        onChange={handleFileChange}
                      />
                    </div>

                    {formData.imageUrl && (
                      <div className="image-preview">
                        <img
                          src={formData.imageUrl}
                          alt="Preview"
                          style={{ width: "150px", height: "100px", marginTop: "10px" }}
                        />
                        <MdDeleteForever
                          className="delete-icon"
                          style={{ cursor: "pointer", color: "red", marginLeft: "10px" }}
                          onClick={handleRemoveImage}
                        />
                      </div>
                    )}
                  </div>

                  {formData?.id ? (
                    <div className="form2">
                      <label>Active Status:</label>
                      <div className="radio-group custom-radio-group">
                        <label className="custom-radio-label">
                          <input
                            type="radio"
                            name="activeStatus"
                            value="true"
                            checked={formData.activeStatus === true}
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
                            checked={formData.activeStatus === false}
                            onChange={handleInputChange}
                            className="custom-radio-input"
                          />
                          Inactive
                        </label>
                      </div>
                    </div>
                  ) : null}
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
                      {formData.id ? "Update" : "Submit"}
                    </button>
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

export default AddTestimonials;
