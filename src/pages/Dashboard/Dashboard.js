import React, { useEffect, useState } from 'react';
import 'react-calendar/dist/Calendar.css';
import { useSelector } from 'react-redux';
import './Dashboard.scss';
import useAxiosInstance from '../../services/useAxiosInstance';
import { getTotalCounts } from '../../services/api';
import { FaUsers } from 'react-icons/fa6';
import { BiLogoShopify } from 'react-icons/bi';
import { GrUserWorker } from 'react-icons/gr';
import { MdRateReview } from 'react-icons/md';
import Loading from '../../components/Loading/Loading';
import { AiOutlineProduct } from "react-icons/ai";
import PieChartComponent from './PieChart/PieChart';
import Revenue from './Revenue/Revenue';

const Dashboard = () => {
  const userId = useSelector((state) => state.auth.user.userId);
  const roleId = useSelector((state) => state.auth.user.roleId);

  const axiosInstance = useAxiosInstance();
  const [userData, setUserData] = useState({ firstName: '', roleName: '' });
  const [totalCounts, setTotalCounts] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalVendors: 0,
    totalReviews: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      fetchUserData(userId);
    }
  }, [userId]);

  const fetchUserData = async (userId) => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/api/public/user/getOne/${userId}`);
      console.log('Fetched user data:', response.data);
      setUserData({
        firstName: response.data.firstName,
        roleName: response.data.roleName,
      });
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTotalCounts = async () => {
    try {
      setLoading(true);

      const data = await getTotalCounts(parseInt(roleId === 1 ? 0 : userId));
      console.log('Total Counts:', data);

      setTotalCounts({
        totalUsers: data.totalUsers || 0,
        totalOrders: data.totalOrders || 0,
        totalVendors: data.totalVendors || 0,
        totalReviews: data.totalReviews || 0,
        totalProducts: data.totalProducts || 0,
      });
    } catch (error) {
      console.error('Failed to fetch total counts:', error);
    } finally {
      setLoading(false); 
    }
  };

  useEffect(() => {
    fetchTotalCounts();
  }, []);



  return (
    <div className="dashboard">
      {loading ? ( // Show loading indicator if data is being fetched
        <Loading />
      ) : (
        <>
          <h2>Welcome, {userData.firstName}</h2>
          <div className="dashboard-container">
            <div className="container-1">
              <div className="stats-cards">

                {roleId === 1 && (
                  <div className="stats-card">
                    <h3>Total Users</h3>
                    <p>
                      <FaUsers /> {totalCounts.totalUsers}
                    </p>
                  </div>
                )}

                {roleId === 1 && (
                  <div className="stats-card">
                    <h3>Total Vendors</h3>
                    <p>
                      <GrUserWorker /> {totalCounts.totalVendors}
                    </p>
                  </div>
                )}

                <div className="stats-card">
                  <h3>Total Products</h3>
                  <p>
                    <AiOutlineProduct /> {totalCounts.totalProducts}
                  </p>
                </div>


                <div className="stats-card">
                  <h3>Total Orders</h3>
                  <p>
                    <BiLogoShopify /> {totalCounts.totalOrders}
                  </p>
                </div>



                {roleId === 1 && (
                  <div className="stats-card">
                    <h3>Total Reviews</h3>
                    <p>
                      <MdRateReview /> {totalCounts.totalReviews}
                    </p>
                  </div>
                )}
              </div>


              {roleId === 1 && (
                <div className="reports">
                  <div className="revenue-comparison">
                    <div className="revenue-content">
                      <h3 className='te'>Top Sales Vendors</h3>
                      <Revenue />
                    </div>
                  </div>

                  <div className="revenue-comparison">
                    <div className="revenue-content">
                      <PieChartComponent />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;