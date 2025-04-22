import React from 'react';
import { FaRegistered } from 'react-icons/fa';
import { Link } from 'react-router';

const Doctor = ({ singleDoctorProfile }) => {
  const {
    id,
    image_url,
    name,
    education,
    registration_number,
    availability_badge,
    experience,
  } = singleDoctorProfile;

  const isAvailable = availability_badge && availability_badge.length > 0;

  return (
    <div className="card bg-base-100 w-86 shadow-sm">
      <figure className="p-4 bg-gray-200">
        <img src={image_url} alt="" className="w-36 rounded-4xl" />
      </figure>

      <div className="card-body">
        <div className='flex gap-6'>
            {/* Availability Status Badge */}
        <div className="pb-2">
          <span
            className={`px-3 py-1 text-sm rounded-full ${
              isAvailable
                ? 'bg-green-100 text-green-800 border border-green-800'
                : 'bg-red-100 text-red-800 border border-red-800'
            }`}
          >
            {isAvailable ? 'Available' : 'Not Available'}
          </span>
        </div>

        {/* Optional: Experience Badge */}
        {experience && (
          <div className="pb-2">
            <span className="px-3 py-1 text-sm rounded-full bg-blue-100 border border-blue-800 text-blue-800 font-semibold">
              {experience}
            </span>
          </div>
        )}

        </div>
        <h2 className="card-title text-2xl text-gray-800">Dr. {name}</h2>
        <h3 className="text-md text-gray-600 font-semibold border-b-2 border-dashed border-gray-400 pb-5">
          {education}
        </h3>

        {/* Registration Number */}
        <p className="flex items-center gap-2 text-gray-600 py-2">
          <span className="text-xl">
            <FaRegistered />
          </span>{' '}
          BD-DR-{registration_number}
        </p>

        <Link className='w-full' to={`/doctorDetails/${id}`}><button className="btn btn-outline btn-info rounded-4xl w-full">
          View Details
        </button></Link>
      </div>
    </div>
  );
};

export default Doctor;
