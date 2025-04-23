import React from 'react';
import { getAppointments } from '../../Utility/localStorage';
import Appointments from '../Appointments/Appointments';
import Booking from '../Bookings/Booking';

const MyBookings = () => {
  const appointments = getAppointments();

  if (!appointments || appointments.length === 0) {
    return <Booking />;
  }

  return <Appointments />;
};

export default MyBookings;
