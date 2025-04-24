import React, { useEffect, useState } from "react";
import {
  cancelAppointments,
  getAppointments,
} from "../../Utility/localStorage";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedAppointments = getAppointments();
    if (!storedAppointments || storedAppointments.length === 0) {
      toast.error("No appointments found. Redirecting to booking page...");
      {
        setTimeout(()=>{
          navigate("/bookings");
        },1500);
      }
    } else {
      setAppointments(storedAppointments);
    }
  }, [navigate]);

  const handleCancel = (id) => {
    cancelAppointments(id);
    const updated = getAppointments();
    setAppointments(updated);
    toast.error("Appointment has been canceled");

    if (updated.length === 0) {
      setTimeout(()=>{
        navigate("/bookings");
      },1500);
    }
  };

  const getColorById = (id) => {
    const colors = [
      "#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0",
      "#9966FF", "#FF9F40", "#00C49F", "#FF4444",
      "#AA66CC", "#33B5E5", "#FFBB28", "#8884d8",
    ];
    return colors[id % colors.length];
  };

  const ConeBar = (props) => {
    const { x, y, width, height, fill } = props;
    const centerX = x + width / 2;
    const baseY = y + height;
  
    const path = `
      M${x},${baseY}
      Q${centerX},${y + height * 0.8} ${centerX},${y} 
      Q${centerX},${y + height * 0.8} ${x + width},${baseY}
      Z
    `;
  
    return <path d={path} stroke="none" fill={fill} />;
  };
  
  

  return (
    <div className="p-6 mx-auto bg-[#EFEFEF]">
      
      {appointments.length > 0 && (
        <div className="bg-white rounded-xl p-4 shadow mb-6 max-w-10/12 mx-auto">
          <h3 className="text-2xl font-semibold mb-2 text-center">
            Doctor Fee Chart
          </h3>
          <div className="p-6">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={appointments}
              margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name"
              tickFormatter={(name) => `Dr. ${name}`}
              />
              <YAxis />
              <Tooltip />
              <Bar dataKey="fee"
               shape={<ConeBar />}

              >
                {appointments.map((doctor, index) => (
                  <Cell key={`cell-${index}`} fill={getColorById(doctor.id)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Heading */}
      <h2 className="text-3xl font-bold text-center mb-4 mt-4">
        My Today Appointments
      </h2>
      <p className="text-center text-gray-500 mb-6">
        Our platform connects you with vetted, experienced doctors across
        various specialties — all at your convenience.
      </p>

      {appointments.map((doctor) => (
        <div
          key={doctor.id}
          className="rounded-xl p-4 mb-4 shadow hover:shadow-md transition bg-white max-w-10/12 mx-auto"
        >
          <div className="flex items-center justify-between gap-4 border-b-2 border-dashed border-gray-300 mb-4">
            <div>
              <h3 className="text-2xl font-bold">Dr. {doctor.name}</h3>
              <p className="text-gray-700">{doctor.education}</p>
              <p className="text-base text-gray-600">
                Institute: {doctor.workplace}
              </p>
            </div>
            <div className="py-8 mt-2">
              <h3 className="font-bold text-xl text-gray-800 mb-2">
                Appointment Fee: {doctor.fee} Taka + VAT
              </h3>
            </div>
          </div>
          <button
            onClick={() => handleCancel(doctor.id)}
            className="text-red-500 border border-red-400 px-4 py-1 rounded-full hover:bg-red-100 font-medium w-full text-center"
          >
            Cancel Appointment
          </button>
        </div>
      ))}
    </div>
  );
};

export default Appointments;
