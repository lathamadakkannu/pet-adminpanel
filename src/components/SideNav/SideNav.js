import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/slices/authSlice";
import { useHistory } from "react-router-dom";
import "./SideNav.scss";
import { LuLayoutDashboard } from "react-icons/lu";
import { PiUsersThreeDuotone } from "react-icons/pi";
import { GiShoppingCart } from "react-icons/gi";
import { TbSettingsCog } from "react-icons/tb";
import sidenavLogo from '../../assets/sidenav.png';
import { RxHamburgerMenu } from "react-icons/rx";
import { MdOutlineCancel } from "react-icons/md";
import { BsPersonWorkspace } from "react-icons/bs";
import { GrUserWorker } from "react-icons/gr";
import { VscReport } from "react-icons/vsc";
import { PiShoppingCartBold } from "react-icons/pi";
import { MdOutlineInventory2 } from "react-icons/md";
import { AiOutlineMessage } from "react-icons/ai";
import { PiUserCircleDashedDuotone } from "react-icons/pi";
import { LiaBlogSolid } from "react-icons/lia";
import { MdOutlineCategory } from "react-icons/md";
import { TbCategoryPlus } from "react-icons/tb";
import { useLocation } from "react-router-dom/cjs/react-router-dom.min";
import { SlLogout } from "react-icons/sl";
import { SiPetsathome } from "react-icons/si";
import { LiaCcAmazonPay } from "react-icons/lia";
import { GiReturnArrow } from "react-icons/gi";
import { TbDeviceMobileCancel } from "react-icons/tb";
import { FaUserDoctor } from "react-icons/fa6";
import { BsCalendar4Event } from "react-icons/bs";
import { SiTestinglibrary } from "react-icons/si";
import { BsCalendarDate } from "react-icons/bs";

const SideNav = () => {
  console.log("baseURL: " + process.env.REACT_APP_API_URL);
  const dispatch = useDispatch();
  const history = useHistory();
  const [isOpen, setIsOpen] = useState(false);
  const roleId = useSelector(state => state.auth.user.roleId);

  const toggleNav = () => {
    setIsOpen(!isOpen);
  };

  const closeNav = () => {
    setIsOpen(false);
  };

  const handleDashboard = () => {
    closeNav();
    history.push("/");
  };

  const handleProductManagement = () => {
    closeNav();
    history.push("/product-management");
  };

  const handleUserManagement = () => {
    closeNav();
    history.push("/user-management");
  };

  const handleVendorManagement = () => {
    closeNav();
    history.push("/vendor-management");
  };

  const handleVeterinarian = () => {
    closeNav();
    history.push("/veterinarian-page");
  };

  const handleBlog = () => {
    closeNav();
    history.push("/blog-page");
  };

  const handleTestimonials = () => {
    closeNav();
    history.push("/testimonials-page");
  };

  const HandleSubCategories = () => {
    closeNav();
    history.push("/subCategories-page");
  };

  const HandleHeroPage = () => {
    closeNav();
    history.push("/hero-page");
  };

  const handleReviewModeration = () => {
    closeNav();
    history.push("/review-page");
  };

  const handleOrderManagement = () => {
    closeNav();
    history.push("/order-management");
  };
  const handleInventoryManagement = () => {
    closeNav();
    history.push("/inventory-management");
  };

  const handlePayment = () => {
    closeNav();
    history.push("/payment-page");
  };

  const handleRefund = () => {
    closeNav();
    history.push("/refund-page");
  };

  const handlePaymentConformation = () => {
    closeNav();
    history.push("/payment-conformation");
  };

  const handleReturnOrder = () => {
    closeNav();
    history.push("/return-orders");
  };

  const handleCancelOrder = () => {
    closeNav();
    history.push("/cancel-orders");
  };

  const handleAppoinment = () => {
    closeNav();
    history.push("/appointments-page");
  };

  const handleSchedule = () => {
    closeNav();
    history.push("/schedule-page");
  };

  const handleLogout = () => {
    dispatch(logout());
    history.push('/');
  };

  const location = useLocation();
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };
  
  return (
    <div className={`side-nav-container ${isOpen ? "active" : ""}`}>
      <button className="toggle-button" onClick={toggleNav}>
        {isOpen ? <MdOutlineCancel /> : <RxHamburgerMenu />}
      </button>

      <div className="side-nav-logo">
        <img src={sidenavLogo} alt='Sidenav Logo' />
      </div>
      <div className="side-nav-content">
        <div className="side-nav-links">

          <div className={`side-nav-details ${isActive("/")}`} onClick={handleDashboard}>
            <LuLayoutDashboard />
            <p>Dashboard</p>
          </div>


          {roleId === 1 && (
            <>

              <div className={`side-nav-details ${isActive("/hero-page")}`} onClick={HandleHeroPage}>
                <SiPetsathome />
                <p>Hero Page </p>
              </div>

              <div className={`side-nav-details ${isActive("/subCategories-page")}`} onClick={HandleSubCategories}>
                <TbCategoryPlus />
                <p>SubCategories </p>
              </div>

              <div className={`side-nav-details ${isActive("/product-management")} ${isActive("/add-product")}`} onClick={handleProductManagement}>
                <PiShoppingCartBold />
                <p>Product Management</p>
              </div>

              <div className={`side-nav-details ${isActive("/order-management")} ${isActive("/view-order")}`} onClick={handleOrderManagement}>
                <GiShoppingCart />
                <p>Order Management</p>
              </div>

              <div className={`side-nav-details ${isActive("/user-management")} ${isActive("/add-user")}`} onClick={handleUserManagement}>
                <PiUsersThreeDuotone />
                <p>User Management</p>
              </div>

              <div className={`side-nav-details ${isActive("/vendor-management")} ${isActive("/add-vendor")}`} onClick={handleVendorManagement}>
                <GrUserWorker />
                <p>Vendor Management</p>
              </div>

              <div className={`side-nav-details ${isActive("/veterinarian-page")} ${isActive("/add-veterinarian")}`} onClick={handleVeterinarian}>
                <FaUserDoctor />
                <p>Veterinarian Management</p>
              </div>

              <div className={`side-nav-details ${isActive("/payment-page")} ${isActive("/add-payment")}`} onClick={handlePayment}>
                <LiaCcAmazonPay />
                <p>Payments</p>
              </div>

              <div className={`side-nav-details ${isActive("/refund-page")} ${isActive("/add-refund")}`} onClick={handleRefund}>
                <LiaCcAmazonPay />
                <p>Refund Request</p>
              </div>

              <div className={`side-nav-details ${isActive("/blog-page")} ${isActive("/addblog-page")}`} onClick={handleBlog}>
                <LiaBlogSolid />
                <p>Blog </p>
              </div>

              <div className={`side-nav-details ${isActive("/testimonials-page")} ${isActive("/testimonials-add")}`} onClick={handleTestimonials}>
                <SiTestinglibrary />
                <p>Testimonials </p>
              </div>
              
              <div className={`side-nav-details ${isActive("/review-page")}`} onClick={handleReviewModeration}>
                <BsPersonWorkspace />
                <p>Review Moderation</p>
              </div>
            </>
          )}


          {roleId === 2 && (
            <>
              <div className={`side-nav-details ${isActive("/product-management")} ${isActive("/add-product")}`} onClick={handleProductManagement}>
                <PiShoppingCartBold />
                <p>Product Management</p>
              </div>

              <div className={`side-nav-details ${isActive("/order-management")} ${isActive("/view-order")}`} onClick={handleOrderManagement}>
                <GiShoppingCart />
                <p>Order Management</p>
              </div>

              <div className={`side-nav-details ${isActive("/return-orders")}`} onClick={handleReturnOrder}>
                <GiReturnArrow />
                <p>Return Orders</p>
              </div>

              <div className={`side-nav-details ${isActive("/cancel-orders")}`} onClick={handleCancelOrder}>
                <TbDeviceMobileCancel />
                <p>Cancel Orders</p>
              </div>

              <div className={`side-nav-details ${isActive("/inventory-management")}`} onClick={handleInventoryManagement}>
                <MdOutlineInventory2 />
                <p>Inventory Management</p>
              </div>

              <div className={`side-nav-details ${isActive("/payment-conformation")}`} onClick={handlePaymentConformation}>
                <LiaCcAmazonPay />
                <p>Payments</p>
              </div>

            </>
          )}


          {roleId === 4 && (
            <>

              <div className={`side-nav-details  ${isActive("/appointments-page")}`} onClick={handleAppoinment} >
                <BsCalendar4Event />
                <p>Appointments</p>
              </div>

              <div className={`side-nav-details ${isActive("/schedule-page")}`} onClick={handleSchedule} >
                <BsCalendarDate />
                <p>Shedule</p>
              </div>


            </>
          )}

        </div>



        <div className="logout-button">
          <div className={`side-nav-details ${isActive("/")}`} onClick={handleLogout}>
            <SlLogout />
            <p>Logout</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideNav;
