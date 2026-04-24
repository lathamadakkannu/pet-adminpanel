import React, { useState, useEffect } from 'react';
import { useLocation, useHistory } from 'react-router-dom';
import './AddProductApprovel.scss';
import useAxiosInstance from '../../../services/useAxiosInstance';

// import { getAllApprovals, getApprovalById ,updateApprovalList} from '../../../services/api';

function AddproductApprovel() {
    const axiosInstance = useAxiosInstance();
    const location = useLocation();
    const history = useHistory();

    const defaultFormData = {
        productId: 0,
        userId: "",
        userName: "",
        shopName: "",
        productName: "",
        activeStatus: true
      }

    const [formData, setFormData] = useState(defaultFormData);
    const [errors, setErrors] = useState({});

    // useEffect(() => {
    //     if (location.state?.productApprove) {
    //         setFormData({
    //             id: location.state.productApprove.id,
    //             title: location.state.productApprove.firstName,
    //             shortDescription: location.state.productApprove.emailId,
    //             description: '', 
    //             activeStatus: location.state.productApprove.activeStatus,
    //         });
    //     }
    // }, [location.state]);

    useEffect(() => {
        if (location.state?.product) {
            setFormData({ ...location.state.product });
        }
    }, [location.state]);
    

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };


    const validateForm = () => {
        const formErrors = {};
        if (!formData.userName.trim()) formErrors.userName = 'User name is required';
        if (!formData.shopName.trim()) formErrors.shopName = 'Shop Name is required';
        if (!formData.productName.trim()) formErrors.productName = 'Product Name is required';

        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const url = formData.id
            ? `/api/public/subProgram/update/${formData.id}`
            : `/api/public/subProgram/add`;

        try {
            await axiosInstance[formData.id ? 'put' : 'post'](url, formData);
            history.push('/subProgram-page');
        } catch (error) {
            console.error('Error submitting form:', error.response || error.message);
        }
    };

    const handleCancel = () => history.push('/product-approvel');

    return (
        <div className="addproductApprove-page">
            <div className="addproductApprove-container box-shadow">
                <div className='addproductApprove-head p-15'>
                    <h2>{formData.id ? 'Edit Product' : 'Add Product'}</h2>
                </div>
                <div className='education-page-contents'>
                    <div className='education-page-content'>
                        <form className="content1-form" onSubmit={(e) => e.preventDefault()}> 
                            <div className='content1-form-inputs'>
                                <div className="form2">
                                    <label>User Name:</label>
                                    <input
                                        name="title"
                                        value={formData.userName}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.title ? 'error' : ''}`}
                                    />
                                    {errors.title && <p className="error">{errors.title}</p>}
                                </div>
                                <div className="form2">
                                    <label>Shop Name:</label>
                                    <input
                                        name="shortDescription"
                                        value={formData.shortDescription}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.shortDescription ? 'error' : ''}`}
                                    />
                                    {errors.shortDescription && <p className="error">{errors.shortDescription}</p>}
                                </div>
                            </div>
                            <div className='content1-form-inputs'>
                            <div className="form2">
                                    <label>Product Name:</label>
                                    <input
                                        name="shortDescription"
                                        value={formData.shortDescription}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.shortDescription ? 'error' : ''}`}
                                    />
                                    {errors.shortDescription && <p className="error">{errors.shortDescription}</p>}
                                </div>
                                {/* <div className="form2">
                                    <label>Contact:</label>
                                    <input
                                        name="title"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.title ? 'error' : ''}`}
                                    />
                                    {errors.title && <p className="error">{errors.title}</p>}
                                </div> */}
                            </div>
                            <div className="btn-container">
                                <div className="alert-msg">
                                    <p className="error">*</p> is mandatory.
                                </div>
                                <div className='content-btn'>
                                    <button type="button" className="cancel-btn" onClick={handleCancel}>Cancel</button>
                                    <button type="button" className="update-btn" onClick={handleSubmit}>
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

export default AddproductApprovel;
