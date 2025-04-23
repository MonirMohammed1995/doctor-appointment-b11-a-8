
export const getAppointments = () => {
  const stored = localStorage.getItem('appointments');
  return stored ? JSON.parse(stored) : [];
};
  
export const saveAppointments = (appointments) => {
  localStorage.setItem("appointments", JSON.stringify(appointments));
};
  
 const addAppointments = (appointments) => {
    const current = getAppointments();
    current.push(appointments);
    saveAppointments(current);
  };
  
 const cancelAppointments = (id) => {
    const updated = getAppointments().filter(app => app.id !== id);
    saveAppointments(updated);
  };
  
  export {addAppointments,cancelAppointments};