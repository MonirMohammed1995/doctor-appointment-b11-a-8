import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation(); // 👈 Access current path

  const links = (
    <>
      <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? "text-blue-600 font-bold" : "text-gray-900"}
      >
        <li>Home</li>
      </NavLink>

      <NavLink 
        to="/bookings"
        className={() =>
          location.pathname.startsWith('/bookings') || location.pathname.startsWith('/appointments')
            ? "text-blue-600 font-bold"
            : "text-gray-900"
        }
      >
        <li>My Bookings</li>
      </NavLink>

      <NavLink 
        to="/blogs" 
        className={({ isActive }) => isActive ? "text-blue-600 font-bold" : "text-gray-900"}
      >
        <li>Blogs</li>
      </NavLink>

      <NavLink 
        to="/contact" 
        className={({ isActive }) => isActive ? "text-blue-600 font-bold" : "text-gray-900"}
      >
        <li>Contact Us</li>
      </NavLink>
    </>
  );

  return (
    <div className="navbar bg-[#EFEFEF] shadow-sm px-4 rounded-lg">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M4 6h16M4 12h8m-8 6h16" 
              />
            </svg>
          </div>
          <ul 
            tabIndex={0} 
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow text-lg font-semibold"
          >
            {links}
          </ul>
        </div>
        <a className="btn btn-ghost text-2xl flex items-center">
          <img className="w-8 h-8" src="https://i.postimg.cc/Rh2Wqq5Z/logo.png" alt="logo" />
          DoctorsAppointment
        </a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-6 text-lg font-semibold">
          {links}
        </ul>
      </div>

      <div className="navbar-end">
        <a className="btn btn-primary text-white rounded-4xl">Emergency</a>
      </div>
    </div>
  );
};

export default Navbar;
