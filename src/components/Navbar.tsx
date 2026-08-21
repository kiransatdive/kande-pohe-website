import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Navbar: React.FC = () => {
  return (
    <nav className="absolute top-0 left-0 w-full py-6 z-[100] bg-gradient-to-b from-black/60 to-transparent">
      <div className="max-w-[1200px] mx-auto flex justify-between items-center px-8">
        <a href="/" className="flex items-center">
          <img src={logo} alt="Kande Pohe Logo" className="h-[50px] object-contain" />
        </a>
        <div className="flex gap-8 items-center">
          <Link to="?login=true" className="text-white text-base font-medium flex items-center gap-2 hover:text-slate-200 transition-colors">
            Login <span className="text-[0.7rem]">▼</span>
          </Link>
          <Link to="?register=true" className="bg-brand-primary hover:bg-brand-primary-hover text-white px-5 py-2 rounded-md text-base font-medium transition-colors">
            Register
          </Link>
          {/* <a href="/help" className="text-white text-base font-medium flex items-center hover:text-slate-200 transition-colors">
            Help
          </a> */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
