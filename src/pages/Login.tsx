import React, { useEffect, useState } from 'react';
import { X, Mail, ChevronDown, Lock, Eye, EyeOff } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import logo from '../assets/logo.png';

const Login: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const isOpen = searchParams.get('login') === 'true';
  const [loginType, setLoginType] = useState<'otp' | 'password'>('otp');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const close = () => {
    searchParams.delete('login');
    setSearchParams(searchParams);
  };

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
      {/* Dark/blurred overlay */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
        onClick={close}
      ></div>

      {/* Modal Card */}
      <div className="relative bg-white rounded-xl w-full max-w-[480px] p-8 md:p-10 shadow-2xl z-10">
        {/* Close Button */}
        <button 
          onClick={close}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Logo & Header */}
        <div className="text-center mb-8 mt-2">
          <img src={logo} alt="Kande Pohe Logo" className="h-16 mx-auto mb-6 object-contain" />
          <h1 className="text-[1.7rem] font-bold text-[#2d3748] mb-2 tracking-tight">Welcome back</h1>
          <p className="text-gray-500 text-[0.95rem]">Enter your details to continue</p>
        </div>

        {loginType === 'otp' ? (
          <>
            {/* Mobile Number Input */}
            <div className="flex gap-3 mb-6">
              <div className="relative w-[90px] shrink-0">
                <select className="w-full h-12 px-3 border border-gray-300 rounded-lg bg-white text-gray-700 outline-none focus:border-brand-primary appearance-none cursor-pointer">
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-600 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              <div className="flex-1">
                <input 
                  type="tel" 
                  placeholder="Mobile no." 
                  className="w-full h-12 px-4 border border-gray-300 rounded-lg text-gray-700 outline-none focus:border-brand-primary placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Get OTP Button */}
            <button className="w-full h-12 bg-brand-primary text-white font-medium rounded-md mb-6 hover:bg-brand-primary-hover transition-colors shadow-md cursor-pointer">
              Get OTP
            </button>

            {/* Login with Password Link */}
            <div className="text-center mb-8">
              <button 
                onClick={() => setLoginType('password')}
                className="text-gray-400 text-sm hover:text-brand-primary transition-colors cursor-pointer"
              >
                Login with Password
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Email & Password Inputs */}
            <div className="flex flex-col gap-4 mb-6">
              <div className="relative w-full">
                <Mail className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full h-12 pl-12 pr-4 border border-gray-300 rounded-lg text-gray-700 outline-none focus:border-brand-primary placeholder:text-gray-400"
                />
              </div>
              <div className="relative w-full">
                <Lock className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="Password" 
                  className="w-full h-12 pl-12 pr-12 border border-gray-300 rounded-lg text-gray-700 outline-none focus:border-brand-primary placeholder:text-gray-400"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            
            {/* Forgot Password Link */}
            <div className="text-right mb-6 -mt-2">
              <a href="#" className="text-brand-primary text-[0.9rem] hover:underline transition-all">
                Forgot Password?
              </a>
            </div>

            {/* Login Button */}
            <button className="w-full h-12 bg-brand-primary text-white font-medium rounded-md mb-6 hover:bg-brand-primary-hover transition-colors shadow-md cursor-pointer">
              Login
            </button>

            {/* Switch to OTP */}
            <div className="text-center mb-8">
              <button 
                onClick={() => setLoginType('otp')}
                className="text-gray-400 text-sm hover:text-brand-primary transition-colors cursor-pointer"
              >
                Login with OTP
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;
