import React from 'react';
import { Link } from 'react-router';

const Contact = () => {
    return (
        <div className='bg-[#EFEFEF] rounded-2xl p-6'>
            <div className='flex justify-center p-4'>
            <img className='rounded-2xl max-w-lg' src="https://i.postimg.cc/rFpb5wFc/istockphoto-1404059706-612x612.jpg" alt="404" />
            </div>
            <div className='text-center space-y-4'>
                <h1 className='text-3xl text-red-400 font-bold'>404- Page not Found</h1>
                <p className='text-gray-600 font-semibold'>Opp's! The page you are looking for doesn't exist</p>
                <Link to='/'><button className='btn btn-primary text-white'>Go back Home</button></Link>
            </div>
        </div>
    );
};

export default Contact;