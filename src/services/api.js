// Ensure your .env file has the correct API URL
// REACT_APP_API_URL=http://localhost:8080


import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const multipartApi = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});


// user //
export const uploadProfileImage = async (userId, file) => {
  const formData = new FormData();
  formData.append('file', file); // Append the file to the form data

  try {
    const response = await multipartApi.post(`/api/public/resource/profileImage/upload/${userId}`, formData);
    console.log('Profile image uploaded successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error uploading profile image:', error);
    throw error;
  }
};
export const getProfileImage = async (userId) => {
  try {
    const response = await api.get(`/api/public/resource/profileImage/getOne/${userId}`);
    console.log('Profile image retrieved successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error retrieving profile image:', error);
    throw error;
  }
};
export const addUser = async (userData) => {
  try {
    const response = await api.post('/api/public/user/add', userData);
    return response.data;
  } catch (error) {
    console.error('Error adding user:', error.response?.data || error.message);
    throw error;
  }
};

export const updateUser = async (id, userData) => {
  try {
    const response = await api.put(`/api/public/user/update/${id}`, userData);
    return response.data;
  } catch (error) {
    console.error('Error updating user:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteUser = async (id) => {
  try {
    const response = await api.delete(`/api/public/user/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting user:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllUsers = async () => {
  try {
    const response = await api.get('/api/public/user/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching all users:', error.response?.data || error.message);
    throw error;
  }
};

export const getUserById = async (id) => {
  try {
    const response = await api.get(`/api/public/user/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user by ID:', error.response?.data || error.message);
    throw error;
  }
};


//vendor//
// GET Request: Fetch all shop images for a given vendor
export const getShopImages = async (vendorId, positionId = 1) => {
  try {
    const response = await api.get(`/api/public/ShopImages/getAll/${vendorId}`, {
      params: {
        positionId,
      },
    });
    console.log('Shop images retrieved successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error retrieving shop images:', error);
    throw error;
  }
};

// POST Request: Upload a shop image for a vendor
export const uploadShopImage = async (vendorId, positionId, file) => {
  try {
    const formData = new FormData();
    formData.append('file', file); // The image file to upload

    const response = await multipartApi.post('/api/public/ShopImages/upload', formData, {
      params: {
        vendorId,
        positionId,
      },
    });

    console.log('Shop image uploaded successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error uploading shop image:', error);
    throw error;
  }
};
export const addVendor = async (vendorData) => {
  try {
    const response = await api.post('/api/public/vendor/add', vendorData);
    return response.data;
  } catch (error) {
    console.error('Error adding vendor:', error);
    throw error;
  }
};

export const deleteVendor = async (id) => {
  try {
    const response = await api.delete(`/api/public/vendor/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting vendor:', error);
    throw error;
  }
};

export const getAllVendors = async () => {
  try {
    const response = await api.get('/api/public/vendor/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching vendors:', error);
    throw error;
  }
};

export const getVendorById = async (id) => {
  try {
    const response = await api.get(`/api/public/vendor/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching vendor by ID:', error);
    throw error;
  }
};

export const updateVendor = async (id, vendorData) => {
  try {
    const response = await api.put(`/api/public/vendor/update/${id}`, vendorData);
    return response.data;
  } catch (error) {
    console.error('Error updating vendor:', error);
    throw error;
  }
};


//vendor Register//

export const addVendorReg = async (vendorData) => {
  try {
    const response = await api.post('/api/public/vendorReg/add', vendorData);
    console.log('Vendor added successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error adding vendor:', error);
    throw error;
  }
};

export const deleteVendorReg = async (id) => {
  try {
    await api.delete(`/api/public/vendorReg/delete/${id}`);
    console.log('Vendor deleted successfully');
  } catch (error) {
    console.error('Error deleting vendor:', error);
    throw error;
  }
};

export const getAllVendorRegs = async () => {
  try {
    const response = await api.get('/api/public/vendorReg/getAll');
    console.log('Fetched vendors successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching vendors:', error);
    throw error;
  }
};

export const getCustomVendorRegs = async () => {
  try {
    const response = await api.get('/api/public/vendorReg/getAll/custom1');
    console.log('Fetched custom vendor list successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching custom vendor list:', error);
    throw error;
  }
};

export const getOneVendorReg = async (id) => {
  try {
    const response = await api.get(`/api/public/vendorReg/getOne/${id}`);
    console.log('Fetched vendor successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching vendor:', error);
    throw error;
  }
};

export const updateVendorReg = async (id, vendorData) => {
  try {
    const response = await api.put(`/api/public/vendorReg/update/${id}`, vendorData);
    console.log('Vendor updated successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error updating vendor:', error);
    throw error;
  }
};


// pet  //

export const addPet = async (petData) => {
  try {
    const response = await api.post('/api/public/resource/pet/add', petData);
    return response.data;
  } catch (error) {
    console.error('Error adding pet:', error.response?.data || error.message);
    throw error;
  }
};

export const updatePet = async (id, petData) => {
  try {
    const response = await api.put(`/api/public/resource/pet/update/${id}`, petData);
    return response.data;
  } catch (error) {
    console.error('Error updating pet:', error.response?.data || error.message);
    throw error;
  }
};

export const deletePet = async (id) => {
  try {
    const response = await api.delete(`/api/public/resource/pet/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting pet:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllPets = async () => {
  try {
    const response = await api.get('/api/public/resource/pet/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching all pets:', error.response?.data || error.message);
    throw error;
  }
};

export const getPetById = async (id) => {
  try {
    const response = await api.get(`/api/public/resource/pet/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching pet by ID:', error.response?.data || error.message);
    throw error;
  }
};

// Food  //

export const addFood = async (foodData) => {
  try {
    const response = await api.post('/api/public/resource/food/add', foodData);
    return response.data;
  } catch (error) {
    console.error('Error adding food:', error.response?.data || error.message);
    throw error;
  }
};

export const updateFood = async (id, foodData) => {
  try {
    const response = await api.put(`/api/public/resource/food/update/${id}`, foodData);
    return response.data;
  } catch (error) {
    console.error('Error updating food:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteFood = async (id) => {
  try {
    const response = await api.delete(`/api/public/resource/food/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting food:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllFood = async () => {
  try {
    const response = await api.get('/api/public/resource/food/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching all food:', error.response?.data || error.message);
    throw error;
  }
};

export const getFoodById = async (id) => {
  try {
    const response = await api.get(`/api/public/resource/food/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching food by ID:', error.response?.data || error.message);
    throw error;
  }
};

// Product controll //

export const addProduct = async (productData) => {
  try {
    const response = await api.post('/api/public/product/add', productData);
    return response.data;
  } catch (error) {
    console.error('Error adding product:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteProduct = async (id) => {
  try {
    const response = await api.delete(`/api/public/product/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting product:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllProducts = async (params) => {
  try {
    console.log('Fetching products with params:', params);
    const response = await api.get('/api/public/product/getAll', { params });
    console.log('API Response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error.response || error.message);
    throw error;
  }
};


export const getProductById = async (id) => {
  try {
    const response = await api.get(`/api/public/product/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching product:', error.response?.data || error.message);
    throw error;
  }
};

export const editProduct = async (id, updatedFields) => {
  try {
    const response = await api.patch(`/api/public/product/edit/${id}`, updatedFields);
    return response.data;
  } catch (error) {
    console.error('Error editing product:', error.response?.data || error.message);
    throw error;
  }
};

export const updateProduct = async (id, productData) => {
  try {
    const response = await api.put(`/api/public/product/update/${id}`, productData);
    return response.data;
  } catch (error) {
    console.error('Error updating product:', error.response?.data || error.message);
    throw error;
  }
};


// Accessories //

export const addAccessory = async (accessoryData) => {
  try {
    const response = await api.post('/api/public/resource/accessories/add', accessoryData);
    return response.data;
  } catch (error) {
    console.error('Error adding accessory:', error.response?.data || error.message);
    throw error;
  }
};

export const updateAccessory = async (id, accessoryData) => {
  try {
    const response = await api.put(`/api/public/resource/accessories/update/${id}`, accessoryData);
    return response.data;
  } catch (error) {
    console.error('Error updating accessory:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteAccessory = async (id) => {
  try {
    const response = await api.delete(`/api/public/resource/accessories/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting accessory:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllAccessories = async () => {
  try {
    const response = await api.get('/api/public/resource/accessories/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching all accessories:', error.response?.data || error.message);
    throw error;
  }
};

export const getAccessoryById = async (id) => {
  try {
    const response = await api.get(`/api/public/resource/accessories/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching accessory by ID:', error.response?.data || error.message);
    throw error;
  }
};


// blog //

export const addBlog = async (data) => {

  try {

    const response = await multipartApi.post('/api/public/blog/add', data);
    console.log("Blog added successfully:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error adding blog:", error.response || error.message);
    throw error;
  }
};
export const uploadBlogImage = async (data) => {
  try {
    const response = await multipartApi.put('/api/public/blog/uploadImage', data);
    console.log("Image uploaded successfully:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error uploading image:", error.response || error.message);
    throw error;
  }
};

export const deleteBlog = async (id) => {
  try {
    const response = await api.delete(`/api/public/blog/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting blog:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllBlogs = async () => {
  try {
    const response = await api.get('/api/public/blog/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching blogs:', error.response?.data || error.message);
    throw error;
  }
};

export const getBlogById = async (id) => {
  try {
    const response = await api.get(`/api/public/blog/getOne/${id}`);
    console.log(response);

    return response.data;
  } catch (error) {
    console.error('Error fetching blog:', error.response?.data || error.message);
    throw error;
  }
};

export const updateBlog = async (id, blogData) => {
  try {
    const response = await api.put(`/api/public/blog/update/${id}`, blogData);
    return response.data;
  } catch (error) {
    console.error('Error updating blog:', error.response?.data || error.message);
    throw error;
  }
};


/// Country //

export const addCountry = async (countryData) => {
  try {
    const response = await api.post('/api/public/country/add', countryData);
    return response.data;
  } catch (error) {
    console.error('Error adding country:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteCountry = async (id) => {
  try {
    const response = await api.delete(`/api/public/country/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting country:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllCountries = async () => {
  try {
    const response = await api.get('/api/public/country/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching countries:', error.response?.data || error.message);
    throw error;
  }
};

export const getCountryById = async (id) => {
  try {
    const response = await api.get(`/api/public/country/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching country:', error.response?.data || error.message);
    throw error;
  }
};

export const updateCountry = async (id, countryData) => {
  try {
    const response = await api.put(`/api/public/country/update/${id}`, countryData);
    return response.data;
  } catch (error) {
    console.error('Error updating country:', error.response?.data || error.message);
    throw error;
  }
};


// state //

export const addState = async (stateData) => {
  try {
    const response = await api.post('/api/public/state/add', stateData);
    return response.data;
  } catch (error) {
    console.error('Error adding state:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteState = async (id) => {
  try {
    const response = await api.delete(`/api/public/state/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting state:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllStates = async () => {
  try {
    const response = await api.get('/api/public/state/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching states:', error.response?.data || error.message);
    throw error;
  }
};

export const getStateById = async (id) => {
  try {
    const response = await api.get(`/api/public/state/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching state:', error.response?.data || error.message);
    throw error;
  }
};

export const updateState = async (id, stateData) => {
  try {
    const response = await api.put(`/api/public/state/update/${id}`, stateData);
    return response.data;
  } catch (error) {
    console.error('Error updating state:', error.response?.data || error.message);
    throw error;
  }
};

// SubCatgory //

export const addSubCategory = async (data) => {
  try {
    const formData = new FormData();
    formData.append('id', data.id || '');
    formData.append('name', data.name);
    formData.append('activeStatus', data.activeStatus !== undefined ? data.activeStatus : true);
    formData.append('categoryId', parseInt(data.categoryId));
    formData.append('imageUrl', data.imageUrl || '');
    formData.append('image', data.image);

    const response = await multipartApi.post('/api/public/subCategory/add', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error) {
    console.error('Error adding sub-category:', error.response?.data || error.message);
    throw error;
  }
};



export const deleteSubCategory = async (id) => {
  try {
    const response = await api.delete(`/api/public/subCategory/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting sub-category:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllSubCategories = async () => {
  try {
    const response = await api.get('/api/public/subCategory/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching sub-categories:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllSubCategoriesById = async (id) => {
  try {
    const response = await api.get(`/api/public/subCategory/getAllSubCategory/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching sub-categories by ID:', error.response?.data || error.message);
    throw error;
  }
};

export const getSubCategoryById = async (id) => {
  try {
    const response = await api.get(`/api/public/subCategory/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching sub-category:', error.response?.data || error.message);
    throw error;
  }
};

export const updateSubCategory = async (id, subCategoryData) => {
  try {
    const response = await api.put(`/api/public/subCategory/update/${id}`, subCategoryData);
    return response.data;
  } catch (error) {
    console.error('Error updating sub-category:', error.response?.data || error.message);
    throw error;
  }
};

export const updateSubCategoryImage = async (formData) => {
  const response = await multipartApi.put(
    `/api/public/subCategory/updateImage`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};


// category //

export const addCategory = async (data) => {
  try {
    const formData = new FormData();
    formData.append('id', data.id || '');
    formData.append('name', data.name);
    formData.append('activeStatus', data.activeStatus !== undefined ? data.activeStatus : true);
    formData.append('imageUrl', data.imageUrl || '');
    formData.append('image', data.image);

    const response = await multipartApi.post('/api/public/category/add', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error) {
    console.error('Error adding sub-category:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteCategory = async (id) => {
  try {
    const response = await api.delete(`/api/public/category/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting category:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllCategories = async () => {
  try {
    const response = await api.get('/api/public/category/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching categories:', error.response?.data || error.message);
    throw error;
  }
};
export const getAllSubCategoryById = async (id) => {
  try {
    const response = await api.get(`/api/public/subCategory/getAllSubCategory/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching category:', error.response?.data || error.message);
    throw error;
  }
};
export const getCategoryById = async (id) => {
  try {
    const response = await api.get(`/api/public/category/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching category:', error.response?.data || error.message);
    throw error;
  }
};

export const updateCategory = async (id, categoryData) => {
  try {
    const response = await api.put(`/api/public/category/update/${id}`, categoryData);
    return response.data;
  } catch (error) {
    console.error('Error updating category:', error.response?.data || error.message);
    throw error;
  }
};


/// login ///

export const login = async (credentials) => {
  try {
    const response = await api.post('/api/login-api/login', credentials);
    return response.data;
  } catch (error) {
    console.error('Login failed:', error.response?.data || error.message);
    throw error;
  }
};


/// productStatusUpdate  ////

export const updateProductApproval = async (productApprovalData) => {
  try {
    const response = await api.post('/api/public/productApproval/update', productApprovalData);
    return response.data;
  } catch (error) {
    console.error('Error updating product approval status:', error.response?.data || error.message);
    throw error;
  }
};


///  productStatusContol  ///

export const addProductStatus = async (productStatusData) => {
  try {
    const response = await api.post('/api/public/productStatus/add', productStatusData);
    return response.data;
  } catch (error) {
    console.error('Error adding product status:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteProductStatus = async (id) => {
  try {
    const response = await api.delete(`/api/public/productStatus/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting product status:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllProductStatuses = async () => {
  try {
    const response = await api.get('/api/public/productStatus/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching product statuses:', error.response?.data || error.message);
    throw error;
  }
};

export const getProductStatusById = async (id) => {
  try {
    const response = await api.get(`/api/public/productStatus/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching product status:', error.response?.data || error.message);
    throw error;
  }
};

export const updateProductStatus = async (id, productStatusData) => {
  try {
    const response = await api.put(`/api/public/productStatus/update/${id}`, productStatusData);
    return response.data;
  } catch (error) {
    console.error('Error updating product status:', error.response?.data || error.message);
    throw error;
  }
};

///  order control ///

export const addOrder = async (orderData) => {
  try {
    const response = await api.post('/api/orders/add', orderData);
    return response.data;
  } catch (error) {
    console.error('Error adding order:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllOrders = async () => {
  try {
    const response = await api.get('/api/orders/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching orders:', error.response?.data || error.message);
    throw error;
  }
};

export const getOrdersByUser = async (userId) => {
  try {
    const response = await api.get(`/api/orders/getAll/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user orders:', error.response?.data || error.message);
    throw error;
  }
};

export const getOrderById = async (orderId) => {
  try {
    const response = await api.get(`/api/orders/getOne/${orderId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching order:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllUserAndVendorOrders = async (params) => {
  console.log(params, "param");
  try {
    const response = await api.get('/api/orders/v1/getAllUserandVendor/', { params });

    return response.data;

  } catch (error) {
    console.error('Error fetching user and vendor orders:', error.response?.data || error.message);
    throw error;
  }
};


export const getNaiveOrders = async () => {
  try {
    const response = await api.get('/api/orders/naive/getAll/');
    return response.data;
  } catch (error) {
    console.error('Error fetching naive orders:', error.response?.data || error.message);
    throw error;
  }
};

export const updateOrderStatusId = async (orderId, statusData) => {
  try {
    const response = await api.put(`/api/orders/status/${orderId}`, statusData);
    return response.data;
  } catch (error) {
    console.error('Error updating order status:', error.response?.data || error.message);
    throw error;
  }
};


export const updateOrderStatusIdPatch = async (orderId, params) => {
  try {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.patch(`/api/orders/updateOrderStatus/${orderId}?${queryString}`);
    return response.data;
  } catch (error) {
    console.error('Error updating order status:', error.response?.data || error.message);
    throw error;
  }
};





//  order status ///

export const addOrderStatus = async (statusData) => {
  try {
    const response = await api.post('/api/public/orderStatus/add', statusData);
    return response.data;
  } catch (error) {
    console.error('Error adding order status:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllOrderStatuses = async () => {
  try {
    const response = await api.get('/api/public/orderStatus/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching order statuses:', error.response?.data || error.message);
    throw error;
  }
};

export const getOrderStatusById = async (id) => {
  try {
    const response = await api.get(`/api/public/orderStatus/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching order status:', error.response?.data || error.message);
    throw error;
  }
};

export const updateOrderStatus = async (orderId, status) => {
  try {
    const response = await api.put(`/api/orders/status/${orderId}`, { status });
    return response.data;
  } catch (error) {
    console.error('Error updating order status:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteOrderStatus = async (id) => {
  try {
    const response = await api.delete(`/api/public/orderStatus/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting order status:', error.response?.data || error.message);
    throw error;
  }
};

// Product Image ///
export const deleteProductImages = async (productId) => {
  try {
    const response = await api.delete(`/api/public/productImages/delete/${productId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting product images:', error.response?.data || error.message);
    throw error;
  }
};

export const fetchProductImageFile = async (fileName) => {
  try {
    const response = await api.get(`/api/public/productImages/files/${fileName}`, { responseType: 'blob' });
    return URL.createObjectURL(response.data); // Convert the Blob into a usable URL
  } catch (error) {
    console.error('Error fetching product image file:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllProductImages = async (productId) => {
  try {
    const response = await api.get(`/api/public/productImages/getAll/${productId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching product images:', error.response?.data || error.message);
    throw error;
  }
};

export const uploadProductImage = async (productId, positionId, file) => {
  try {
    const formData = new FormData();
    formData.append('productId', productId);
    formData.append('positionId', positionId);
    formData.append('file', file);  // file is the image to upload

    const response = await multipartApi.post('/api/public/productImages/upload', formData);
    return response.data;
  } catch (error) {
    console.error('Error uploading product image:', error.response?.data || error.message);
    throw error;
  }
};





///  certificate image ///

export const deleteCertification = async () => {
  try {
    const response = await api.delete('/api/public/resource/certification/delete');
    return response.data;
  } catch (error) {
    console.error('Error deleting certification:', error.response?.data || error.message);
    throw error;
  }
};

export const getCertificationFile = async (fileName) => {
  try {
    const response = await api.get(`/api/public/resource/certification/files/${fileName}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching certification file:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllCertifications = async () => {
  try {
    const response = await api.get('/api/public/resource/certification/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching all certifications:', error.response?.data || error.message);
    throw error;
  }
};

export const uploadCertification = async (productId, documentId, certificationData) => {
  try {
    const formData = new FormData();
    formData.append('certificationFile', certificationData);
    const response = await api.post(`/api/public/resource/certification/upload/${productId}/${documentId}`, formData);
    return response.data;
  } catch (error) {
    console.error('Error uploading certification:', error.response?.data || error.message);
    throw error;
  }
};



// Add a new position
export const addPosition = async (positionData) => {
  try {
    const response = await api.post('/api/public/position/add', positionData);
    return response.data;
  } catch (error) {
    console.error('Error adding position:', error.response?.data || error.message);
    throw error;
  }
};

export const deletePosition = async (id) => {
  try {
    const response = await api.delete(`/api/public/position/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting position:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllPositions = async () => {
  try {
    const response = await api.get('/api/public/position/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching positions:', error.response?.data || error.message);
    throw error;
  }
};

export const getPositionById = async (id) => {
  try {
    const response = await api.get(`/api/public/position/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching position details:', error.response?.data || error.message);
    throw error;
  }
};

export const updatePosition = async (id, positionData) => {
  try {
    const response = await api.put(`/api/public/position/update/${id}`, positionData);
    return response.data;
  } catch (error) {
    console.error('Error updating position:', error.response?.data || error.message);
    throw error;
  }
};


// Function  document ///

export const addDocument = async (documentData) => {
  try {
    const response = await api.post('/api/public/documents/add', documentData);
    return response.data;
  } catch (error) {
    console.error('Error adding document:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteDocument = async (id) => {
  try {
    const response = await api.delete(`/api/public/documents/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting document:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllDocuments = async () => {
  try {
    const response = await api.get('/api/public/documents/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching all documents:', error.response?.data || error.message);
    throw error;
  }
};

export const getDocumentById = async (id) => {
  try {
    const response = await api.get(`/api/public/documents/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching document:', error.response?.data || error.message);
    throw error;
  }
};

export const updateDocument = async (id, documentData) => {
  try {
    const response = await api.put(`/api/public/documents/update/${id}`, documentData);
    return response.data;
  } catch (error) {
    console.error('Error updating document:', error.response?.data || error.message);
    throw error;
  }
};


// Add a new homepage entry ///


export const addHomePage = async (data) => {
  try {
    const queryParams = new URLSearchParams({
      id: data.id || 0,
      title: data.title || '',
      subtitle: data.subtitle || '',
      shortDescription: data.shortDescription || '',
      button: data.button || '',
      imageUrl: data.imageUrl || '',
    });
    const formData = new FormData();
    if (data.imageUrl instanceof File) {
      formData.append('image', data.imageUrl);
    } else {
      console.warn('No valid file provided for image');
    }

    const response = await multipartApi.post(
      `/api/public/homePage1/add?${queryParams.toString()}`,
      formData);

    return response.data;
  } catch (error) {
    console.error('Error adding homepage section:', error.response?.data || error.message);
    throw error;
  }
};


export const deleteHomePageEntry = async (id) => {
  try {
    const response = await api.delete(`/api/public/homePage1/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting homepage entry:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteHomePageImage = async (id) => {
  try {
    if (!id) {
      throw new Error('Image ID is required to delete an image.');
    }

    const response = await api.delete(`/api/public/homePage1/deleteImage/${id}`);
    console.log('Image deleted successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error deleting image:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllHomePageEntries = async () => {
  try {
    const response = await api.get('/api/public/homePage1/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching homepage entries:', error.response?.data || error.message);
    throw error;
  }
};

export const getHomePageEntry = async (id) => {
  try {
    const response = await api.get(`/api/public/homePage1/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching homepage entry:', error.response?.data || error.message);
    throw error;
  }
};

export const serveHomePageFile = async (fileName) => {
  try {
    const response = await api.get(`/api/public/homePage1/serve/${fileName}`);
    return response.data;
  } catch (error) {
    console.error('Error serving homepage file:', error.response?.data || error.message);
    throw error;
  }
};

export const updateHomePageEntry = async (id, data) => {
  try {
    const response = await api.put(`/api/public/homePage1/update/${id}`, data);
    return response.data;
  } catch (error) {
    console.error('Error updating homepage entry:', error.response?.data || error.message);
    throw error;
  }
};

export const updateHomePageImage = async (data) => {
  try {
    const queryParams = new URLSearchParams({
      id: data.id,
      title: data.title || '',
      subtitle: data.subtitle || '',
      shortDescription: data.shortDescription || '',
      button: data.button || '',
      imageUrl: data.imageUrl || "",
      image: data.imageFile || "",
    });

    const formData = new FormData();
    if (data.image instanceof File) {
      formData.append('image', data.image);
    } else {
      console.warn('Image is not a file. Skipping upload.');
    }

    const response = await multipartApi.put(
      `/api/public/homePage1/updateImage?${queryParams.toString()}`, formData);
    return response.data;
  } catch (error) {
    console.error('Error updating homepage image:', error.response?.data || error.message);
    throw error;
  }
};



/// vendor-payment-controller ///

export const getAllVendorStatusWithFilters = async (orderStatusId, isPaid) => {
  try {
    const response = await api.get('/api/payments/allVendorStatus', {
      params: {
        OrderStatusId: orderStatusId,
        isPaid: isPaid,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching vendor statuses with filters:', error.response?.data || error.message);
    throw error;
  }
};


export const payVendor = async (paymentData) => {
  try {
    const response = await api.post('/api/payments/pay', paymentData);
    return response.data;
  } catch (error) {
    console.error('Error processing payment:', error.response?.data || error.message);
    throw error;
  }
};

export const getReturnAndCancelList = async () => {
  try {
    const response = await api.get('/api/payments/returnAndCancelList');
    return response.data;
  } catch (error) {
    console.error('Error fetching return and cancel list:', error.response?.data || error.message);
    throw error;
  }
};


export const getPaymentsByUserIdAndOrderStatus = async (vendorId, orderStatusId) => {
  try {
    const response = await api.get(`/api/payments/getAll/${vendorId}`, {
      params: {
        orderStatusId: orderStatusId,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching payments:', error.response?.data || error.message);
    throw error;
  }
};


export const getReturnsOrCancellations = async (vendorUserId) => {
  try {
    const response = await api.get(`/api/payments/returnsOrCancellations/${vendorUserId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching returns or cancellations:', error.response?.data || error.message);
    throw error;
  }
};



///  return-controller  ///


export const approveReturnRequest = async (returnData) => {
  try {
    const response = await api.post('/api/public/return/approve-return/', returnData, {
      headers: {
        'Content-Type': 'application/json', // Ensure JSON content type
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error approving return request:', error.response?.data || error.message);
    throw error; // Include the detailed error message for better debugging
  }
};




export const getNotApprovedReturnRequests = async (vendorUserId) => {
  try {
    const response = await api.get('/api/public/return/not-approved-requests', {
      params: { vendorUserId },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching not-approved return requests:', error.response?.data || error.message);
    throw error;
  }
};

export const editProductQuntity = async (id, param) => {
  try {
    const response = await axios.patch(`/api/public/product/edit/${id}`, param);

    console.log('Product updated successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error updating product:', error.response?.data || error.message);
    throw error;
  }
};


///  cancel-controller ///


export const getNotApprovedCancelRequests = async (vendorUserId) => {
  try {
    const response = await api.get('/api/public/cancel/not-approved-requests', {
      params: { vendorUserId },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching not-approved cancel requests:', error.response?.data || error.message);
    throw error;
  }
};


export const approveCancelRequest = async (cancelData) => {
  try {
    const response = await api.post('/api/public/cancel/approve-cancel/', cancelData);
    return response.data;
  } catch (error) {
    console.error('Error approving cancel request:', error.response?.data || error.message);
    throw error;
  }
};


// payment order confirm //

export const payVendorconfirm = async (paymentData) => {
  try {
    const response = await api.post("/api/payments/confirm", [paymentData]);
    return response.data;
  } catch (error) {
    console.error("Error processing payment:", error.response?.data || error.message);
    throw error;
  }
};

export const getUnconfirmedPayments = async (userId, isConfirmed = false) => {
  try {
    const response = await api.get(`/api/payments/getAll/unConfirmed/${userId}`, {
      params: {
        isConfirmed
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching unconfirmed payments:', error);
    throw error;
  }
};


////  refund-controller ////

export const getRefundsByVendor = async (vendorId) => {
  try {
    const response = await api.get(`/api/payments/refund/getAll/${vendorId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching refunds:', error.response?.data || error.message);
    throw error;
  }
};

export const processRefund = async (refundData) => {
  try {
    const response = await api.post('/api/payments/refund/pay', refundData);
    return response.data;
  } catch (error) {
    console.error('Error processing refund:', error.response?.data || error.message);
    throw error;
  }
};

export const fetchRefundStatus = async (isPaid) => {
  try {
    const response = await api.get(`/api/payments/refund/allVendorStatus?isPaid=${isPaid}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching refund status:', error.response?.data || error.message);
    throw error;
  }
};



/// review //
export const updateReviewApproved = async (reviewId, isApproved) => {
  try {
    const response = await api.put(`/api/public/reviews/approve/${reviewId}`, null, {
      params: { isApproved },
    });
    return response.data;
  } catch (error) {
    console.error('Error updating review:', error.response?.data || error.message);
    throw error;
  }
};
export const addReview = async (reviewData) => {
  try {
    const response = await api.post('/api/public/reviews/add', reviewData);
    return response.data;
  } catch (error) {
    console.error('Error adding review:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteReview = async (id) => {
  try {
    const response = await api.delete(`/api/public/reviews/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting review:', error.response?.data || error.message);
    throw error;
  }
};


export const getAllReviews = async () => {
  try {
    const response = await api.get('/api/public/reviews/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching reviews:', error.response?.data || error.message);
    throw error;
  }
};


export const getAllReviewsFilter = async (params) => {
  try {
    const response = await api.get('/api/public/reviews/v1/getAll', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching reviews:', error.response?.data || error.message);
    throw error;
  }
};

export const getReviewById = async (id) => {
  try {
    const response = await api.get(`/api/public/reviews/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching review:', error.response?.data || error.message);
    throw error;
  }
};

export const updateReview = async (id, updatedData) => {
  try {
    const response = await api.put(`/api/public/reviews/update/${id}`, updatedData);
    return response.data;
  } catch (error) {
    console.error('Error updating review:', error.response?.data || error.message);
    throw error;
  }
};



// Add a new veterinarian ///


export const addVeterinarian = async (vetData) => {
  try {
    const response = await api.post('/api/public/veterinarian/add', vetData);
    return response.data;
  } catch (error) {
    console.error('Error adding veterinarian:', error.response?.data || error.message);
    throw error;
  }
};

export const updateAppointmentStatus = async (appointmentId, statusData) => {
  try {
    const response = await api.put(`/api/public/veterinarian/appointments/status/${appointmentId}`, statusData);
    return response.data;
  } catch (error) {
    console.error('Error updating appointment status:', error.response?.data || error.message);
    throw error;
  }
};

export const getAvailableSlots = async (vetId) => {
  try {
    const response = await api.get(`/api/public/veterinarian/available-slots/${vetId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching available slots:', error.response?.data || error.message);
    throw error;
  }
};

export const getBookedSlots = async (vetId) => {
  try {
    const response = await api.get(`/api/public/veterinarian/booked-slots/${vetId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching booked slots:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteVeterinarian = async (id) => {
  try {
    const response = await api.delete(`/api/public/veterinarian/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting veterinarian:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllVeterinarians = async () => {
  try {
    const response = await api.get('/api/public/veterinarian/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching veterinarians:', error.response?.data || error.message);
    throw error;
  }
};

export const updateVeterinarian = async (id, vetData) => {
  try {
    const response = await api.put(`/api/public/veterinarian/update/${id}`, vetData);
    return response.data;
  } catch (error) {
    console.error('Error updating veterinarian:', error.response?.data || error.message);
    throw error;
  }
};

export const getVeterinarianById = async (id) => {
  try {
    const response = await api.get(`/api/public/veterinarian/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching veterinarian:', error.response?.data || error.message);
    throw error;
  }
};




//   appointment  //

export const addAppointment = async (appointmentData) => {
  try {
    const response = await api.post('/api/public/appointments/add', appointmentData);
    return response.data;
  } catch (error) {
    console.error('Error adding appointment:', error.response?.data || error.message);
    throw error;
  }
};


export const updateAppointmentStatuses = async (appointmentId, newStatus) => {
  try {
    const endpoint = `/api/public/appointments/appointments/status/${appointmentId}?status=${newStatus}`;
    const response = await api.put(endpoint);
    return response.data;
  } catch (error) {
    console.error('Error updating appointment status:', error.response?.data || error.message);
    throw error;
  }
};


export const deleteAppointment = async (id) => {
  try {
    const response = await api.delete(`/api/public/appointments/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting appointment:', error.response?.data || error.message);
    throw error;
  }
};

export const getAllAppointments = async () => {
  try {
    const response = await api.get('/api/public/appointments/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching appointments:', error.response?.data || error.message);
    throw error;
  }
};


export const getAppointmentsById = async (id, isVeterinarianId = true, status) => {
  try {
    const response = await api.get(`/api/public/appointments/getAll/${id}`, {
      params: {
        isVeterinarianId,
        Status: status,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching appointments by ID:', error.response?.data || error.message);
    throw error;
  }
};


export const getAppointmentById = async (id) => {
  try {
    const response = await api.get(`/api/public/appointments/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching appointment:', error.response?.data || error.message);
    throw error;
  }
};



// doctor-schedule-controller //


export const getAvailableSlotses = async (vetId) => {
  try {
    const response = await api.get(`/api/public/schedule/available-slots/${vetId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching available slots:', error.response?.data || error.message);
    throw error;
  }
};

export const getDaySchedule = async (vetId) => {
  try {
    const response = await api.get(`/api/public/schedule/day-schedule/${vetId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching day schedule:', error.response?.data || error.message);
    throw error;
  }
};


export const getDaySchedulesByDays = async (vetId, days) => {
  try {
    const queryString = days.map((day) => `Day=${day}`).join('&');
    console.log(`Fetching schedule for vetId=${vetId} with query: ${queryString}`);
    const response = await api.get(`/api/public/schedule/day-schedule/days/${vetId}?${queryString}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching day schedules:', error.response?.data || error.message);
    throw error;
  }
};


export const scheduleSlot = async (vetId, scheduleData) => {
  try {
    const response = await api.post(`/api/public/schedule/schedule/${vetId}`, scheduleData);
    return response.data;
  } catch (error) {
    console.error('Error scheduling slot:', error.response?.data || error.message);
    throw error;
  }
};

export const updateSchedule = async (vetId, scheduleId, scheduleData) => {
  try {
    const response = await api.put(`/api/public/schedule/update/${vetId}`, scheduleData, {
      params: {
        scheduleId: scheduleId
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error updating schedule:', error.response?.data || error.message);
    throw error;
  }
};

///  Medicine ////


export const addMedicine = async (medicineData) => {
  try {
    const response = await api.post('/api/public/resource/medicine/add', medicineData);
    return response.data;
  } catch (error) {
    console.error('Error adding medicine:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteMedicine = async (id) => {
  try {
    const response = await api.delete(`/api/public/resource/medicine/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting medicine with id ${id}:`, error.response?.data || error.message);
    throw error;
  }
};

export const getAllMedicines = async () => {
  try {
    const response = await api.get('/api/public/resource/medicine/getAll');
    return response.data;
  } catch (error) {
    console.error('Error fetching all medicines:', error.response?.data || error.message);
    throw error;
  }
};

export const getMedicineById = async (id) => {
  try {
    const response = await api.get(`/api/public/resource/medicine/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching medicine with id ${id}:`, error.response?.data || error.message);
    throw error;
  }
};

export const updateMedicine = async (id, medicineData) => {
  try {
    const response = await api.put(`/api/public/resource/medicine/update/${id}`, medicineData, {
      headers: { 'Content-Type': 'application/json' },
    });
    return response.data;
  } catch (error) {
    console.error(`Error updating medicine with id ${id}:`, error.response?.data || error.message);
    throw error;
  }
};

////  testimonials  ////


export const getAllTestimonials = async () => {
  try {
    const response = await api.get(`api/public/testimonial/getAll`);
    return response.data;
  } catch (error) {
    console.error('Error fetching testimonials:', error.response?.data || error.message);
    throw error;
  }
};

export const getTestimonialById = async (id) => {
  try {
    const response = await api.get(`api/public/testimonial/getOne/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching testimonial:', error.response?.data || error.message);
    throw error;
  }
};


export const addTestimonial = async (data) => {

  try {

    const response = await multipartApi.post('/api/public/testimonial/add', data);
    console.log("Testimonial added successfully:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error adding Testimonial:", error.response || error.message);
    throw error;
  }
};


export const updateTestimonial = async (formData) => {
  try {
    const response = await multipartApi.put(
      `/api/public/testimonial/update`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    console.log("Testimonial updated successfully:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error updating testimonial:", error.response?.data || error.message);
    throw error;
  }
};

export const deleteTestimonial = async (id) => {
  try {
    const response = await api.delete(`api/public/testimonial/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting testimonial:', error.response?.data || error.message);
    throw error;
  }
};

export const getTestimonialFile = async (fileName) => {
  try {
    const response = await multipartApi.get(`api/public/testimonial/serve/${fileName}`, {
      responseType: 'blob',
    });
    return URL.createObjectURL(response.data);
  } catch (error) {
    console.error('Error fetching testimonial file:', error.response?.data || error.message);
    throw error;
  }
};


// Dashboard /////


export const getOrderStatistics = async () => {
  try {
    const response = await api.get('/api/public/dashBoard/order-statistics');
    return response.data;
  } catch (error) {
    console.error('Error fetching order statistics:', error.response?.data || error.message);
    throw error;
  }
};

export const getTotalCounts = async (vendorUserid = 0) => {
  try {
    const response = await api.get('/api/public/dashBoard/TotalCount', {
      params: {
        vendorUserid,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching total counts:', error.response?.data || error.message);
    throw error;
  }
};














