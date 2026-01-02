
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-center">
      <div className="glass max-w-5xl w-full rounded-full px-8 py-3 flex items-center justify-between shadow-sm">
        <div className="font-bold text-xl tracking-tight text-slate-800">
          Kufre<span className="text-orange-500">.</span>Itina
        </div>
        <div className="hidden md:flex items-center space-x-10 text-sm font-medium text-slate-600">
          <a href="#home" className="hover:text-orange-500 transition-colors">Home</a>
          <a href="#about" className="hover:text-orange-500 transition-colors">About</a>
          <a href="#services" className="hover:text-orange-500 transition-colors">Services</a>
          <a href="#projects" className="hover:text-orange-500 transition-colors">Projects</a>
        </div>
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full text-sm font-semibold transition-all shadow-md shadow-orange-200">
          Contact Me
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
