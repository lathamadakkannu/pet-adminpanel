import React, { useState, useEffect } from 'react';
import { useLocation, useHistory } from 'react-router-dom';
import './AddAnimal.scss';
import useAxiosInstance from '../../../services/useAxiosInstance';

function AddAnimal() {
    const axiosInstance = useAxiosInstance();
    const location = useLocation();
    const history = useHistory();

    const defaultFormData = {
        id: null,
        title: '',
        description: '',
        shortDescription: "",
        imageUrl: null,
        activeStatus: true,
    };

    const [formData, setFormData] = useState(defaultFormData);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (location.state?.animalApprove) {
            setFormData({
                id: location.state.animalApprove.id,
                title: location.state.animalApprove.firstName,
                shortDescription: location.state.animalApprove.emailId,
                description: '',
                activeStatus: location.state.animalApprove.activeStatus,
            });
        }
    }, [location.state]);


    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };


    const validateForm = () => {
        const formErrors = {};
        if (!formData.title.trim()) formErrors.title = 'Title is required';
        if (!formData.shortDescription.trim()) formErrors.shortDescription = 'Short Description is required';
        if (!formData.description.trim()) formErrors.description = 'Description is required';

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

    const handleCancel = () => history.push('/product-management');

    return (
        <div className="addanimal-page">
            <div className="addanimal-container box-shadow">
                <div className='addanimal-head p-15'>
                    <h2>{formData.id ? 'Edit Animal' : 'Add Animal'}</h2>
                </div>
                <div className='education-page-contents'>
                    <div className='education-page-content'>
                        <form className="content1-form" onSubmit={(e) => e.preventDefault()}>
                            <div className='content1-form-inputs'>
                                <div className="form1">
                                    <label>Select The Animal:</label>
                                    <select
                                        name="title"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.title ? 'error' : ''}`}
                                    >
                                        <option value="">-- Select an Animal --</option>
                                        <option value="Dog">Dog</option>
                                        <option value="Cat">Cat</option>
                                        <option value="Bird">Bird</option>
                                        <option value="Rabbit">Rabbit</option>
                                        <option value="Horse">Horse</option>
                                    </select>
                                    {errors.title && <p className="error">{errors.title}</p>}
                                </div>
                            </div>

                            <div className='content1-form-inputs'>
                                <div className="form2">
                                    <label>Select Breed :</label>
                                    <input
                                        name="shortDescription"
                                        value={formData.shortDescription}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.shortDescription ? 'error' : ''}`}
                                    />
                                    {errors.shortDescription && <p className="error">{errors.shortDescription}</p>}
                                </div>
                                <div className="form2">
                                    <label>Color:</label>
                                    <input
                                        name="title"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.title ? 'error' : ''}`}
                                    />
                                    {errors.title && <p className="error">{errors.title}</p>}
                                </div>
                            </div>
                            <div className='content1-form-inputs'>
                                <div className="form2">
                                    <label>Age:</label>
                                    <input
                                        name="shortDescription"
                                        value={formData.shortDescription}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.shortDescription ? 'error' : ''}`}
                                    />
                                    {errors.shortDescription && <p className="error">{errors.shortDescription}</p>}
                                </div>
                                <div className="form2">
                                    <label>Contact Details:</label>
                                    <input
                                        name="title"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.title ? 'error' : ''}`}
                                    />
                                    {errors.title && <p className="error">{errors.title}</p>}
                                </div>
                            </div>
                            <div className='content1-form-inputs'>
                                <div className="form2">
                                    <label>Price Details:</label>
                                    <input
                                        name="shortDescription"
                                        value={formData.shortDescription}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.shortDescription ? 'error' : ''}`}
                                    />
                                    {errors.shortDescription && <p className="error">{errors.shortDescription}</p>}
                                </div>
                                <div className="form4">
                                    <label>Add Picture And Video<span className='error'>*</span></label>
                                    <div className="image-upload">
                                        <input
                                            className='content-input-img'
                                            type="file"
                                        />
                                    </div>
                                    {errors.imageUrl && <p className="error">{errors.imageUrl}</p>}
                                </div>
                            </div>
                            <div className='content1-form-inputs'>
                                <div className="form1">
                                    <label>Description:</label>
                                    <textarea
                                        name="title"
                                        rows={5}
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        className={`content-input ${errors.title ? 'error' : ''}`}
                                    />
                                    {errors.title && <p className="error">{errors.title}</p>}
                                </div>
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

export default AddAnimal;
