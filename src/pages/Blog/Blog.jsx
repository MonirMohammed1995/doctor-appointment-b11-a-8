import React from 'react';
import { MdDateRange } from "react-icons/md";

const Blog = ({blog}) => {
    return (
        <div className="bg-white px-6 rounded-2xl shadow mb-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-2 py-3">
                {blog.id}. {blog.question}
            </h2>
            <p className="text-gray-700 border-t-2 border-b-2 border-base-300 border-dashed py-4 text-lg"><span className=' text-gray-900 font-bold'>Answer:</span> {blog.answer}</p>
            <p className='text-gray-700 text-lg flex items-center gap-2 py-3 font-semibold'><span className='text-2xl text-green-400'><MdDateRange /> </span>Added at: {blog.date}</p>
        </div>
    );
};

export default Blog;