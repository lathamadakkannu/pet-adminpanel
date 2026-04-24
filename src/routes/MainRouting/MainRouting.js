import React from 'react';
import './MainRouting.scss';
import { useSelector } from 'react-redux';
import { selectAuth } from '../../redux/slices/authSlice';
import { HashRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import Dashboard from '../../pages/Dashboard/Dashboard';
import SideNav from '../../components/SideNav/SideNav';
import Navbar from '../../components/Navbar/Navbar';
import UserManagement from '../../pages/UserManagement/UserManagement';
import VendorManagement from '../../pages/VendorManagement/VendorManagement';
import OrderManagement from '../../pages/OrderManagement/OrderManagement';
import Reviews from '../../pages/Reviews/Reviews';
import Settings from '../../pages/Settings/Settings';
import AddUser from '../../pages/UserManagement/AddUser/AddUser';
import AddVendor from '../../pages/VendorManagement/AddVendor/AddVendor';
import ProductManagement from '../../pages/ProductManagement/ProductManagement';
import AddProduct from '../../pages/ProductManagement/AddProduct/AddProduct';
import InventoryManagement from '../../pages/InventoryManagement/InventoryManagement';
import Messages from '../../pages/Messages/Messages';
import NotificationManagement from '../../pages/NotificationManagement/NotificationManagement';
import VendorProfile from '../../pages/Vendor/VendorProfile';
import Blog from '../../pages/Blog/Blog';
import AddBlog from '../../pages/Blog/AddBlog/AddBlog';
import Categories from '../../pages/Categories/Categories';
import SubCategories from '../../pages/Categories/SubCategories/SubCategories';
import ViewOrder from '../../pages/OrderManagement/ViewOrder/ViewOrder';
import HeroPage from '../../pages/HeroPage/HeroPage';
import PaymentPage from '../../pages/Payments/PaymentPage';
import AddPayment from '../../pages/Payments/AddPayment/AddPayment';
import PaymentConformation from '../../pages/PaymentConformation/PaymentConformation';
import ReturnPage from '../../pages/ReturnPage/ReturnPage';
import Cancel from '../../pages/CancelPage/Cancel';
import Refund from '../../pages/Refund/Refund';
import AddRefund from '../../pages/Refund/AddRefund/AddRefund';
import Veterinarian from '../../pages/VeterinarianManagement/Veterinarian';
import AddVeterinarian from '../../pages/VeterinarianManagement/AddVeterinarian/AddVeterinarian';
import Appointments from '../../pages/Appointments/Appointments';
import Schedule from '../../pages/Schedule/Schedule';
import VeterinarianProfile from '../../pages/VeterinarianProfile/VeterinarianProfile';
import Testimonials from '../../pages/Testimonials/Testimonials';
import TestimonialsAdd from '../../pages/Testimonials/TestimonialsAdd/TestimonialsAdd';
import UserProfile from '../../pages/UserProfile/UserProfile';



const MainRouting = () => {

    const auth = useSelector(selectAuth);

    if (!auth.isAuthenticated) {
        return <Redirect to="/" />;

    }

    return (
        <Router>
            <div className='app'>

                <div className='sidenav'>
                    <SideNav />
                </div>
                <div className='main'>
                    <div className='main-nav'>
                        <Navbar />
                    </div>
                    <div className='main-contents'>
                            <Switch>
                                <Route exact path='/' component={Dashboard} />
                                <Route exact path='/user-management' component={UserManagement} />
                                <Route exact path='/add-user' component={AddUser} />
                                <Route exact path='/vendor-management' component={VendorManagement} />
                                <Route exact path='/add-vendor' component={AddVendor} />
                                <Route exact path='/order-management' component={OrderManagement} />
                                <Route exact path='/view-order' component={ViewOrder} />
                                <Route exact path='/review-page' component={Reviews} />
                                <Route exact path='/blog-page' component={Blog} />
                                <Route exact path='/hero-page' component={HeroPage} />
                                <Route exact path='/addblog-page' component={AddBlog} />
                                <Route exact path='/categories-page' component={Categories} />
                                <Route exact path='/subCategories-page' component={SubCategories} />


                                <Route exact path='/product-management' component={ProductManagement} />
                                <Route exact path='/add-product' component={AddProduct} />
                                <Route exact path='/inventory-management' component={InventoryManagement} />
                                <Route exact path='/message-screen' component={Messages} />
                                <Route exact path='/notification-management' component={NotificationManagement} />
                                <Route exact path='/vendor-profile' component={VendorProfile} />
                                <Route exact path='/settings-page' component={Settings} />
                                <Route exact path='/payment-page' component={PaymentPage} />
                                <Route exact path='/add-payment' component={AddPayment} />
                                <Route exact path='/payment-conformation' component={PaymentConformation} />
                                <Route exact path='/return-orders' component={ReturnPage} />
                                <Route exact path='/cancel-orders' component={Cancel} />
                                <Route exact path='/refund-page' component={Refund} />
                                <Route exact path='/add-refund' component={AddRefund} />
                                <Route exact path='/veterinarian-page' component={Veterinarian} />
                                <Route exact path='/add-veterinarian' component={AddVeterinarian} />
                                <Route exact path='/appointments-page' component={Appointments} />
                                <Route exact path='/schedule-page' component={Schedule} />
                                <Route exact path='/veterinarian-profile' component={VeterinarianProfile} />
                                <Route exact path='/testimonials-page' component={Testimonials } />
                                <Route exact path='/testimonials-add' component={TestimonialsAdd} />
                                <Route exact path='/user-profile' component={UserProfile} />
                                <Redirect to="/" />
                            </Switch>
                    </div>
                </div>

            </div>
        </Router>
    );

};


export default MainRouting;
