import React, { useState, useEffect } from 'react';
import './ProfileImage.scss'; // Adjust import path
import { uploadProfileImage, getProfileImage } from '../../services/api';
import { IoCloudUploadOutline } from "react-icons/io5";
import { FiEdit2 } from "react-icons/fi";
import { useSelector } from 'react-redux';
const ProfileImage = () => {
  const [profileImage, setProfileImage] = useState(require('../../assets/pic.png')); // Default image
  const [file, setFile] = useState(null);

  const userId = useSelector(state => state.auth.user.userId);

  useEffect(() => {
    const fetchProfileImage = async () => {
      try {
        const imageData = await getProfileImage(userId);
        if (imageData && imageData.imageUrl) {
          setProfileImage(imageData.imageUrl); // Assuming response contains the image URL
        }
      } catch (error) {
        console.error('Error fetching profile image:', error);
      }
    };
    
    fetchProfileImage();
  }, [userId]);

  const handleImageUpload = async (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      try {
        await uploadProfileImage(userId, selectedFile);
        setProfileImage(URL.createObjectURL(selectedFile)); // Temporarily show the uploaded image
      } catch (error) {
        console.error('Error uploading profile image:', error);
      }
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-image-container">
        <img
          src={profileImage}
          alt="User"
          className="profile-image"
        />
        <label htmlFor="image-upload" className="edit-icon">
        <IoCloudUploadOutline />
       
        </label>
        <input
          type="file"
          id="image-upload"
          accept="image/*"
          onChange={handleImageUpload}
          style={{ display: 'none' }}
        />
      </div>
    </div>
  );
};

export default ProfileImage;
