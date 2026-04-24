import React, { useState, useEffect } from "react";
import { useLocation, useHistory } from "react-router-dom";
import "./AddBlog.scss";

import { useSelector } from "react-redux";
import { addBlog, getAllCategories, getBlogById, uploadBlogImage } from "../../../services/api";
import { MdDeleteForever } from 'react-icons/md';
import Loading from "../../../components/Loading/Loading";

function AddBlog() {
  const history = useHistory();
  const location = useLocation();
  const [categories, setCategories] = useState([]);
  const [errors, setErrors] = useState({});
  const userId = useSelector((state) => state.auth.user.userId);
  const date = new Date().toISOString().split('T')[0];
  const [loading, setLoading] = useState(false);
  const defaultFormData = {
    id: 0,
    userId: userId,
    heading: "",
    activeStatus: true,
    categoryId: 0,
    shortDescription: "",
    description: "",
    createDate: date,
    modifiedDate: date,
    imageUrl: "",
    image: null,
  };

  const [formData, setFormData] = useState(defaultFormData);

  const fetchCategories = async () => {
    try {
      const response = await getAllCategories();
      setCategories(response);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };
  const fetchBlogById = async () => {
    try {
      setLoading(true);
      const response = await getBlogById(location.state.blog.id);
      console.log("ddd", response);
      setFormData({
        id: response.id,
        userId: response.userId,
        heading: response.heading,
        activeStatus: response.activeStatus,
        categoryId: response.categoryId,
        shortDescription: response.shortDescription,
        description: response.description,
        createDate: response.createdDate,
        modifiedDate: date,
        imageUrl: response.imageUrl,
        image: response.image,
      });

    } catch (error) {
      console.error("Error fetching :", error);
    }finally {
      setLoading(false);
  }
  };

  useEffect(() => {
    if (location.state && location.state.blog && location.state.blog.id) {
      fetchBlogById(location.state.blog.id);
    } else {
      setFormData(defaultFormData);

    }
    fetchCategories();
  }, [location.state]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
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
    if (!formData.heading.trim()) formErrors.heading = "Please enter a Heading";
    if (!formData.categoryId)
      formErrors.categoryId = "Please select a Category";
    // Validate Short Description
    if (!formData.shortDescription.trim()) {
      formErrors.shortDescription = "Short description is required";
    } else if (formData.shortDescription.trim().length > 200) {
      formErrors.shortDescription =
        "Short description cannot exceed 200 characters";
    }

    if (!formData.description.trim())
      formErrors.description = "Description is required";
    if (!formData.imageUrl) formErrors.imageUrl = "Image is required";

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };
  const handleSubmit = async (event) => {
    event.preventDefault();

    // Validate the form
    if (!validateForm()) {
      console.log("Form validation failed");
      return;
    }
    console.log(formData);

    // Create a FormData object
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (key === "categoryId") {
        data.append(key, Number(formData[key]));
      } else if (key === "image" && formData.image) {
        data.append("image", formData.image); // Append the image if provided
      } else {
        data.append(key, formData[key]); // Append other fields
      }
    });

    try {
      if (formData.id) {
        // If an ID exists, upload the image
        console.log("Uploading image...");
        await uploadBlogImage(data);
      } else {
        // Otherwise, add a new blog
        console.log("Adding new blog...");
        await addBlog(data);
      }

      console.log("Operation successful");
      history.push("/blog-page"); // Redirect to the blog page
    } catch (error) {
      console.error("Error during form submission:", error);
    }
  };



  const handleCancel = () => {
    history.push("/blog-page");
  };

  return (
    <div className="addblog-page">
      {loading && <Loading />}
      {!loading && (
        <div className="addblog-container box-shadow">
          <div className="addblog-head p-15">
            <h3>{formData.id ? "Edit Blog" : "Add Blog"}</h3>
          </div>
          <div className="education-page-contents">
            <div className="education-page-content">
              <div className="content1-form">
                <div className="content1-form-inputs">
                  <div className="form2">
                    <label>Heading</label>
                    <input
                      className={`content-input ${errors.heading ? "error" : ""}`}
                      type="text"
                      name="heading"
                      maxLength={100}
                      value={formData.heading}
                      onChange={handleInputChange}
                      placeholder="Heading"
                    />
                    {errors.heading && <p className="error">{errors.heading}</p>}
                  </div>

                  <div className="form2">
                    <label>Category</label>
                    <select
                      className={`content-input ${errors.categoryId ? "error" : ""
                        }`}
                      name="categoryId"
                      value={formData.categoryId}
                      onChange={handleInputChange}
                    >
                      <option value="">Select Category</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                    {errors.categoryId && (
                      <p className="error">{errors.categoryId}</p>
                    )}
                  </div>
                </div>
                <div className="content1-form-inputs">
                  <div className="form1">
                    <label>Short Description</label>
                    <textarea
                      className={`content-input ${errors.shortDescription ? "error" : ""
                        }`}
                        maxLength={250}
                      name="shortDescription"
                      rows={2}
                      value={formData.shortDescription}
                      onChange={handleInputChange}
                      placeholder="Short Description"
                    />
                    {errors.shortDescription && (
                      <p className="error">{errors.shortDescription}</p>
                    )}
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
                      {errors.imageUrl && (
                        <p className="error">{errors.imageUrl}</p>
                      )}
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

export default AddBlog;
