import React from 'react';

const Navbar = () => {
    return (
        <div className="bg-gradient-to-r from-black via-[#002222] to-[#003333] shadow-lg">
            <div className="navbar text-white max-w-6xl mx-auto">

                {/* Left Side */}
                <div className="navbar-start">
                    {/* Mobile Menu */}
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h12M4 18h16" />
                            </svg>
                        </div>

                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-[#001f1f] text-white rounded-xl z-50 mt-3 w-56 p-4 shadow-xl border border-[#00ffcc55]"
                        >
                            <li><a>Dashboard</a></li>
                            <li><a>Add Student</a></li>
                            <li><a>All Students</a></li>
                            <li>
                                <details>
                                    <summary>More</summary>
                                    <ul className="p-2 bg-[#001a1a] rounded-xl">
                                        <li><a>Attendance</a></li>
                                        <li><a>Results</a></li>
                                        <li><a>Settings</a></li>
                                    </ul>
                                </details>
                            </li>
                            <li><a>Support</a></li>
                        </ul>
                    </div>

                    {/* Logo */}
                    <a className="text-2xl font-bold text-[#00ffcc]">StudentMS</a>
                </div>

                {/* Desktop Menu */}
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 text-white font-medium">
                        <li><a className="hover:text-[#00ffcc]">Dashboard</a></li>
                        <li><a className="hover:text-[#00ffcc]">Add Student</a></li>
                        <li><a className="hover:text-[#00ffcc]">All Students</a></li>
                        
                        <li>
                            <details>
                                <summary className="hover:text-[#00ffcc]">More</summary>
                                <ul className="p-2 bg-[#001a1a] rounded-xl border border-[#00ffcc55]">
                                    <li><a className="hover:text-[#00ffcc]">Attendance</a></li>
                                    <li><a className="hover:text-[#00ffcc]">Results</a></li>
                                    <li><a className="hover:text-[#00ffcc]">Settings</a></li>
                                </ul>
                            </details>
                        </li>

                        <li><a className="hover:text-[#00ffcc]">Support</a></li>
                    </ul>
                </div>

                {/* Right Side Button */}
                <div className="navbar-end">
                    <a className="btn border border-[#00ffcc] bg-transparent text-[#00ffcc] hover:bg-[#00ffcc] hover:text-black shadow-lg">
                        Login
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
