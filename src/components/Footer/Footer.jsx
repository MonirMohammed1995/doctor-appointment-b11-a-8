import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaSquareFacebook } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";

const Footer = () => {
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
        className={({ isActive }) => isActive ? "text-blue-600 font-bold" : "text-gray-900"}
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
    <footer className="footer footer-center bg-base-200 text-base-content rounded p-10 flex flex-col">
      <a className="btn btn-ghost text-2xl flex items-center">
        <img className='w-8 h-8' src="https://i.postimg.cc/Rh2Wqq5Z/logo.png" alt="logo" />
        DoctorsAppointment
      </a>
      <nav>
        <ul className="menu menu-horizontal px-1 gap-6 text-lg font-semibold">
          {links}
        </ul>
      </nav>
      <nav>
        <div className="grid grid-flow-col gap-4 text-4xl">
          <a href='https://www.facebook.com/monirmdnayemsaju42' target='_blank'><span className='text-[#1877F2]'><FaSquareFacebook /></span></a>
          <a href='https://www.youtube.com/@limitless7995' target='_blank'><span className='text-[#FF0000]'><IoLogoYoutube /></span></a>
          <a href='https://x.com/monir_nayem' target='_blank'><span className=''><FaXTwitter /></span></a>
          <a href='https://www.linkedin.com/feed/' target='_blank'><span className='text-[#0077B5]'><FaLinkedin /></span></a>
        </div>
      </nav>
      <aside>
        <p>Copyright © {new Date().getFullYear()} - All right reserved by Medical Industries Ltd</p>
      </aside>
    </footer>
  );
};

export default Footer;
