import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

import doctorIcon from '../../assets/success-doctor.png';
import patientsIcon from '../../assets/success-patients.png';
import reviewIcon from '../../assets/success-review.png';
import staffIcon from '../../assets/success-staffs.png';

const stats = [
  { icon: doctorIcon, end: 199, label: 'Total Doctors' },
  { icon: patientsIcon, end: 467, label: 'Total Reviews' },
  { icon: reviewIcon, end: 1900, label: 'Patients' },
  { icon: staffIcon, end: 300, label: 'Total Staffs' },
];

const ScrollStats = () => {
  return (
    <section className="bg-[#EFEFEF] py-16 px-4 rounded-2xl">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2 text-center">
          We Provide Best Medical Services
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto mb-10 text-center text-lg">
          Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <StatCard key={i} icon={stat.icon} end={stat.end} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ icon, end, label }) => {
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.3,
  });

  return (
    <div
      ref={ref}
      className="bg-white rounded-xl shadow p-8 transition-transform duration-300 hover:scale-105"
    >
      <img src={icon} alt={label} className="w-12 h-12 mb-4" />
      <div className="text-4xl font-bold text-gray-900">
        {inView ? <CountUp end={end} duration={2} /> : 0}+
      </div>
      <p className="text-gray-600 text-lg mt-2">{label}</p>
    </div>
  );
};

export default ScrollStats;
