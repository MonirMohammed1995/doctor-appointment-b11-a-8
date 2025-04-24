import React from 'react';
import Banner from '../../components/Banner/Banner';
import Doctors from '../Doctors/Doctors';
import Counters from '../../components/Counters/Counters';
import { useLoaderData } from 'react-router-dom';

const Home = () => {
  const data = useLoaderData();
  const doctorList = Array.isArray(data) ? data : data?.doctors || [];

  return (
    <div>
      <Banner />
      <Doctors data={doctorList} />
      <Counters />
    </div>
  );
};

export default Home;