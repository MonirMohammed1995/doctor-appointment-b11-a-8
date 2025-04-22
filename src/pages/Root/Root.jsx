import React from 'react';
import Navbar from '../../components/Header/Navbar';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../../components/Footer/Footer';
import Spinner from '../../components/Spinner/Spinner';

const Root = () => {
    const navigation=useNavigation();
    return (
        <div className='max-w-11/12 mx-auto'>
            <Navbar></Navbar>
            {navigation.state==="loading"&&<Spinner />}
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;