import React from 'react';
import { HiOutlineCalendarDateRange } from "react-icons/hi2";

const Blogs = () => {
    return (
        <div className='bg-[#EFEFEF] rounded-2xl p-6 space-y-6'>
            <div className='bg-white rounded-2xl p-6'>
                <h1 className='text-2xl font-bold mb-2'>Which one triggers a component re-render: useState or useEffect?</h1>
                <p className='text-md text-gray-500 border-b-2 border-t-2 border-base-300 py-4'><span className='font-bold text-blue-500 '>Answer: </span>The `useState` hook triggers a re-render when the state is updated. `useEffect` itself does not trigger a re-render—it runs *after* a render and can cause a re-render **only if** it contains a `useState` update inside it.</p>
                <p className='flex gap-4 items-center text-md text-gray-600 mt-2'><span className='text-xl'><HiOutlineCalendarDateRange /></span> Added at: 20-04-25</p>
            </div>
            <div className='bg-white rounded-2xl p-6'>
                <h1 className='text-2xl font-bold mb-2'>Why do we include state variables inside the useEffect dependency array?</h1>
                <p className='text-md text-gray-500 border-b-2 border-t-2 border-base-300 py-4'><span className='font-bold text-blue-500 '>Answer: </span>Including state variables in the `useEffect` dependency array ensures that the effect runs **only when those specific values change**. This helps avoid unnecessary executions and ensures that your effect is synchronized with the current state or props.</p>
                <p className='flex gap-4 items-center text-md text-gray-600 mt-2'><span className='text-xl'><HiOutlineCalendarDateRange /></span> Added at: 20-04-25</p>
            </div>
            <div className='bg-white rounded-2xl p-6'>
                <h1 className='text-2xl font-bold mb-2'>How can an infinite loop be created using useEffect? Give an example.</h1>
                <p className='text-md text-gray-500 border-b-2 border-t-2 border-base-300 py-4'><span className='font-bold text-blue-500 '>Answer: </span>Including state variables in the `useEffect` dependency array ensures that the effect runs **only when those specific values change**. This helps avoid unnecessary executions and ensures that your effect is synchronized with the current state or props.</p>
                <p className='flex gap-4 items-center text-md text-gray-600 mt-2'><span className='text-xl'><HiOutlineCalendarDateRange /></span> Added at: 21-04-25</p>
            </div>
            <div className='bg-white rounded-2xl p-6'>
                <h1 className='text-2xl font-bold mb-2'>How can we use useState and useEffect together to create a custom hook?</h1>
                <p className='text-md text-gray-500 border-b-2 border-t-2 border-base-300 py-4'><span className='font-bold text-blue-500 '>Answer: </span>Including state variables in the `useEffect` dependency array ensures that the effect runs **only when those specific values change**. This helps avoid unnecessary executions and ensures that your effect is synchronized with the current state or props.</p>
                <p className='flex gap-4 items-center text-md text-gray-600 mt-2'><span className='text-xl'><HiOutlineCalendarDateRange /></span> Added at: 21-04-25</p>
            </div>
            <div className='bg-white rounded-2xl p-6'>
                <h1 className='text-2xl font-bold mb-2'>Why do we include state variables inside the useEffect dependency array?</h1>
                <p className='text-md text-gray-500 border-b-2 border-t-2 border-base-300 py-4'><span className='font-bold text-blue-500 '>Answer: </span>Including state variables in the `useEffect` dependency array ensures that the effect runs **only when those specific values change**. This helps avoid unnecessary executions and ensures that your effect is synchronized with the current state or props.</p>
                <p className='flex gap-4 items-center text-md text-gray-600 mt-2'><span className='text-xl'><HiOutlineCalendarDateRange /></span> Added at: 20-04-25</p>
            </div>
        </div>
    );
};

export default Blogs;