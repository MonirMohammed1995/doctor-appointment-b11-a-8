import React, { Suspense, useState } from 'react';
import Doctor from '../Doctor/Doctor';

const Doctors = ({ data }) => {
  const [showAll, setShowAll] = useState(false);
  const doctorArray = Array.isArray(data) ? data : [];
  const visibleDoctors = showAll ? doctorArray : doctorArray.slice(0, 6);
  const handleToggle = () => {
    setShowAll((prev) => !prev);
  };

  return (
    <div className="bg-[#EFEFEF] rounded-lg space-y-4 p-4">
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold">Our Best Doctors</h1>
        <p className="text-lg text-gray-700">
          Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
        </p>
      </div>

      <div>
        <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-6 px-8">
            {visibleDoctors.length > 0 ? (
              visibleDoctors.map((singleDoctorProfile) => (
                <Doctor key={singleDoctorProfile.id} singleDoctorProfile={singleDoctorProfile} />
              ))
            ) : (
              <p className="text-center text-gray-600 col-span-full">No doctor data available.</p>
            )}
          </div>

          {doctorArray.length > 6 && (
            <div className="text-center py-5">
              <button
                onClick={handleToggle}
                className="btn btn-primary text-white rounded-full px-14 py-3"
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
