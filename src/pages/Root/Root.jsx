import React from 'react';
import Navbar from '../../components/Header/Navbar';
import { Outlet, useNavigation } from 'react-router-dom'; // <-- Use from 'react-router-dom'
import Footer from '../../components/Footer/Footer';
import Spinner from '../../components/Spinner/Spinner';
import { Toaster } from 'react-hot-toast'; 

const Root = () => {
    const navigation = useNavigation();

    return (
        <div className='max-w-11/12 mx-auto'>
            <Navbar />
            <Toaster position="top-right" reverseOrder={false} />
            {navigation.state === "loading" && <Spinner />}
            <Outlet />
            <Footer />
        </div>
    );
};

export default Root;
