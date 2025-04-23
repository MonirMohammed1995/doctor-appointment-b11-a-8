
export const getAppointments = () => {
    const data = localStorage.getItem('appointments');
    return data ? JSON.parse(data) : [];
  };
  
  export const saveAppointments = (appointments) => {
    localStorage.setItem('appointments', JSON.stringify(appointments));
  };
  
  export const addAppointment = (appointment) => {
    const current = getAppointments();
    current.push(appointment);
    saveAppointments(current);
  };
  
  export const cancelAppointment = (id) => {
    const updated = getAppointments().filter(app => app.id !== id);
    saveAppointments(updated);
  };
  