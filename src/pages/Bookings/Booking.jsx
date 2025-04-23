import React from 'react';
import { Link } from 'react-router';

const Booking = () => {
    return (
        <div className='text-center space-y-6 bg-[#EFEFEF] rounded-2xl py-15 px-10'>
            <h1 className='text-3xl font-bold text-gray-800'>You have not Book any Appointment yet</h1>
            <p className='text-base text-gray-700'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
            <Link to='/'><button className='btn btn-primary text-white'>Book an Appointment</button></Link>
        </div>
    );
};

export default Booking;