import { useState } from "react";
import {  Menu, X } from "lucide-react";
import { Link } from "react-router";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 left-0 z-50 shadow-md bg-white">
      <div className="max-w-9xl mx-auto px-6 lg:px-12 py-3 flex items-center justify-between">

        {/* ---------- PART 1: Logo ---------- */}
        <div className="flex-shrink-0 h-26 flex items-center">
          <img
            src="/logo.png"
            alt="Company Logo"
            className="h-full w-auto object-contain"
          />
        </div>

        {/* ---------- PART 2: Navigation ---------- */}
        <div className="flex-1 flex flex-col">
          {/* Top Row: Old Navbar + Login */}
          <div className="flex items-center justify-end space-x-6">
            <nav className="hidden md:flex space-x-6 text-sm font-medium text-black">

              <Link to="/">Home</Link>
              <Link to="/about" >About</Link>
              <Link to="/services">Services</Link>
              <Link to="/careers" >Careers</Link>
              <Link to="/team">Our Team</Link>
              <Link to="/media">Media</Link>
              <Link to="/training">Trainings</Link>
              <Link to="/products">Products</Link>
              <Link to="/blogs">Blogs</Link>
              <Link to="/contact" >Contact</Link>
            </nav>


            {/* Login Button */}
            <button className="hidden md:block bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-md hover:opacity-90 transition">
              Login
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-black"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Bottom Row: New Navbar (Desktop Only) */}
          <div className="mt-2 flex items-center justify-start">
            <nav className="hidden md:flex space-x-6 text-sm font-bold text-black uppercase">
              <a href="#learning">Tech Learning Center</a>
              <a href="#aerolands">Aerolands</a>
              <a href="#ev">EV Services</a>
              <a href="#ai">AI Vision</a>
              <a href="#ecom">E-Com</a>
              <a href="#api">KITS API</a>
            </nav>
          </div>
        </div>
      </div>

      {/* ---------- Mobile Dropdown ---------- */}
      {isOpen && (
        <div className="md:hidden fixed top-16 left-0 w-full h-[calc(100vh-4rem)] bg-white text-black px-6 py-6 space-y-6 text-base font-medium shadow-lg overflow-y-auto">

          {/* Old Nav */}
          <div>
            <h3 className="text-gray-500 text-xs uppercase tracking-wide mb-2">
              Main Menu
            </h3>
            <div className="space-y-3">
              <a href="#home" className="block hover:text-purple-600">Home</a>
              <a href="#about" className="block hover:text-purple-600">About Us</a>
              <a href="#products" className="block hover:text-purple-600">Products</a>
              <a href="#services" className="block hover:text-purple-600">Services</a>
              <a href="#careers" className="block hover:text-purple-600">Careers</a>
              <a href="#team" className="block hover:text-purple-600">Our Team</a>
              <a href="#media" className="block hover:text-purple-600">Media</a>
              <a href="#blogs" className="block hover:text-purple-600">Blogs</a>
              <a href="#contact" className="block hover:text-purple-600">Contact Us</a>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* New Nav */}
          <div>
            <h3 className="text-gray-500 text-xs uppercase tracking-wide mb-2">
              Our Divisions
            </h3>
            <div className="space-y-3 font-semibold uppercase">
              <a href="#learning" className="block hover:text-purple-600">Tech Learning Center</a>
              <a href="#aerolands" className="block hover:text-purple-600">Aerolands</a>
              <a href="#ev" className="block hover:text-purple-600">EV Services</a>
              <a href="#ai" className="block hover:text-purple-600">AI Vision</a>
              <a href="#ecom" className="block hover:text-purple-600">E-Com</a>
              <a href="#api" className="block hover:text-purple-600">KITS API</a>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Login Button */}
          <div>
            <button className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-5 py-3 rounded-full text-base font-semibold shadow-md hover:opacity-90 transition">
              Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
