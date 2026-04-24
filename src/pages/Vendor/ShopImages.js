import React, { useState, useEffect } from 'react';
import { getShopImages, uploadShopImage } from '../../services/api';
import './ShopImage.scss';
import { IoCloudUploadOutline } from "react-icons/io5";
import { useSelector } from 'react-redux';

const ShopImages = () => {
    const vendorId = useSelector(state => state.auth.user.vendorId);

  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);
  const [positionId, setPositionId] = useState(1); // Default positionId

 
    const fetchShopImages = async () => {
      try {
        const fetchedImages = await getShopImages(vendorId, positionId);
        setImages(fetchedImages);
      } catch (error) {
        console.error('Error fetching shop images:', error);
      }
    };
    useEffect(() => {
    fetchShopImages();
  }, [vendorId, positionId]);

  const handleFileChange = async (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);

      try {
        const uploadedImage = await uploadShopImage(vendorId, positionId, selectedFile);
      console.log(uploadedImage);
      
      
        fetchShopImages();
    } catch (error) {
        console.error('Error uploading image:', error);
      }
    }
  };

  return (
    <div className="shop-images-container">
      

      {/* Display Images */}
      <div className="image-list">
        {Array.isArray(images) && images.length > 0 ? (
          images.map((image, index) => (
            <div key={index} className="image-item">
              <img src={image.imageUrl} alt={`Shop Image ${index + 1}`} />
            </div>
          ))
        ) : (
          <p>No images available</p>
        )}
      </div>

      {/* Auto Upload Section */}
      <div className="upload-section">
        <label htmlFor="shop-image-upload" className="upload-icon">
          <IoCloudUploadOutline />
        </label>
        <input
          type="file"
          id="shop-image-upload"
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
      </div>
      <p>Shop Image</p>
    </div>
  );
};

export default ShopImages;
