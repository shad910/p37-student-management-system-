import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../shared/Navbar';

const HomeLayout = () => {
    return (
        <div className='flex flex-col'>
            <Navbar />
            <div className='flex-1 my-6'>
                <Outlet />
            </div>
        </div>
    );
};

export default HomeLayout;