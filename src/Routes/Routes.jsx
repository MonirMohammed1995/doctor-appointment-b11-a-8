import React from 'react';
import {
    createBrowserRouter,
  } from "react-router";
import Root from '../pages/Root/Root';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import Home from '../pages/Home/Home';
import Booking from '../pages/Bookings/Booking';
import Blogs from '../pages/Blogs/Blogs';
import Contact from '../pages/Contact/Contact';
import DoctorDetails from '../pages/DoctorDetails/DoctorDetails';

 export const router = createBrowserRouter([
    {
      path: "/",
      Component:Root,
      errorElement: <ErrorPage></ErrorPage>,
      children:[
        {
            index: true,
            loader:()=>fetch('doctors.json'),
            path: "/",
            Component: Home
        },
        {
          path:'/bookings',
          Component: Booking
        },
        {
          path:'/blogs',
          Component:Blogs
        },
        {
          path:'/contact',
          Component:Contact
        },
        {
          path:'/doctorDetails/:doctorId',
          loader:()=>fetch('doctors.json'),
          Component:DoctorDetails
        }
      ]
    },
  ]);