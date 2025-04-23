import React from 'react';
import { getAppointments } from '../../Utility/localStorage';
import Appointments from '../Appointments/Appointments';
import Booking from '../Bookings/Booking';

const MyBookings = () => {
  const appointments = getAppointments();

  // jodi kono appointment na thake, Booking page show korbe
  if (!appointments || appointments.length === 0) {
    return <Booking />;
  }

  // jodi appointment thake, Appointments page show korbe
  return <Appointments />;
};

export default MyBookings;
