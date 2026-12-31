import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {

    const navLinks = <>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
    </>

    return (
        <nav id='navbar' className="navbar bg-base-100 shadow-sm">
            <section className="navbar-start">

                <a className="btn btn-ghost text-xl">SMS</a>
            </section>

            <section className="navbar-center hidden md:flex">
                <ul className="menu menu-horizontal px-1">
                    {navLinks}
                </ul>
            </section>
            <section className="navbar-end">
                <div className="dropdown dropdown-end">
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                        <div className="w-10 rounded-full">
                            <img
                                alt="Tailwind CSS Navbar component"
                                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                        </div>
                    </div>
                    <ul
                        tabIndex={-1}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><NavLink to="/dashboard">Dashboard</NavLink></li>
                        <span className="md:hidden">
                            {navLinks}
                        </span>
                        <li><a>Logout</a></li>
                    </ul>
                </div>
            </section>
        </nav>
    );
};

export default Navbar;