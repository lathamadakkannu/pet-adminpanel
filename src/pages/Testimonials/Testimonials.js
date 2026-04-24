import React, { useState, useEffect } from 'react';
import './Testimonials.scss';
import { LuFileEdit } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaPlus } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import Loading from '../../components/Loading/Loading';
import { useHistory } from 'react-router-dom';
import Pagination from '../../utils/Pagenation/Pagenation';
import { FaSearch } from "react-icons/fa";
import { deleteBlog,  deleteTestimonial,  getAllTestimonials } from '../../services/api';


function Testimonials() {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(false);
  const history = useHistory();
  const [searchTerm, setSearchTerm] = useState('');

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 8;


  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      const response = await getAllTestimonials();
      setTestimonials(response);
      console.log(response);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {

    fetchTestimonials();
  }, []);



  const handleEditClick = (testimonials) => {
    history.push({
      pathname: '/testimonials-add',
      state: { testimonials },
    });
  };

  const handleDeleteClick = (testimonials) => {
    setSelectedUser(testimonials);
    setIsDeleteModalOpen(true);
  };


  const handleCloseModal = () => {
    setIsDeleteModalOpen(false);
    setSelectedUser(null);
  };


  const handleDelete = () => {
    if (selectedUser) {
      setLoading(true);
      handleCloseModal();
      deleteTestimonial(selectedUser.id)
        .then(() => {
          fetchTestimonials();
          handleCloseModal();
          console.log("Delete Successfully");
        })

        .catch(error => {
          console.error('Error deleting blog:', error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };


  const filteredtesTimonials = testimonials.filter(testimonials =>
    testimonials.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    testimonials.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pageCount = Math.ceil(filteredtesTimonials.length / itemsPerPage);

  const paginatedTestimonials = filteredtesTimonials.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );


  return (
    <div className='Testimonials-page'>
      {loading && <Loading />}
      {!loading && (
        <div className='Testimonials-container box-shadow'>
          <div className='Testimonials-head p-15'>
            <h2>Testimonials</h2>
            <div className="btns">
              <Link to="/testimonials-add">
                <span style={{ gap: '5px', cursor: 'pointer' }}>
                  <FaPlus /> Add Testimonials
                </span>
              </Link>
            </div>
          </div>
          <div className="table-filters">
            <div className="search-filter">
              <label htmlFor="searchName">
                <FaSearch />
              </label>
              <input
                type="text"
                id="searchName"
                placeholder="Search Testimonials..."
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>
          <div className="Testimonials-content">
            <div className="Testimonials-content1" style={{ overflowX: "auto" }}>
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Description</th>
                    <th>ActiveStatus</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedTestimonials.length > 0 ? (
                    paginatedTestimonials.map((testimonials, index) => (
                      <tr key={index}>
                        <td className="text-left">{testimonials.name.length > 20 ? testimonials.name.substring(0, 20) + "....." : testimonials.name}</td>
                        <td className="text-left">
                          {testimonials.description.length > 20 ? testimonials.description.substring(0, 20) + "....." : testimonials.description}
                        </td>
                        <td className="text-center">
                          <p className={testimonials.activeStatus ? "active" : "inactive"}>
                            {testimonials.activeStatus ? "Active" : "Inactive"}
                          </p>
                        </td>
                        <td className="icons text-center">
                          <LuFileEdit title="Edit" onClick={() => handleEditClick(testimonials)} />
                          <RiDeleteBin6Line title="Delete" onClick={() => handleDeleteClick(testimonials)} />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">No Testimonials available</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <Pagination
              currentPage={currentPage}
              pageCount={pageCount}
              setCurrentPage={setCurrentPage}
            />
          </div>


          {isDeleteModalOpen && selectedUser && (
            <div className="screen">
              <div className="screen-container delete-popup">
                <h3>Confirm Deletion</h3>
                <p className='dlt-content'>Are you sure you want to delete {selectedUser.name}?</p>
                <button className="delete btn" onClick={handleDelete}>Yes, Delete</button>
                <button className="canceled-btn" onClick={handleCloseModal}>No, Cancel</button>
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}

export default Testimonials;
