import React from 'react';

const Banner = () => {
    return (
        <div className='bg-[#EFEFEF] p-10 rounded-lg'>
            <div className='bg-linear-to-t to-[#EFEFEF] from-white rounded-lg text-center max-w-7xl mx-auto border-2 border-white p-4 py-7'>
            <div className=' space-y-8'>
                <h1 className='text-4xl font-bold'>Dependable Care, Backed by Trusted <br />Professionals.</h1>
                <p className='text-lg text-gray-700'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
                <form className='flex gap-3 justify-center' action="">
                    <input type="text" placeholder="Search any Doctor" className="input input-md rounded-4xl border-none" />
                    <input className='btn btn-primary text-white rounded-4xl' type="submit" value="Search Now" />
                </form>
            </div>
            <div className='flex gap-3 mt-6'>
                <img className='w-1/2' src="https://i.postimg.cc/5ybC7vrQ/banner-img-1.png" alt="Banner1" />
                <img className='w-1/2 rounded-2xl' src="https://i.postimg.cc/h46JQLC4/bannaer-2.jpg" alt="Banner2" />
            </div>
            </div>            
        </div>
    );
};

export default Banner;