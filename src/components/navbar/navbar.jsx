import React from "react"
import { Link } from "react-router-dom"
import Dropdown from "../Dropdown"

export default function Navbar() {
    return (
        <nav className="fixed top-4 left-4 right-4 w-auto z-100">
            
            <div className="grid grid-cols-12 items-center bg-white shadow-md px-3 py-4 rounded-lg max-w-7xl mx-auto">

                {/* Left - Logo */}
                <div className="col-span-12 md:col-span-2 flex items-center">

                    {/* Logo */}
                    <Link to="/">
                        <img src="/assets/logo.svg" alt="Logo" className="h-8 cursor-pointer"/>
                    </Link>

                    {/* Hamburger (Mobile Only) */}
                    <div className="md:hidden gap-1 col-span-12 md:col-span-2 flex items-center ml-auto">
                        <Dropdown />
                    </div>
                </div>

                {/* Center - Links */}
                <div className="hidden md:block col-span-8">
                    <ul className="flex justify-end pr-4 gap-5 md:gap-8 text-[#000000] font-medium text-xs lg:text-[16px]">
                        <li>
                            <Link to="/" className="hover:text-black transition">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/about-us" className="hover:text-black transition">
                                About
                            </Link>
                        </li>
                        <li>
                            <Link to="/talent" className="hover:text-black transition">
                                Talent
                            </Link>
                        </li>
                        <li>
                            <Link to="/services" className="hover:text-black transition">
                                Try
                            </Link>
                        </li>
                        <li>
                            <Link to="/services" className="hover:text-black transition">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Right - Button */}
                <div className="hidden md:flex col-span-2 justify-end">
                    <button className="bg-[#0D2557] text-white text-xs lg:text-[16px] px-6 py-2 rounded-full hover:bg-gray-800 transition cursor-pointer">
                        Get Started
                    </button>
                </div>

            </div>
        </nav>
    )
}

