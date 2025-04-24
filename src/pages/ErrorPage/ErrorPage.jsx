import React from 'react';
import { NavLink } from 'react-router-dom';

const ErrorPage = () => {
    return (
        <div className='bg-[#EFEFEF] rounded-2xl p-5 max-h-screen'>
            <div className='p-2 flex justify-center'>
                <img className='rounded-2xl w-lg' src="https://i.postimg.cc/zfbrZmtm/error.png" alt="Error" />
            </div>
            <div className='text-center space-y-4'>
                <h1 className='text-5xl font-bold text-red-400'>404 Error</h1>
                <h1 className='text-3xl text-gray-800'>Oops! Something went wrong. <br />No Doctors found got to the right directory</h1>
                <p className='text-lg text-gray-600'>The page you are looking for might have been removed or is temporarily unavailable. refresh your page again</p>
                <NavLink to='/'><button className='btn btn-secondary my-3'>Go back to Home</button></NavLink>
            </div>
        </div>
    );
};

export default ErrorPage;