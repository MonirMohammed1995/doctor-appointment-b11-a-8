import React, { Suspense, useState } from 'react';
import Doctor from '../Doctor/Doctor';

const Doctors = ({ data }) => {
  const [showAll, setShowAll] = useState(false);

  // Show either 6 or all doctors based on toggle
  const visibleDoctors = showAll ? data : data.slice(0, 6);

  const handleToggle = () => {
    setShowAll(!showAll);
  };

  return (
    <div className='bg-[#EFEFEF] rounded-lg space-y-4 p-4'>
      {/* Header */}
      <div className='text-center max-w-11/12 mx-auto'>
        <h1 className='text-3xl font-bold'>Our Best Doctors</h1>
        <p className='text-lg text-gray-700'>
          Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
        </p>
      </div>

      {/* Doctor Cards */}
      <div>
        <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
          <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-6 px-8'>
            {visibleDoctors.map((singleDoctorProfile) => (
              <Doctor key={singleDoctorProfile.id} singleDoctorProfile={singleDoctorProfile} />
            ))}
          </div>

          {/* Toggle Button */}
          {data.length > 6 && (
            <div className='text-center py-5'>
              <button
                onClick={handleToggle}
                className='btn btn-primary text-white rounded-4xl px-14 py-5'
              >
                {showAll ? 'Show Less' : 'View All'}
              </button>
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
};

export default Doctors;
