import React, { useState, useEffect } from 'react';
import './Blog.scss';
import { LuFileEdit } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaPlus } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import Loading from '../../components/Loading/Loading';
import { useHistory } from 'react-router-dom';
import Pagination from '../../utils/Pagenation/Pagenation';
import { FaSearch } from "react-icons/fa";
import { deleteBlog, getAllBlogs, getAllCategories } from '../../services/api';


function Blog() {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const history = useHistory();
  const [searchTerm, setSearchTerm] = useState('');

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 8;

  useEffect(() => {
    fetchBlogs();
}, []);

const fetchBlogs = async () => {
    try {
        setLoading(true);
        const blogs = await getAllBlogs();
        const categories = await getAllCategories();
        const categoryMap = categories.reduce((map, category) => {
            map[category.id] = category.name;
            return map;
        }, {});

        const blogsWithCategoryNames = blogs.map(blog => ({
            ...blog,
            categoryName: categoryMap[blog.categoryId] || "No Category",
        }));

        setBlogs(blogsWithCategoryNames);
    } catch (error) {
        console.error('Error fetching data:', error);
    } finally {
        setLoading(false);
    }
};


const handleEditClick = (blog) => {
  history.push({
    pathname: '/addblog-page',
    state: { blog },
  });
};
const handleDeleteClick = (blog) => {
  setSelectedUser(blog);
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
    deleteBlog(selectedUser.id)
      .then(() => {
        fetchBlogs();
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
  setCurrentPage(0); // Reset page to 0 when searching
};

// Filter blogs based on search term
const filteredBlogs = blogs.filter(blog =>
  blog.heading.toLowerCase().includes(searchTerm.toLowerCase()) ||
  blog.shortDescription.toLowerCase().includes(searchTerm.toLowerCase())
);

// Calculate page count based on filtered blogs
const pageCount = Math.ceil(filteredBlogs.length / itemsPerPage);

// Paginate filtered blogs
const paginatedBlogs = filteredBlogs.slice(
  currentPage * itemsPerPage,
  currentPage * itemsPerPage + itemsPerPage
);


return (
  <div className='blog-page'>
    {loading && <Loading />}
    {!loading && (
      <div className='blog-container box-shadow'>
        <div className='blog-head p-15'>
          <h2>Blog</h2>
          <div className="btns">
            <Link to="/addblog-page">
              <span style={{ gap: '5px', cursor: 'pointer' }}>
                <FaPlus /> Add Blog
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
              placeholder="Search Blogs..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
        </div>
        <div className="blog-content">
          <div className="blog-content1" style={{ overflowX: "auto" }}>
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Heading</th>
                  <th>Category</th>
                  <th>Short Description</th>
                  <th>ActiveStatus</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedBlogs.length > 0 ? (
                  paginatedBlogs.map((blog, index) => (
                    <tr key={index}>
                      <td className="text-left">{blog.heading.length > 20 ? blog.heading.substring(0, 20) + "....." : blog.heading}</td>
                      <td className="text-left">{blog.categoryName || "No Category"}</td>
                      <td className="text-left">
                        {blog.shortDescription.length > 20 ? blog.shortDescription.substring(0, 20) + "....." : blog.shortDescription}
                      </td>
                      <td className="text-center">
                        <p className={blog.activeStatus ? "active" : "inactive"}>
                          {blog.activeStatus ? "Active" : "Inactive"}
                        </p>
                      </td>
                      <td className="icons text-center">
                        <LuFileEdit title="Edit" onClick={() => handleEditClick(blog)} />
                        <RiDeleteBin6Line title="Delete" onClick={() => handleDeleteClick(blog)} />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center">No Blogs available</td>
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
              <p className='dlt-content'>Are you sure you want to delete {selectedUser.heading}?</p>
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

export default Blog;
