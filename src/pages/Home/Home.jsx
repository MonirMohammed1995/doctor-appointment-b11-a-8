import React from 'react';
import Banner from '../../components/Banner/Banner';
import Doctors from '../Doctors/Doctors';
import { useLoaderData } from 'react-router';
import Counters from '../../components/Counters/Counters';

const Home = () => {
    const data=useLoaderData();
    console.log(data);
    return (
        <div>
            <Banner></Banner>
            <Doctors data={data}></Doctors>
            <Counters></Counters>
        </div>
    );
};

export default Home;