import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Navbar.scss';
import useAxiosInstance from '../../services/useAxiosInstance';
import { getProfileImage } from '../../services/api';

const Navbar = () => {
  const userId = useSelector((state) => state.auth.user.userId);
  const roleId = useSelector(state => state.auth.user.roleId);
  console.log(userId);
  const axiosInstance = useAxiosInstance();
  const [userData, setUserData] = useState({ firstName: '', roleName: '' });
  const [profileImage, setProfileImage] = useState(require('../../assets/pic.png'));
  useEffect(() => {
    if (userId) {
      fetchUserData(userId);
    }
  }, [userId]);

  const fetchUserData = async (userId) => {
    try {
      const response = await axiosInstance.get(`/api/public/user/getOne/${userId}`);
      console.log('Fetched user data:', response.data);

      setUserData({
        firstName: response.data.firstName,
        roleName: response.data.roleName,
        imageUrl: response.data.imageUrl, // Ensure this field exists in API response
      });
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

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

  return (
    <div className="navbar">
      <div className="navbar-container">
        <div className="navbar-icons">
          <div className="user-profile">

            {roleId === 2 && (
              <Link to="/vendor-profile" className="iconLink">
                <span className="helloText">
                  <img src={profileImage} alt="" />
                </span>
              </Link>
            )}

            {roleId === 1 && (
              <Link to="/user-profile" className="iconLink">
                <span className="helloText">
                  <img src={profileImage} alt="" />
                </span>
              </Link>
            )}


            {roleId === 4 && (
              <Link to="/veterinarian-profile" className="iconLink">
                <span className="helloText"><img src={profileImage} alt="" /> </span>
              </Link>
            )}

            <div className="user-info">
              <span>{userData.firstName}</span>
              <span className="role">{userData.roleName}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
