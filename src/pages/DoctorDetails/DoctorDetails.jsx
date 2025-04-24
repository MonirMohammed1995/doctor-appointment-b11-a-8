import React from 'react';
import { IoWarningOutline } from "react-icons/io5";
import { FaRegistered } from 'react-icons/fa';
import { useLoaderData, useNavigate, useParams } from 'react-router';
import { getAppointments, saveAppointments } from '../../Utility/localStorage';
import toast from 'react-hot-toast';


const DoctorDetails = () => {
    const { doctorId } = useParams();
    const docID = parseInt(doctorId);
    const data = useLoaderData();
    const singleDoctorProfile = data.find(doctor => doctor.id === docID);

    const {
        image_url, name, education, speciality, workplace, registration_number,
        availability_badge, designation, fee, experience
    } = singleDoctorProfile;

    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    const isAvailableToday = availability_badge.includes(today);

    const navigate=useNavigate();

    const addAppointments = (appointments) => {
        const current = getAppointments();
        const todayDate = new Date().toDateString();
      
        const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
        const isAvailableToday = appointments.availability_badge.includes(today);
      
        const exists = current.find(app => 
          app.id === appointments.id && app.date === todayDate
        );
      
        if (!isAvailableToday) {
          return { status: 'not-available' };
        }
      
        if (exists) {
          return { status: 'already-booked' };
        }
      
        const newAppointment = {
          ...appointments,
          date: todayDate
        };
      
        current.push(newAppointment);
        saveAppointments(current);
        return { status: 'success' };
      };
      
      const handleAppointmentClick = (doctor) => {
        const result = addAppointments(doctor);
      
        if (result.status === 'success') {
          toast.success(`Appointment booked with Dr. ${doctor.name}`);
          navigate('/appointments');
        } else if (result.status === 'already-booked') {
          toast.error(`You've already booked an appointment with Dr. ${doctor.name} today.`);
        } else if (result.status === 'not-available') {
          toast.error(`Dr. ${doctor.name} is not available today. Please try another day.`);
        }
      };
      
    return (
        <div className='bg-[#EFEFEF] py-10 rounded-2xl px-5'>
            <div className='bg-white rounded-2xl text-center text-gray-800 py-10'>
                <h1 className='text-3xl font-bold'>Doctor's Profile Details</h1>
                <p className="text-gray-600 text-lg p-10">
                    Dr. {name} is a {designation} {speciality} at {workplace}. With {experience} of experience and a fee of {fee} BDT, holds degrees like {education}. Available on {availability_badge.join(', ')}.
                </p>
            </div>

            <div className='flex justify-center gap-10 mt-6 p-8 bg-white rounded-2xl'>
                <img className='rounded-2xl w-1/3' src={image_url} alt="" />
                <div className='w-2/3 p-4'>
                    <h1 className='text-4xl font-bold text-gray-800'>Dr. {name}</h1>
                    <h4 className='font-semibold text-lg mb-4'>{designation}</h4>
                    <p className='font-semibold text-gray-600 text-xl mb-4'>{speciality}</p>
                    <h4 className='text-xl text-gray-600'>Education:</h4>
                    <p className='font-semibold text-lg'>{education}</p>

                    <div className='py-4 border-b-3 border-base-300 border-dashed'>
                        <h4 className='font-semibold text-xl'><span className='text-gray-600'>Working at:</span> {workplace}</h4>
                        <p className='text-xl text-green-600 font-semibold flex gap-3 items-center py-4'><span className="text-xl text-green-600">
                                    <FaRegistered />
                                  </span> BD-DR-{registration_number}</p>
                    </div>

                    <p className='font-semibold text-xl text-gray-900 mt-4'>
                        Availability: {availability_badge.map((day, index) => (
                            <span
                                key={index}
                                className="mr-2 px-3 text-lg rounded-full bg-yellow-100 border border-yellow-500 text-yellow-500"
                            >
                                {day}
                            </span>
                        ))}
                    </p>

                    <h3 className='text-xl mt-8'>
                        <span className='text-black font-bold'>Consultation Fee: </span>
                        <span className='text-gray-800 font-bold'>Tk {fee}/= </span>
                        <span className='text-gray-600'>(VAT included)</span>
                    </h3>
                    
                </div>
            </div>

            <div className='bg-white mt-6 rounded-2xl py-6'>
                <h2 className='text-3xl text-gray-900 border-b-2 mx-8 border-base-300 border-dashed p-7 text-center'>
                    Booking an Appointment
                </h2>
                <div className='flex justify-between py-5 px-10 items-center border-b mx-8 border-base-300'>
                    <h3 className='text-xl font-bold text-gray-800'>Availability:</h3>
                    <div className='mt-6'>
                        {isAvailableToday ? (
                            <p className=" bg-green-100  rounded-4xl px-2 border text-green-600 text-base font-semibold">
                                Doctor is Available Today
                            </p>
                        ) : (
                            <p className=" bg-red-100  rounded-4xl px-2 border text-red-500 text-base font-semibold">
                                Doctor is not Available Today 
                            </p>
                        )}
                    </div>
                </div>
                <div className='w-11/12 mx-auto my-5 space-y-4'>
                <p className='text-base text-center bg-yellow-100 px-4 rounded-4xl text-yellow-500 flex gap-2 items-center'> <span className='text-lg'><IoWarningOutline /></span> Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</p>
                <button onClick={() => handleAppointmentClick(singleDoctorProfile)} className='btn btn-primary text-white w-full rounded-4xl text-lg  text-center'>Book Appointment Now</button>
                </div>
            </div>
        </div>
    );
};

export default DoctorDetails;