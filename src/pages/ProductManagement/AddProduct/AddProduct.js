import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useHistory } from 'react-router-dom';
import './AddProduct.scss';
import { useSelector } from 'react-redux';
import { addAccessory, addFood, addMedicine, addPet, getAccessoryById, getAllCategories, getAllDocuments, getAllPositions, getAllProductImages, getAllSubCategoriesById, getFoodById, getMedicineById, getPetById, updateAccessory, updateFood, updateMedicine, updatePet } from '../../../services/api';
import Loading from '../../../components/Loading/Loading';
import { MdDeleteForever } from 'react-icons/md';
import axios, { Axios } from 'axios';
import { API_URL } from '../../../services/useAxiosInstance';

const AddProduct = () => {

    const location = useLocation();
    useEffect(() => {
        if (location.state?.product) {
            setProductData({ ...location.state.product });
        }
    }, [location.state]);

    const history = useHistory();
    const [categoryId, setCategoryId] = useState(0);

    const [categories, setCategories] = useState([]);
    const [subCategories, setSubCategories] = useState([]);
    const userId = useSelector((state) => state.auth.user.userId);
    const [loading, setLoading] = useState(false);
    const [productData, setProductData] = useState([]);

    const [isInsured, setIsInsured] = useState(false)

    const handleCheckboxChange = (e) => {
        setIsInsured(e.target.checked);
        setFormData({ ...formData, isInsured: e.target.checked });
    };
    console.log(productData);
    console.log("fsrwe", categoryId);

    useEffect(() => {
        setLoading(true);
        if (productData) {
            setCategoryId(productData.categoryId);
        }
        setLoading(false);
    }, [productData]);


    useEffect(() => {
        if (!productData) return;
        const fetchData = async () => {
            setLoading(true);
            try {
                let response;
                if (productData.categoryId === 1 || productData.categoryId === 7) {
                    console.log("Fetching data for category 1 (Pet)");
                    response = await getPetById(productData.id);
                    console.log(response);
                } else if (productData.categoryId === 2) {
                    console.log("Fetching data for category 2 (Food)");
                    response = await getFoodById(productData.id);
                } else if (productData.categoryId === 3) {
                    console.log("Fetching data for category 3 (Accessory)");
                    response = await getAccessoryById(productData.id);
                } else if (productData.categoryId === 4) {
                    console.log("Fetching data for category 3 (Accessory)");
                    response = await getMedicineById(productData.id);
                }

                if (response) {
                    console.log("Fetched data:", response);
                    setFormData(response);
                }
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [productData]);


    const defaultFormData = {
        id: 0,
        productId: 0,
        userId: userId,
        categoryId: 0,
        productName: "",
        productStatusId: 1,
        productImageUrl: null,
        productPrice: null,
        returnWithin: null,
        productCreatedDate: new Date().toISOString(),
        productUpdatedDate: new Date().toISOString(),
        brand: "",
        stockQuantity: null,
        size: "",
        color: "",
        minStockLevel: null,
        specifications: "",
        usageInstructions: "",
        careInstructions: "",
        breed: "",
        year: null,
        month: null,
        gender: "",
        weight: null,
        about: "",
        healthInfo: "",
        specialRequirements: "",
        weightUnit: "",
        expiryDate: "",
        ingredients: "",
        nutritionalInfo: "",
        storageInstructions: "",
        feedingGuidelines: "",
        subCategoryId: 0,
        activeStatus: true,
        isTransportAvailable: true,
        isVeterinaryVerified: true,
        veterinaryCertificationUrl: "",
        isInsured: false,
        insuredCertificationUrl: "",
        barCode: "",
        videoUrl: "",
        discount: null,
        petType: "",
        dosageUnit: "",
        dosage: null,
        activeIngredients: "",
        warnings: ""
    };


    const [formData, setFormData] = useState(defaultFormData);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getAllCategories();
                setCategories(response);
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };

        fetchCategories();
    }, []);



    useEffect(() => {
        const fetchsubCategories = async () => {
            if (categoryId) {
                try {
                    const response = await getAllSubCategoriesById(categoryId);
                    setSubCategories(response || []);
                    console.log('Fetched subcategories:', response);
                } catch (error) {
                    console.error('Failed to fetch subcategories:', error);
                    setSubCategories([]);
                }
            } else {
                setSubCategories([]);
            }
        };

        fetchsubCategories();
    }, [categoryId]);



    const handleCategoryChange = (e) => {
        if (!e || !e.target) return;

        const selectedCategoryId = e.target.value;
        setCategoryId(parseInt(selectedCategoryId));
        setFormData(prevState => ({
            ...prevState,
            categoryId: selectedCategoryId,
            subCategoryId: '',
        }));
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));
        setErrors((prevErrors) => {
            const updatedErrors = { ...prevErrors };
            delete updatedErrors[name];
            return updatedErrors;
        });
    };



    useEffect(() => {
        if (formData.categoryId === 1) {
            console.log("Category 1 is selected");
        }
    }, [formData.categoryId]);



    const [productImageList, setProductImageList] = useState([]);
    const [productImageLists, setProductImageLists] = useState([]);
    console.log(productImageLists);
    const [imageFile, setImageFile] = useState(null);
    const [selectedPosition, setSelectedPosition] = useState("");
    const [positions, setPositions] = useState([]);



    useEffect(() => {
        const fetchPositions = async () => {
            try {
                const data = await getAllPositions();
                setPositions(data);
                console.log(data);
            } catch (error) {
                console.error('Error fetching positions:', error);
            }
        };

        fetchPositions();
    }, []);


    const handleAdd = async () => {
        const formErrors = {};
        if (!imageFile) formErrors.image = "Image is required.";
        if (!selectedPosition) formErrors.selectedPosition = "Position is required.";

        setErrors(formErrors);

        if (Object.keys(formErrors).length === 0) {
            try {
                const newImage = {
                    file: imageFile,
                    position: selectedPosition
                };
                setProductImageList([...productImageList, newImage]);
                setImageFile(null);
                setSelectedPosition('');


            } catch (error) {
                console.error("Error adding image:", error);
            }
        }
    };

    const handleRemoveImage = (index) => {
        const updatedImages = productImageList.filter((_, idx) => idx !== index);
        setProductImageList(updatedImages);
    };
    console.log(productImageList);


    const handleProductImageUpload = async (productId) => {
        console.log(productId, productImageList);
        setLoading(true);
        try {
            const uploadPromises = productImageList.map(async (imageData) => {
                const formData = new FormData();
                formData.append("file", imageData.file);
                const positionId = parseInt(imageData.position);
                console.log(positionId, productId, imageData.file);

                await axios.post(
                    `${API_URL}/api/public/productImages/upload?productId=${productId}&positionId=${positionId}`,
                    formData,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                        },
                    }
                );
            });

            await Promise.all(uploadPromises);

        } catch (error) {
            console.error("Error during upload process:", error);
        } finally {
            setLoading(false);
        }
    };


    const fetchImages = async () => {
        setLoading(true);
        try {
            const response = await getAllProductImages(formData.productId);
            const fetchedImages = response.map((image) => ({
                ...image,
                selected: false,
            }));
            setProductImageLists(fetchedImages);
        } catch (err) {
            console.error("Error fetching images:", err);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        if (formData.productId) {
            fetchImages();
        }
    }, [formData.productId]);



    const handleDeleteImage = async (productId, positionId) => {
        try {
            setLoading(true);
            await axios.delete(`${API_URL}/api/public/productImages/delete/${productId}?positionId=${positionId}`);

            fetchImages(productId);
        } catch (error) {
            console.error("Error deleting image:", error);
        } finally {
            setLoading(false);
        }
    };

    const [documentImageList, setDocumentImageList] = useState([]);
    const [documentImageLists, setDocumentImageLists] = useState([]);
    const [documentFile, setDocumentFile] = useState(null);
    const [selectedDocument, setSelectedDocument] = useState("");
    const [documents, setDocuments] = useState([]);


    useEffect(() => {
        const fetchDocuments = async () => {
            try {
                const data = await getAllDocuments();
                setDocuments(data);
                console.log(data);
            } catch (error) {
                console.error('Error fetching positions:', error);
            }
        };

        fetchDocuments();
    }, []);



    const handleAddDocument = async () => {
        const formErrors = {};
        if (!documentFile) formErrors.images = "Image is required.";
        if (!selectedDocument) formErrors.selectedDocument = "Document is required.";

        setErrors(formErrors);

        if (Object.keys(formErrors).length === 0) {
            try {
                const newImages = {
                    file: documentFile,
                    document: selectedDocument
                };
                setDocumentImageList([...documentImageList, newImages]);
                setDocumentFile(null);
                setSelectedDocument('');


            } catch (error) {
                console.error("Error adding image:", error);
            }
        }
    };


    const handleRemoveDocument = (index) => {
        const updatedImagess = documentImageList.filter((_, idx) => idx !== index);
        setDocumentImageList(updatedImagess);
    };
    console.log(documentImageList);


    const handleDocumentUpload = async (productId) => {
        console.log(productId, documentImageList);
        setLoading(true);
        try {
            const uploadPromisess = documentImageList.map(async (imageDatas) => {
                const formDatas = new FormData();
                formDatas.append("file", imageDatas.file);
                const documentId = parseInt(imageDatas.document);
                console.log(documentId, productId, imageDatas.file);

                await axios.post(
                    `${API_URL}/api/public/resource/certification/upload/${productId}/${documentId}`,
                    formDatas,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                        },
                    }
                );
            });

            await Promise.all(uploadPromisess);

        } catch (error) {
            console.error("Error during upload process:", error);
        } finally {
            setLoading(false);
        }
    };


    const fetchDocuments = async () => {
        setLoading(true);
        try {
            const url = `${API_URL}/api/public/resource/certification/getAll?productId=${formData.productId}`;
            console.log("API URL:", url);

            const response = await axios.get(url);
            console.log("API Response:", response);

            if (response.status === 200 && response.data) {
                const fetchedImages = response.data.map((image) => ({
                    ...image,
                    selecteds: false,
                }));
                setDocumentImageLists(fetchedImages);
                console.log("Fetched Images:", fetchedImages);
            } else {
                console.error("Unexpected response:", response);
            }
        } catch (err) {
            console.error("Error fetching images:", err.message);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        if (formData.productId) {
            console.log("Fetching documents for productId:", formData.productId);
            fetchDocuments();
        } else {
            console.warn("Invalid productId:", formData.productId);
        }
    }, [formData.productId]);




    const handleDeleteDocument = async (productId, documentId) => {
        try {
            setLoading(true);
            await axios.delete(`${API_URL}/api/public/resource/certification/delete?productId=${productId}&documentId=${documentId}`);

            fetchDocuments(productId);
        } catch (error) {
            console.error("Error deleting image:", error);
        } finally {
            setLoading(false);
        }
    };


    const validateForm = () => {
        const formErrors = {};

        if (!formData.categoryId) formErrors.categoryId = 'Category is required';
        if (!formData.subCategoryId) formErrors.subCategoryId = 'Sub Category is required';


        // Validate Product Name
        if (!(formData.productName || '').trim()) {
            formErrors.productName = 'Product Name is required';
        } else if (formData.productName.trim().length > 40) {
            formErrors.productName = 'Product Name cannot exceed 40 characters';
        }


        if (!formData.productPrice) {
            formErrors.productPrice = "Price is required.";
        } else if (isNaN(formData.productPrice) || formData.productPrice <= 0 || formData.productPrice > 1000000) {
            formErrors.productPrice = "Price must be a number between 0 and 1,000,000.";
        }

        // Validate Stock Quantity
        if (!formData.stockQuantity?.toString().trim()) {
            formErrors.stockQuantity = "Stock Quantity is required.";
        } else if (!/^\d+$/.test(formData.stockQuantity)) {
            formErrors.stockQuantity = "Stock Quantity must be a positive integer.";
        } else if (parseInt(formData.stockQuantity, 10) === 0) {
            formErrors.stockQuantity = "Stock Quantity cannot be 0.";
        }

        // Validate Minimum Stock Level
        if (!formData.minStockLevel?.toString().trim()) {
            formErrors.minStockLevel = "Minimum Stock Level is required.";
        } else if (!/^\d+$/.test(formData.minStockLevel)) {
            formErrors.minStockLevel = "Minimum Stock Level must be a positive integer.";
        } else if (parseInt(formData.minStockLevel, 10) === 0) {
            formErrors.minStockLevel = "Minimum Stock Level cannot be 0.";
        }



        if (!formData.discount && formData.discount !== 0) {
            formErrors.discount = "Discount is required.";
        } else if (isNaN(formData.discount) || formData.discount < 0 || formData.discount > 100) {
            formErrors.discount = "Discount must be a number between 0 and 100.";
        }


        if (formData.returnWithin === null || formData.returnWithin === undefined || formData.returnWithin === "") {
            formErrors.returnWithin = "Return Within Level is required.";
        }


        if (!formData.videoUrl) {
            formErrors.videoUrl = "Video Url is required.";
        }

        if (!formData.barCode) {
            formErrors.barCode = "barCode is required.";
        }


        switch (parseInt(formData.categoryId, 10)) {
            case 1: 
            case 7: // Pets

                if (!formData.breed) {
                    formErrors.breed = "Breed is required.";
                } else if (!/^[a-zA-Z\s]{2,50}$/.test(formData.breed)) {
                    formErrors.breed = "Breed must be between 2 and 50 alphabetic characters.";
                }

                if (!formData.gender) {
                    formErrors.gender = "Gender is required.";
                } else if (!["Male", "Female"].includes(formData.gender)) {
                    formErrors.gender = "Invalid gender selected.";
                }

                if (!formData.weight) {
                    formErrors.weight = "Weight is required.";
                } else if (!/^\d+(\.\d+)?$/.test(formData.weight) || formData.weight <= 0 || formData.weight > 1000) {
                    formErrors.weight = "Weight must be a positive number between 0 and 1000.";
                }

                if (!formData.color) {
                    formErrors.color = "Color is required.";
                } else if (!/^[a-zA-Z\s]{2,30}$/.test(formData.color)) {
                    formErrors.color = "Color must be between 2 and 30 alphabetic characters.";
                }

                if (formData.year == null) {
                    formErrors.year = "Year is required.";
                }

                if (formData.month == null) {
                    formErrors.month = "Age is required.";
                }


                if (!formData.healthInfo || !formData.healthInfo.trim()) {
                    formErrors.healthInfo = "Health Info is required.";
                } else if (formData.healthInfo.length > 200) {
                    formErrors.healthInfo = "Health Info must not exceed 200 characters.";
                }


                if (!formData.specialRequirements || !formData.specialRequirements.trim()) {
                    formErrors.specialRequirements = "Special Requirements are required.";
                } else if (formData.specialRequirements.length > 300) {
                    formErrors.specialRequirements = "Special Requirements must not exceed 300 characters.";
                }


                if (!formData.careInstructions) {
                    formErrors.careInstructions = "Care Instructions are required.";
                } else if (formData.careInstructions.length > 500) {
                    formErrors.careInstructions = "Care Instructions must not exceed 500 characters.";
                }

                if (!formData.about) {
                    formErrors.about = "About is required.";
                } else if (formData.about.length > 1000) {
                    formErrors.about = "About must not exceed 1000 characters.";
                }

                break;

            case 2: // Food
                if (!formData.brand.trim()) {
                    formErrors.brand = "Brand name is required.";
                } else if (!/^[a-zA-Z0-9 ]+$/.test(formData.brand)) {
                    formErrors.brand = "Brand name should only contain letters, numbers, and spaces.";
                }

                if (!formData.weight) {
                    formErrors.weight = "Weight is required.";
                } else if (!/^\d+(\.\d+)?$/.test(formData.weight) || formData.weight <= 0 || formData.weight > 1000) {
                    formErrors.weight = "Weight must be a positive number between 0 and 1000.";
                }

                if (!formData.weightUnit.trim()) {
                    formErrors.weightUnit = "Weight unit is required.";
                } else if (!/^[a-zA-Z]+$/.test(formData.weightUnit)) {
                    formErrors.weightUnit = "Weight unit should only contain letters.";
                }

                if (!formData.expiryDate) {
                    formErrors.expiryDate = "Expiry date is required.";
                } else if (new Date(formData.expiryDate) < new Date()) {
                    formErrors.expiryDate = "Expiry date cannot be in the past.";
                }

                if (!formData.ingredients.trim()) {
                    formErrors.ingredients = "Ingredients are required.";
                }

                if (!formData.nutritionalInfo.trim()) {
                    formErrors.nutritionalInfo = "Nutritional info is required.";
                }

                if (!formData.storageInstructions.trim()) {
                    formErrors.storageInstructions = "Storage instructions are required.";
                }
                if (!formData.feedingGuidelines.trim()) {
                    formErrors.feedingGuidelines = "Feeding guidelines are required.";
                }
                break;

            case 3: // Accessories

                if (!formData.brand.trim()) {
                    formErrors.brand = "Brand name is required.";
                } else if (!/^[a-zA-Z0-9 ]+$/.test(formData.brand)) {
                    formErrors.brand = "Brand name should only contain letters, numbers, and spaces.";
                }

                if (!formData.color) {
                    formErrors.color = "Color is required.";
                } else if (!/^[a-zA-Z\s]{2,30}$/.test(formData.color)) {
                    formErrors.color = "Color must be between 2 and 30 alphabetic characters.";
                }

                if (!formData.careInstructions.trim()) {
                    formErrors.careInstructions = "Care Instructions are required.";
                } else if (formData.careInstructions.length > 500) {
                    formErrors.careInstructions = "Care Instructions must not exceed 500 characters.";
                }

                if (!formData.usageInstructions.trim()) {
                    formErrors.usageInstructions = "Usage Instructions are required.";
                }

                if (!formData.size.trim()) {
                    formErrors.size = "Product Size is required.";
                }
                if (!formData.specifications.trim()) {
                    formErrors.specifications = "Product Specifications are required.";
                }

                break;

            case 4: // Medicins

                if (!formData.brand.trim()) {
                    formErrors.brand = "Brand name is required.";
                } else if (!/^[a-zA-Z0-9 ]+$/.test(formData.brand)) {
                    formErrors.brand = "Brand name should only contain letters, numbers, and spaces.";
                }

                if (!formData.petType) {
                    formErrors.petType = "petType is required.";
                }

                if (!formData.activeIngredients.trim()) {
                    formErrors.activeIngredients = "Active Ingredients are required.";
                } else if (formData.activeIngredients.length > 500) {
                    formErrors.activeIngredients = "Active Ingredients must not exceed 500 characters.";
                }

                if (!formData.usageInstructions.trim()) {
                    formErrors.usageInstructions = "Usage Instructions are required.";
                }

                if (!formData.dosage) {
                    formErrors.dosage = "Dosage is required.";
                }

                if (!formData.dosageUnit.trim()) {
                    formErrors.dosageUnit = "Dosage Unit is required.";
                }

                if (!formData.warnings) {
                    formErrors.warnings = "Warnings are required.";
                }

                if (!formData.storageInstructions.trim()) {
                    formErrors.storageInstructions = "Storage instructions are required.";
                }

                if (!formData.expiryDate) {
                    formErrors.expiryDate = "Expiry date is required.";
                } else if (new Date(formData.expiryDate) < new Date()) {
                    formErrors.expiryDate = "Expiry date cannot be in the past.";
                }

                break;

            default:
                formErrors.categoryId = 'Invalid category selected';
                break;
        }

        setErrors(formErrors);
        return formErrors;
    };


    console.log(formData.categoryId);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const errors = validateForm();
        if (Object.keys(errors).length > 0) {
            setLoading(false);
            return;
        }

        if (!formData || typeof formData.categoryId === 'undefined') {
            console.error("Invalid formData or categoryId");
            setLoading(false);
            return;
        }

        let dataToSend = {
            id: parseInt(formData.id),
            productId: parseInt(formData.productId),
            productName: formData.productName,
            productImageUrl: formData.productImageUrl,
            productPrice: parseFloat(formData.productPrice),
            activeStatus: formData.activeStatus,
            returnWithin: parseInt(formData.returnWithin),
            productCreatedDate: formData.productCreatedDate,
            productUpdatedDate: new Date().toISOString(),
            categoryId: parseInt(formData.categoryId),
            userId: formData.userId,
            subCategoryId: parseInt(formData.subCategoryId),
            productStatusId: parseInt(formData.productStatusId),
            videoUrl: formData.videoUrl,
            barCode: parseInt(formData.barCode),
        };

        switch (parseInt(formData.categoryId, 10)) {
            case 1: 
            case 7: // Pets
            // Pets
                dataToSend = {
                    ...dataToSend,
                    breed: formData.breed,
                    year: parseInt(formData.year),
                    month: parseInt(formData.month),
                    gender: formData.gender,
                    color: formData.color,
                    weight: formData.weight,
                    about: formData.about,
                    healthInfo: formData.healthInfo,
                    careInstructions: formData.careInstructions,
                    specialRequirements: formData.specialRequirements,
                    minStockLevel: parseInt(formData.minStockLevel),
                    stockQuantity: parseInt(formData.stockQuantity),
                    discount: formData.discount,
                    isTransportAvailable: formData.isTransportAvailable,
                    isVeterinaryVerified: formData.isVeterinaryVerified,
                    veterinaryCertificationUrl: formData.veterinaryCertificationUrl,
                    isInsured: formData.isInsured,
                    insuredCertificationUrl: formData.insuredCertificationUrl,

                };
                break;
            case 2: // Food
                dataToSend = {
                    ...dataToSend,
                    brand: formData.brand,
                    minStockLevel: parseInt(formData.minStockLevel),
                    stockQuantity: parseInt(formData.stockQuantity),
                    discount: formData.discount,
                    weightUnit: formData.weightUnit,
                    weight: parseFloat(formData.weight),
                    expiryDate: formData.expiryDate,
                    ingredients: formData.ingredients,
                    nutritionalInfo: formData.nutritionalInfo,
                    storageInstructions: formData.storageInstructions,
                    feedingGuidelines: formData.feedingGuidelines,
                };
                break;
            case 3: // Accessories
                dataToSend = {
                    ...dataToSend,
                    brand: formData.brand,
                    size: formData.size,
                    color: formData.color,
                    specifications: formData.specifications,
                    usageInstructions: formData.usageInstructions,
                    careInstructions: formData.careInstructions,
                    minStockLevel: parseInt(formData.minStockLevel),
                    stockQuantity: parseInt(formData.stockQuantity),
                    discount: formData.discount,
                };
                break;

            case 4: // Medicine
                dataToSend = {
                    ...dataToSend,
                    brand: formData.brand,
                    petType: formData.petType,
                    warnings: formData.warnings,
                    activeIngredients: formData.activeIngredients,
                    usageInstructions: formData.usageInstructions,
                    storageInstructions: formData.storageInstructions,
                    minStockLevel: parseInt(formData.minStockLevel),
                    stockQuantity: parseInt(formData.stockQuantity),
                    discount: parseInt(formData.discount),
                    dosageUnit: formData.dosageUnit,
                    dosage: parseInt(formData.dosage),
                    expiryDate: formData.expiryDate,
                };
                break;

            default:
                console.error("Invalid categoryId");
                setLoading(false);
                return;
        }

        console.log(dataToSend);

        try {
            let response;
            if (formData.id === 0) {
                switch (parseInt(dataToSend.categoryId, 10)) {
                    case 1:
                        case 7:
                        response = await addPet(dataToSend);
                        console.log("succcect pet add", response);
                        break;
                    case 2:
                        response = await addFood(dataToSend);
                        console.log("succcect food add", response);
                        break;
                    case 3:
                        response = await addAccessory(dataToSend);
                        console.log("succcect accessory add", response);
                        break;
                    case 4:
                        response = await addMedicine(dataToSend);
                        console.log("succcect Medicine add", response);
                        break;
                    default:
                        console.error("Invalid categoryId for adding");
                        setLoading(false);
                        return;
                }
            } else {
                switch (parseInt(dataToSend.categoryId, 10)) {
                    case 1:
                        case 7:
                        response = await updatePet(formData.productId, dataToSend);
                        console.log("succcect pet update", response);
                        break;
                    case 2:
                        response = await updateFood(formData.productId, dataToSend);
                        console.log("succcect foot update", response);
                        break;
                    case 3:
                        response = await updateAccessory(formData.productId, dataToSend);
                        console.log("succcect accessory update", response);
                        break;
                    case 4:
                        response = await updateMedicine(formData.productId, dataToSend);
                        console.log("succcect Medicine update", response);
                        break;
                    default:
                        console.error("Invalid categoryId for updating");
                        setLoading(false);
                        return;
                }
            }
            const newProductId = response?.productId || formData.productId;
            if (newProductId) {
                try {
                    await handleProductImageUpload(newProductId);
                    await handleDocumentUpload(newProductId);
                    console.log("st");

                } catch (error) {
                    console.error("Error during upload process:", error);
                }
            }

            history.push("/product-management");
        } catch (error) {
            console.error("Error submitting form:", error.response?.data || error.message);
        } finally {
            setLoading(false);
        }
    };


    const handleCancel = () => {
        history.push("/product-management");
    };


    return (
        <div className="addproduct-page">
            {loading && <Loading />}

            {!loading && (
                <>
                    <div className="addproduct-container box-shadow">
                        <div className='addproduct-head p-15'>
                            <h2>{formData.productId ? 'Edit Product' : 'Add Product'}</h2>
                        </div>

                        <div className='education-page-contents '>
                            <div className='education-page-content'>
                                <form className="content1-form" onSubmit={(e) => e.preventDefault()}>
                                    <div className='content1-form-inputs'>
                                        <div className="form1">
                                            <label>Name: <span className="error">*</span></label>
                                            <input
                                                name="productName"
                                                value={formData.productName}
                                                onChange={handleInputChange}
                                                className={`content-input ${errors.productName ? 'error' : ''}`}
                                            />
                                            {errors.productName && <p className="error">{errors.productName}</p>}
                                        </div>
                                    </div>
                                    <div className="content1-form-inputs">
                                        <div className="form2">
                                            <label>
                                                Category:<span className="error">*</span>
                                            </label>
                                            <select
                                                className={`content-input ${errors.categoryId ? 'error' : ''}`}
                                                name="category"
                                                value={formData.categoryId}
                                                onChange={handleCategoryChange}
                                            >
                                                <option value="">Select a category</option>
                                                {categories.map((category) => (
                                                    <option key={category.id} value={category.id}>
                                                        {category.name}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.categoryId && <p className="error">{errors.categoryId}</p>}
                                        </div>

                                        <div className="form2">
                                            <label>SubCategory: <span className="error">*</span></label>
                                            <select
                                                name="subCategoryId"
                                                value={formData.subCategoryId}
                                                onChange={handleInputChange}
                                                className={`content-input ${errors.subCategoryId ? 'error' : ''}`}
                                                disabled={!formData.categoryId}
                                            >
                                                <option value="">Select a subcategory</option>
                                                {subCategories.map((subCategory) => (
                                                    <option key={subCategory.id} value={subCategory.id}>
                                                        {subCategory.name}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.subCategoryId && <p className="error">{errors.subCategoryId}</p>}
                                        </div>
                                    </div>

                                    {!formData.categoryId && (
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
                                    )}
                                </form>
                            </div>


                        </div>
                    </div>

                    {(categoryId === 1 || categoryId === 7) && (
                        <div className="addproduct-container1 box-shadow">
                            <div className='education-page-contents'>
                                <div className='education-page-content'>
                                    <form className="content1-form" onSubmit={(e) => e.preventDefault()}>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Breed : <span className="error">*</span></label>
                                                <input
                                                    name="breed"
                                                    value={formData.breed}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.breed ? 'error' : ''}`}
                                                />
                                                {errors.breed && <p className="error">{errors.breed}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>Gender:<span className="error">*</span></label>
                                                <select
                                                    name="gender"
                                                    value={formData.gender}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.gender ? 'error' : ''}`}
                                                >
                                                    <option value="">Select Gender</option>
                                                    <option value="Male">Male</option>
                                                    <option value="Female">Female</option>
                                                </select>
                                                {errors.gender && <p className="error">{errors.gender}</p>}
                                            </div>
                                        </div>

                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>
                                                    Weight:<span className="error">*</span>
                                                </label>
                                                <input
                                                    name="weight"
                                                    value={formData.weight}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }

                                                        handleInputChange({ target: { name: 'weight', value } });
                                                    }}
                                                    className={`content-input ${errors.weight ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only)"
                                                />
                                                {errors.weight && <p className="error">{errors.weight}</p>}
                                            </div>


                                            <div className="form2">
                                                <label>Color:<span className="error">*</span></label>
                                                <input
                                                    name="color"
                                                    value={formData.color}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.color ? 'error' : ''}`}
                                                />
                                                {errors.color && <p className="error">{errors.color}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Age:<span className="error">*</span></label>
                                                <div className="age-selector">
                                                    <select
                                                        name="year"
                                                        value={formData.year}
                                                        onChange={handleInputChange}
                                                        className={`content-input ${errors.year ? 'error' : ''}`}
                                                    >
                                                        <option value="">Select Years</option>
                                                        {Array.from({ length: 100 }).map((_, year) => (
                                                            <option key={year} value={year}>
                                                                {year}
                                                            </option>
                                                        ))}
                                                        {errors.year && <p className="error">{errors.year}</p>}
                                                    </select>
                                                    <select
                                                        name="month"
                                                        value={formData.month}
                                                        onChange={handleInputChange}
                                                        className={`content-input ${errors.month ? 'error' : ''}`}
                                                    >
                                                        <option value="">Select Months</option>
                                                        {Array.from({ length: 12 }).map((_, month) => (
                                                            <option key={month} value={month}>
                                                                {month}
                                                            </option>
                                                        ))}
                                                        {errors.month && <p className="error">{errors.month}</p>}
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="form2">
                                                <label>Health Info:<span className="error">*</span></label>
                                                <input
                                                    name="healthInfo"
                                                    value={formData.healthInfo}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.healthInfo ? 'error' : ''}`}
                                                />
                                                {errors.healthInfo && <p className="error">{errors.healthInfo}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>
                                                    Stock Quantity:<span className="error">*</span>
                                                </label>
                                                <input
                                                    name="stockQuantity"
                                                    value={formData.stockQuantity}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }
                                                        handleInputChange({ target: { name: 'stockQuantity', value } });
                                                    }}
                                                    className={`content-input ${errors.stockQuantity ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only)"
                                                />
                                                {errors.stockQuantity && <p className="error">{errors.stockQuantity}</p>}
                                            </div>

                                            <div className="form2">
                                                <label>
                                                    MinStock Level:<span className="error">*</span>
                                                </label>
                                                <input
                                                    name="minStockLevel"
                                                    value={formData.minStockLevel}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }

                                                        handleInputChange({ target: { name: 'minStockLevel', value } });
                                                    }}
                                                    className={`content-input ${errors.minStockLevel ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only)"
                                                />
                                                {errors.minStockLevel && <p className="error">{errors.minStockLevel}</p>}
                                            </div>


                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Price :<span className="error">*</span></label>
                                                <input
                                                    name="productPrice"
                                                    value={formData.productPrice}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }

                                                        handleInputChange({ target: { name: 'productPrice', value } });
                                                    }}
                                                    className={`content-input ${errors.productPrice ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only)"
                                                />
                                                {errors.productPrice && <p className="error">{errors.productPrice}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>Discount % <span className="error">*</span> </label>
                                                <input
                                                    name="discount"
                                                    value={formData.discount}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }

                                                        handleInputChange({ target: { name: 'discount', value } });
                                                    }}
                                                    className={`content-input ${errors.discount ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only) % value add automatic"
                                                />
                                                {errors.discount && <p className="error">{errors.discount}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Special Requirements <span className="error">*</span><span className="error">*</span></label>
                                                <input
                                                    name="specialRequirements"
                                                    value={formData.specialRequirements}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.specialRequirements ? 'error' : ''}`}
                                                />
                                                {errors.specialRequirements && <p className="error">{errors.specialRequirements}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>Return Within <span className="error">*</span><span className="error">*</span></label>
                                                <input
                                                    name="returnWithin"
                                                    type='number'
                                                    value={formData.returnWithin}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.returnWithin ? 'error' : ''}`}
                                                />
                                                {errors.returnWithin && <p className="error">{errors.returnWithin}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Video Url <span className="error">*</span><span className="error">*</span></label>
                                                <input
                                                    name="videoUrl"
                                                    value={formData.videoUrl}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.videoUrl ? 'error' : ''}`}
                                                />
                                                {errors.videoUrl && <p className="error">{errors.videoUrl}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>BarCode:<span className="error">*</span></label>
                                                <input
                                                    name="barCode"
                                                    value={formData.barCode}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.barCode ? 'error' : ''}`}
                                                />
                                                {errors.barCode && <p className="error">{errors.barCode}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Care Instructions <span className="error">*</span></label>
                                                <textarea
                                                    name="careInstructions"
                                                    rows={3}
                                                    value={formData.careInstructions}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.careInstructions ? 'error' : ''}`}
                                                />
                                                {errors.careInstructions && <p className="error">{errors.careInstructions}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>About <span className="error">*</span></label>
                                                <textarea
                                                    name="about"
                                                    rows={3}
                                                    value={formData.about}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.about ? 'error' : ''}`}
                                                />
                                                {errors.about && <p className="error">{errors.about}</p>}
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    )}


                    {categoryId === 2 && (
                        <div className="addproduct-container1 box-shadow">
                            <div className='education-page-contents'>
                                <div className='education-page-content'>
                                    <form className="content1-form" onSubmit={(e) => e.preventDefault()}>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Brand Name:<span className="error">*</span></label>
                                                <input
                                                    name="brand"
                                                    value={formData.brand}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.brand ? 'error' : ''}`}
                                                />
                                                {errors.brand && <p className="error">{errors.brand}</p>}
                                            </div>

                                            <div className="form2">
                                                <label>Video Url:<span className="error">*</span></label>
                                                <input
                                                    name="videoUrl"
                                                    value={formData.videoUrl}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.videoUrl ? 'error' : ''}`}
                                                />
                                                {errors.videoUrl && <p className="error">{errors.videoUrl}</p>}
                                            </div>

                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Nutritional Info: <span className="error">*</span></label>
                                                <input
                                                    name="nutritionalInfo"
                                                    value={formData.nutritionalInfo}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.nutritionalInfo ? 'error' : ''}`}
                                                />
                                                {errors.nutritionalInfo && <p className="error">{errors.nutritionalInfo}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>Ingredients:<span className="error">*</span></label>
                                                <input
                                                    name="ingredients"
                                                    value={formData.ingredients}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.ingredients ? 'error' : ''}`}
                                                />
                                                {errors.ingredients && <p className="error">{errors.ingredients}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>

                                            <div className="form2">
                                                <label>
                                                    Weight:<span className="error">*</span>
                                                </label>
                                                <input
                                                    name="weight"
                                                    value={formData.weight}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }

                                                        handleInputChange({ target: { name: 'weight', value } });
                                                    }}
                                                    className={`content-input ${errors.weight ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only)"
                                                />
                                                {errors.weight && <p className="error">{errors.weight}</p>}
                                            </div>

                                            <div className="form2">
                                                <label>Weight Unit:<span className="error">*</span></label>
                                                <input
                                                    name="weightUnit"
                                                    value={formData.weightUnit}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.weightUnit ? 'error' : ''}`}
                                                />
                                                {errors.weightUnit && <p className="error">{errors.weightUnit}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>
                                                    Stock Quantity:<span className="error">*</span>
                                                </label>
                                                <input
                                                    name="stockQuantity"
                                                    value={formData.stockQuantity}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }
                                                        handleInputChange({ target: { name: 'stockQuantity', value } });
                                                    }}
                                                    className={`content-input ${errors.stockQuantity ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only)"
                                                />
                                                {errors.stockQuantity && <p className="error">{errors.stockQuantity}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>
                                                    MinStock Level:<span className="error">*</span>
                                                </label>
                                                <input
                                                    name="minStockLevel"
                                                    value={formData.minStockLevel}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }

                                                        handleInputChange({ target: { name: 'minStockLevel', value } });
                                                    }}
                                                    className={`content-input ${errors.minStockLevel ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only)"
                                                />
                                                {errors.minStockLevel && <p className="error">{errors.minStockLevel}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>

                                            <div className="form2">
                                                <label>Product Price:<span className="error">*</span></label>
                                                <input
                                                    name="productPrice"
                                                    value={formData.productPrice}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }

                                                        handleInputChange({ target: { name: 'productPrice', value } });
                                                    }}
                                                    className={`content-input ${errors.productPrice ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only)"
                                                />
                                                {errors.productPrice && <p className="error">{errors.productPrice}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>Discount %: <span className="error">*</span></label>
                                                <input
                                                    name="discount"
                                                    value={formData.discount}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }

                                                        handleInputChange({ target: { name: 'discount', value } });
                                                    }}
                                                    className={`content-input ${errors.discount ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only) % value add automatic"
                                                />
                                                {errors.discount && <p className="error">{errors.discount}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Feeding Guidelines: <span className="error">*</span></label>
                                                <textarea
                                                    name="feedingGuidelines"
                                                    value={formData.feedingGuidelines}
                                                    rows={3}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.feedingGuidelines ? 'error' : ''}`}
                                                />
                                                {errors.feedingGuidelines && <p className="error">{errors.feedingGuidelines}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>Storage Instructions: <span className="error">*</span></label>
                                                <textarea
                                                    name="storageInstructions"
                                                    value={formData.storageInstructions}
                                                    rows={3}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.storageInstructions ? 'error' : ''}`}
                                                />
                                                {errors.storageInstructions && <p className="error">{errors.storageInstructions}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Expiry Date:<span className="error">*</span></label>
                                                <input
                                                    type="date"
                                                    name="expiryDate"
                                                    value={formData.expiryDate}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.expiryDate ? 'error' : ''}`}
                                                />
                                                {errors.expiryDate && <p className="error">{errors.expiryDate}</p>}
                                            </div>

                                            <div className="form2">
                                                <label>Return Within:<span className="error">*</span></label>
                                                <input
                                                    name="returnWithin"
                                                    type='number'
                                                    value={formData.returnWithin}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.returnWithin ? 'error' : ''}`}
                                                />
                                                {errors.returnWithin && <p className="error">{errors.returnWithin}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>BarCode:<span className="error">*</span></label>
                                                <input
                                                    name="barCode"
                                                    value={formData.barCode}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.barCode ? 'error' : ''}`}
                                                />
                                                {errors.barCode && <p className="error">{errors.barCode}</p>}
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    )}


                    {categoryId === 3 && (
                        <div className="addproduct-container1 box-shadow">
                            <div className='education-page-contents'>
                                <div className='education-page-content'>
                                    <form className="content1-form" onSubmit={(e) => e.preventDefault()}>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Brand Name:<span className="error">*</span></label>
                                                <input
                                                    name="brand"
                                                    value={formData.brand}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.brand ? 'error' : ''}`}
                                                />
                                                {errors.brand && <p className="error">{errors.brand}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>Product Color:<span className="error">*</span></label>
                                                <input
                                                    name="color"
                                                    value={formData.color}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.color ? 'error' : ''}`}
                                                />
                                                {errors.color && <p className="error">{errors.color}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Product Size:<span className="error">*</span></label>
                                                <input
                                                    name="size"
                                                    value={formData.size}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.size ? 'error' : ''}`}
                                                />
                                                {errors.size && <p className="error">{errors.size}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>Return Within:<span className="error">*</span></label>
                                                <input
                                                    name="returnWithin"
                                                    type='number'
                                                    value={formData.returnWithin}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.returnWithin ? 'error' : ''}`}
                                                />
                                                {errors.returnWithin && <p className="error">{errors.returnWithin}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form1">
                                                <label>Product Specifications:<span className="error">*</span></label>
                                                <textarea
                                                    name="specifications"
                                                    value={formData.specifications}
                                                    rows={3}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.specifications ? 'error' : ''}`}
                                                />
                                                {errors.specifications && <p className="error">{errors.specifications}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Usage Instructions: <span className="error">*</span></label>
                                                <textarea
                                                    name="usageInstructions"
                                                    value={formData.usageInstructions}
                                                    rows={3}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.usageInstructions ? 'error' : ''}`}
                                                />
                                                {errors.usageInstructions && <p className="error">{errors.usageInstructions}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>Care Instructions: <span className="error">*</span></label>
                                                <textarea
                                                    name="careInstructions"
                                                    value={formData.careInstructions}
                                                    rows={3}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.careInstructions ? 'error' : ''}`}
                                                />
                                                {errors.careInstructions && <p className="error">{errors.careInstructions}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>
                                                    Stock Quantity:<span className="error">*</span>
                                                </label>
                                                <input
                                                    name="stockQuantity"
                                                    value={formData.stockQuantity}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }
                                                        handleInputChange({ target: { name: 'stockQuantity', value } });
                                                    }}
                                                    className={`content-input ${errors.stockQuantity ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only)"
                                                />
                                                {errors.stockQuantity && <p className="error">{errors.stockQuantity}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>
                                                    MinStock Level:<span className="error">*</span>
                                                </label>
                                                <input
                                                    name="minStockLevel"
                                                    value={formData.minStockLevel}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }

                                                        handleInputChange({ target: { name: 'minStockLevel', value } });
                                                    }}
                                                    className={`content-input ${errors.minStockLevel ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only)"
                                                />
                                                {errors.minStockLevel && <p className="error">{errors.minStockLevel}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Price Details:<span className="error">*</span></label>
                                                <input
                                                    name="productPrice"
                                                    value={formData.productPrice}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }

                                                        handleInputChange({ target: { name: 'productPrice', value } });
                                                    }}
                                                    className={`content-input ${errors.productPrice ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only)"
                                                />
                                                {errors.productPrice && <p className="error">{errors.productPrice}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>Discount %: <span className="error">*</span></label>
                                                <input
                                                    name="discount"
                                                    value={formData.discount}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }

                                                        handleInputChange({ target: { name: 'discount', value } });
                                                    }}
                                                    className={`content-input ${errors.discount ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only) % value add automatic"
                                                />
                                                {errors.discount && <p className="error">{errors.discount}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Video Url:<span className="error">*</span></label>
                                                <input
                                                    name="videoUrl"
                                                    value={formData.videoUrl}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.videoUrl ? 'error' : ''}`}
                                                />
                                                {errors.videoUrl && <p className="error">{errors.videoUrl}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>BarCode:<span className="error">*</span></label>
                                                <input
                                                    name="barCode"
                                                    value={formData.barCode}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.barCode ? 'error' : ''}`}
                                                />
                                                {errors.barCode && <p className="error">{errors.barCode}</p>}
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    )}


                    {categoryId === 4 && (
                        <div className="addproduct-container1 box-shadow">
                            <div className='education-page-contents'>
                                <div className='education-page-content'>
                                    <form className="content1-form" onSubmit={(e) => e.preventDefault()}>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Brand Name:<span className="error">*</span></label>
                                                <input
                                                    name="brand"
                                                    value={formData.brand}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.brand ? 'error' : ''}`}
                                                />
                                                {errors.brand && <p className="error">{errors.brand}</p>}
                                            </div>

                                            <div className="form2">
                                                <label>Pet Type:<span className="error">*</span></label>
                                                <input
                                                    name="petType"
                                                    value={formData.petType}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.petType ? 'error' : ''}`}
                                                />
                                                {errors.petType && <p className="error">{errors.petType}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Dosage Unit:<span className="error">*</span></label>
                                                <input
                                                    name="dosageUnit"
                                                    value={formData.dosageUnit}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.dosageUnit ? 'error' : ''}`}
                                                />
                                                {errors.dosageUnit && <p className="error">{errors.dosageUnit}</p>}
                                            </div>

                                            <div className="form2">
                                                <label>Dosage: <span className="error">*</span></label>
                                                <input
                                                    type='number'
                                                    name="dosage"
                                                    value={formData.dosage}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.dosage ? 'error' : ''}`}
                                                />
                                                {errors.dosage && <p className="error">{errors.dosage}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Active Ingredients:<span className="error">*</span></label>
                                                <input
                                                    name="activeIngredients"
                                                    value={formData.activeIngredients}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.activeIngredients ? 'error' : ''}`}
                                                />
                                                {errors.activeIngredients && <p className="error">{errors.activeIngredients}</p>}
                                            </div>

                                            <div className="form2">
                                                <label>Warnings:<span className="error">*</span></label>
                                                <input
                                                    name="warnings"
                                                    value={formData.warnings}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.warnings ? 'error' : ''}`}
                                                />
                                                {errors.warnings && <p className="error">{errors.warnings}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>
                                                    Stock Quantity:<span className="error">*</span>
                                                </label>
                                                <input
                                                    name="stockQuantity"
                                                    value={formData.stockQuantity}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }
                                                        handleInputChange({ target: { name: 'stockQuantity', value } });
                                                    }}
                                                    className={`content-input ${errors.stockQuantity ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only)"
                                                />
                                                {errors.stockQuantity && <p className="error">{errors.stockQuantity}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>
                                                    MinStock Level:<span className="error">*</span>
                                                </label>
                                                <input
                                                    name="minStockLevel"
                                                    value={formData.minStockLevel}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }

                                                        handleInputChange({ target: { name: 'minStockLevel', value } });
                                                    }}
                                                    className={`content-input ${errors.minStockLevel ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only)"
                                                />
                                                {errors.minStockLevel && <p className="error">{errors.minStockLevel}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>

                                            <div className="form2">
                                                <label>Product Price:<span className="error">*</span></label>
                                                <input
                                                    name="productPrice"
                                                    value={formData.productPrice}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }

                                                        handleInputChange({ target: { name: 'productPrice', value } });
                                                    }}
                                                    className={`content-input ${errors.productPrice ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only)"
                                                />
                                                {errors.productPrice && <p className="error">{errors.productPrice}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>Discount %: <span className="error">*</span></label>
                                                <input
                                                    name="discount"
                                                    value={formData.discount}
                                                    onChange={(e) => {
                                                        let value = e.target.value;
                                                        if (!/^\d*$/.test(value)) {
                                                            value = value.replace(/\D/g, '');
                                                        }

                                                        handleInputChange({ target: { name: 'discount', value } });
                                                    }}
                                                    className={`content-input ${errors.discount ? 'error' : ''}`}
                                                    placeholder="Enter (numbers only) % value add automatic"
                                                />
                                                {errors.discount && <p className="error">{errors.discount}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Usage Instructions: <span className="error">*</span></label>
                                                <textarea
                                                    name="usageInstructions"
                                                    value={formData.usageInstructions}
                                                    rows={3}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.usageInstructions ? 'error' : ''}`}
                                                />
                                                {errors.usageInstructions && <p className="error">{errors.usageInstructions}</p>}
                                            </div>
                                            <div className="form2">
                                                <label>Storage Instructions: <span className="error">*</span></label>
                                                <textarea
                                                    name="storageInstructions"
                                                    value={formData.storageInstructions}
                                                    rows={3}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.storageInstructions ? 'error' : ''}`}
                                                />
                                                {errors.storageInstructions && <p className="error">{errors.storageInstructions}</p>}
                                            </div>
                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Expiry Date:<span className="error">*</span></label>
                                                <input
                                                    type="date"
                                                    name="expiryDate"
                                                    value={formData.expiryDate}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.expiryDate ? 'error' : ''}`}
                                                />
                                                {errors.expiryDate && <p className="error">{errors.expiryDate}</p>}
                                            </div>

                                            <div className="form2">
                                                <label>Return Within:<span className="error">*</span></label>
                                                <input
                                                    type='number'
                                                    name="returnWithin"
                                                    value={formData.returnWithin}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.returnWithin ? 'error' : ''}`}
                                                />
                                                {errors.returnWithin && <p className="error">{errors.returnWithin}</p>}
                                            </div>


                                        </div>
                                        <div className='content1-form-inputs'>
                                            <div className="form2">
                                                <label>Video Url:<span className="error">*</span></label>
                                                <input
                                                    name="videoUrl"
                                                    value={formData.videoUrl}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.videoUrl ? 'error' : ''}`}
                                                />
                                                {errors.videoUrl && <p className="error">{errors.videoUrl}</p>}
                                            </div>

                                            <div className="form2">
                                                <label>BarCode:<span className="error">*</span></label>
                                                <input
                                                    name="barCode"
                                                    value={formData.barCode}
                                                    onChange={handleInputChange}
                                                    className={`content-input ${errors.barCode ? 'error' : ''}`}
                                                />
                                                {errors.barCode && <p className="error">{errors.barCode}</p>}
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    )}


                    {(categoryId === 1 || categoryId === 2 || categoryId === 3 || categoryId === 4 || categoryId === 7) && (
                        <div className="addproduct-container1 box-shadow">
                            <div className='education-page-contents'>
                                <div className='education-page-content'>
                                    <div className="image-upload-container">
                                        <div>
                                            <div className="content1-form">
                                                <div className="content1-form-inputs">
                                                    <div className="form4">
                                                        <label>Select Image <span className="error">*</span></label>
                                                        <div className="image-upload">
                                                            <input
                                                                type="file"
                                                                className="content-input-img"
                                                                accept=".jpg,.jpeg,.png"
                                                                onChange={(e) => setImageFile(e.target.files[0])}
                                                            />
                                                        </div>
                                                        <div className="input-box w-100 image-preview-container">
                                                            {imageFile && (
                                                                <div className="image-preview">
                                                                    <img
                                                                        src={URL.createObjectURL(imageFile)}
                                                                        alt="Preview"
                                                                        style={{ width: "150px", height: "100px", marginTop: "10px" }}
                                                                    />
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="form2">
                                                        <label>
                                                            Position:<span className="error">*</span>
                                                        </label>
                                                        <select
                                                            id="positions"
                                                            value={selectedPosition}
                                                            onChange={(e) => setSelectedPosition(e.target.value)}
                                                            className="content-input"
                                                        >
                                                            <option value="">-- Select --</option>
                                                            {positions
                                                                .filter(position => !productImageLists.some(image => image.positionId === position.id))
                                                                .map((position) => (
                                                                    <option key={position.id} value={position.id}>
                                                                        {position.name}
                                                                    </option>
                                                                ))}
                                                        </select>
                                                    </div>
                                                </div>

                                                <div className="edit-head">
                                                    <div className="edit-btn">
                                                        <span className="update-btn" onClick={handleAdd}>
                                                            Add
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {productImageList.length > 0 ? (
                                                <div className="product-image-list">
                                                    <h3>Recent Add Images:</h3>
                                                    <div className="image-list">
                                                        {productImageList.map((image, index) => (
                                                            <div key={index} className="image-item">
                                                                <img
                                                                    src={URL.createObjectURL(image.file)}
                                                                    alt={`Position ${image.position}`}
                                                                    style={{ width: "150px", height: "100px", marginTop: "10px" }}
                                                                />
                                                                <MdDeleteForever
                                                                    className="delete-icon"
                                                                    style={{ cursor: "pointer", color: "red", marginLeft: "10px" }}
                                                                    onClick={() => handleRemoveImage(index)}
                                                                />
                                                                <p>
                                                                    Position:{" "}
                                                                    {positions.find(
                                                                        (pos) => pos.id === parseInt(image.position)
                                                                    )?.name || "Unknown"}
                                                                </p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ) : null}

                                            {productImageLists.length > 0 ? (
                                                <div className="product-image-list-1">
                                                    <h3>Old Images:</h3>
                                                    <div className="image-list">
                                                        {productImageLists.map((image, index) => (
                                                            <div key={index} className="image-item">
                                                                <img
                                                                    src={image.imageUrl}
                                                                    alt={`Position ${image.positionId}`}
                                                                    style={{ width: "150px", height: "100px", marginTop: "10px" }}
                                                                />
                                                                <MdDeleteForever
                                                                    className="delete-icon"
                                                                    style={{ cursor: "pointer", color: "red", marginLeft: "10px" }}
                                                                    onClick={() => handleDeleteImage(image.productId, image.positionId)}
                                                                />
                                                                <p>Position: {positions.find(pos => pos.id === parseInt(image.positionId))?.name || 'Unknown'}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ) : null}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {(categoryId === 1 || categoryId === 7) && (
                        <div className="addproduct-container1 box-shadow">
                            <div className='education-page-contents'>
                                <div className='education-page-content'>
                                    <div className="image-upload-container">
                                        <div className="content1-form">
                                            <div className='content1-form-inputs'>
                                                <div className="form2">
                                                    <label className='gap-10'>Is Insured
                                                        <input
                                                            type="checkbox"
                                                            checked={formData.isInsured}
                                                            onChange={handleCheckboxChange}
                                                        />
                                                    </label>
                                                </div>
                                            </div>

                                            <div className='content1-form-inputs'>
                                                {formData.isInsured && (
                                                    <>
                                                        <div className="form4">
                                                            <label>Select Image</label>
                                                            <div className="image-upload">
                                                                <input
                                                                    type="file"
                                                                    className="content-input-img"
                                                                    accept=".jpg,.jpeg,.png"
                                                                    onChange={(e) => setDocumentFile(e.target.files[0])}
                                                                />
                                                            </div>
                                                            <div className="input-box w-100 image-preview-container">
                                                                {documentFile && (
                                                                    <div className="image-preview">
                                                                        <img
                                                                            src={URL.createObjectURL(documentFile)}
                                                                            alt="Preview"
                                                                            style={{ width: "150px", height: "100px", marginTop: "10px" }}
                                                                        />
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="form2">
                                                            <label>
                                                                Document:<span className="error">*</span>
                                                            </label>
                                                            <select
                                                                id="documents"
                                                                value={selectedDocument}
                                                                onChange={(e) => setSelectedDocument(e.target.value)}
                                                                className="content-input"
                                                            >
                                                                <option value="">-- Select --</option>
                                                                {documents
                                                                    .filter(document => !documentImageLists.some(images => images.documentId === document.id))
                                                                    .map((document) => (
                                                                        <option key={document.id} value={document.id}>
                                                                            {document.documentName}
                                                                        </option>
                                                                    ))}
                                                            </select>
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                            {formData.isInsured && (
                                                <div className="edit-head">
                                                    <div className="edit-btn">
                                                        <span className="update-btn" onClick={handleAddDocument}>
                                                            Add
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        {documentImageList.length > 0 ? (
                                            <div className="product-image-list">
                                                <h3>Recent Add Documents:</h3>
                                                <div className="image-list">
                                                    {documentImageList.map((images, index) => (
                                                        <div key={index} className="image-item">
                                                            <img
                                                                src={URL.createObjectURL(images.file)}
                                                                alt={`Document ${images.document}`}
                                                                style={{ width: "150px", height: "100px", marginTop: "10px" }}
                                                            />
                                                            <MdDeleteForever
                                                                className="delete-icon"
                                                                style={{ cursor: "pointer", color: "red", marginLeft: "10px" }}
                                                                onClick={() => handleRemoveDocument(index)}
                                                            />
                                                            <p>Document: {documents.find(doc => doc.id === parseInt(images.document))?.documentName || 'Unknown'}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ) : null}

                                        {documentImageLists.length > 0 ? (
                                            <div className="product-image-list-1">
                                                <h3>Old Documents:</h3>
                                                <div className="image-list">
                                                    {documentImageLists.map((images, index) => (
                                                        <div key={index} className="image-item">
                                                            <img
                                                                src={images.imageUrl}
                                                                alt={`Document ${images.documentId}`}
                                                                style={{ width: "150px", height: "100px", marginTop: "10px" }}
                                                            />
                                                            <MdDeleteForever
                                                                className="delete-icon"
                                                                style={{ cursor: "pointer", color: "red", marginLeft: "10px" }}
                                                                onClick={() => handleDeleteDocument(images.productId, images.documentId)}
                                                            />
                                                            <p>Document: {documents.find(doc => doc.id === parseInt(images.documentId))?.documentName || 'Unknown'}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ) : null}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {(categoryId === 1 || categoryId === 2 || categoryId === 3 || categoryId === 4|| categoryId === 7) && (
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
                    )}

                </>
            )
            }
        </div >
    );
}

export default AddProduct;