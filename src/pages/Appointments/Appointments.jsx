import React, { useEffect, useState } from 'react';
import { cancelAppointments, getAppointments } from '../../Utility/localStorage';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedAppointments = getAppointments();
    if (!storedAppointments || storedAppointments.length === 0) {
      toast.error("No appointments found. Redirecting to booking page...");
      // Small delay to show toast
      navigate('/bookings');
    } else {
      setAppointments(storedAppointments);
    }
  }, [navigate]);

  const handleCancel = (id) => {
    cancelAppointments(id);
    const updated = getAppointments();
    setAppointments(updated);
    toast.error('Appointment has been canceled');

    if (updated.length === 0) {
      navigate('/bookings'); // delay so toast can show
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto bg-[#EFEFEF] min-h-screen">
      <h2 className="text-2xl font-bold text-center mb-4">My Today Appointments</h2>
      <p className="text-center text-gray-500 mb-6">
        Our platform connects you with vetted, experienced doctors across various specialties — all at your convenience.
      </p>

      {appointments.map((doctor) => (
        <div
          key={doctor.id}
          className="rounded-xl p-4 mb-4 shadow hover:shadow-md transition bg-white"
        >
          <div className="flex items-center justify-between gap-4 border-b-2 border-dashed border-base-300 mb-4">
            <div>
              <h3 className="text-2xl font-bold">Dr. {doctor.name}</h3>
              <p className="text-gray-700">{doctor.education}</p>
              <p className="text-base text-gray-600">Institute: {doctor.workplace}</p>
            </div>
            <div className="py-8 mt-2">
              <h3 className="font-bold text-xl text-gray-800 mb-2">
                Appointment Fee: {doctor.fee} Taka + Vat
              </h3>
            </div>
          </div>
          <div>
            <button
              onClick={() => handleCancel(doctor.id)}
              className="text-red-500 border border-red-400 px-4 py-1 rounded-full hover:bg-red-100 font-medium text-center w-full"
            >
              Cancel Appointment
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Appointments;
