import React, { useEffect, useState } from 'react';
import Blog from '../Blog/Blog';

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch('blogs.json')
      .then(res => res.json())
      .then(data => setBlogs(data));
  }, []);

  return (
    <div className='bg-[#EFEFEF] p-6 rounded-2xl'>
      <h1 className='text-center text-3xl font-bold mb-6'>My Blogs</h1>
      <p className='text-center text-gray-600 text-base mb-6'>Let's basic concept to become a good developer</p>
      {blogs.map((blog, index) => (
        <Blog key={index} blog={blog} />
      ))}
    </div>
  );
};

export default Blogs;
