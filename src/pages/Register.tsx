import React, { useEffect, useState } from 'react';
import { X, Mail, Phone, Lock, User, Eye, EyeOff, ChevronDown } from 'lucide-react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';

const Register: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const isOpen = searchParams.get('register') === 'true';
  
  const [step, setStep] = useState<'register' | 'verify'>('register');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [mobileOtp, setMobileOtp] = useState('');
  const [emailOtp, setEmailOtp] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setStep('register');
      setMobileOtp('');
      setEmailOtp('');
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const close = () => {
    searchParams.delete('register');
    setSearchParams(searchParams);
    setTimeout(() => {
      setStep('register');
      setEmail('');
      setMobile('');
      setMobileOtp('');
      setEmailOtp('');
    }, 300);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('verify');
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate verification success
    searchParams.delete('register');
    setSearchParams(searchParams);
    setTimeout(() => {
      navigate('/profile-setup');
      setStep('register');
      setEmail('');
      setMobile('');
      setMobileOtp('');
      setEmailOtp('');
    }, 100);
  };

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
      {/* Dark/blurred overlay */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
        onClick={close}
      ></div>

      {/* Modal Card */}
      <div className="relative bg-white rounded-xl w-full max-w-[420px] p-6 shadow-2xl z-10 mx-auto">
        {/* Close Button */}
        <button 
          onClick={close}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Logo & Header */}
        <div className="text-center mb-6">
          <img src={logo} alt="Kande Pohe Logo" className="h-10 mx-auto mb-2 object-contain" />
          <h1 className="text-2xl font-bold text-[#2d3748] mb-1 tracking-tight">
            {step === 'register' ? 'Create an Account' : 'Verify Account'}
          </h1>
          <p className="text-gray-500 text-sm">
            {step === 'register' ? 'Join us and find your perfect match' : 'Enter the OTP sent to your email and mobile'}
          </p>
        </div>

        {step === 'register' ? (
          <form className="flex flex-col gap-3" onSubmit={handleRegister}>
            {/* First Name & Last Name */}
            <div className="flex flex-col gap-3">
              <div className="relative w-full">
                <User className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input 
                  type="text" 
                  placeholder="First Name" 
                  required
                  className="w-full h-11 pl-10 pr-3 border border-gray-300 rounded-lg text-sm text-gray-700 outline-none focus:border-brand-primary placeholder:text-gray-400"
                />
              </div>
              <div className="relative w-full">
                <User className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input 
                  type="text" 
                  placeholder="Last Name" 
                  required
                  className="w-full h-11 pl-10 pr-3 border border-gray-300 rounded-lg text-sm text-gray-700 outline-none focus:border-brand-primary placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Mobile & Email */}
            <div className="flex flex-col gap-3">
              {/* Mobile Number Input */}
              <div className="flex gap-2">
                <div className="relative w-[85px] shrink-0">
                  <select 
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-full h-11 px-2 border border-gray-300 rounded-lg bg-white text-sm text-gray-700 outline-none focus:border-brand-primary appearance-none cursor-pointer"
                  >
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                  </select>
                  <ChevronDown className="w-3 h-3 text-gray-600 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
                <div className="relative flex-1">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input 
                    type="tel" 
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="Mobile no." 
                    required
                    className="w-full h-11 pl-9 pr-3 border border-gray-300 rounded-lg text-sm text-gray-700 outline-none focus:border-brand-primary placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="relative w-full">
                <Mail className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address" 
                  required
                  className="w-full h-11 pl-10 pr-3 border border-gray-300 rounded-lg text-sm text-gray-700 outline-none focus:border-brand-primary placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Password & Confirm Password */}
            <div className="flex flex-col gap-3">
              <div className="relative w-full">
                <Lock className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="Password" 
                  required
                  className="w-full h-11 pl-10 pr-10 border border-gray-300 rounded-lg text-sm text-gray-700 outline-none focus:border-brand-primary placeholder:text-gray-400"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div className="relative w-full">
                <Lock className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input 
                  type={showConfirmPassword ? 'text' : 'password'} 
                  placeholder="Confirm Password" 
                  required
                  className="w-full h-11 pl-10 pr-10 border border-gray-300 rounded-lg text-sm text-gray-700 outline-none focus:border-brand-primary placeholder:text-gray-400"
                />
                <button 
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none cursor-pointer"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-center gap-2 mt-1">
              <input 
                type="checkbox" 
                id="terms" 
                required
                className="w-3.5 h-3.5 text-brand-primary border-gray-300 rounded focus:ring-brand-primary cursor-pointer"
              />
              <label htmlFor="terms" className="text-xs text-gray-600 cursor-pointer">
                I agree to the <a href="#" className="text-brand-primary hover:underline">Terms</a> and <a href="#" className="text-brand-primary hover:underline">Privacy Policy</a>.
              </label>
            </div>

            {/* Register Button */}
            <button type="submit" className="w-full h-11 bg-brand-primary text-white text-sm font-medium rounded-md hover:bg-brand-primary-hover transition-colors shadow-md cursor-pointer">
              Register
            </button>
          </form>
        ) : (
          <form className="flex flex-col gap-3" onSubmit={handleVerify}>
            {/* Mobile OTP Section */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <p className="text-sm text-gray-700">
                  Mobile OTP sent to <strong className="whitespace-nowrap">{countryCode} {mobile}</strong>
                </p>
                <button 
                  type="button" 
                  className="text-xs text-brand-primary font-medium hover:underline" 
                  onClick={() => setMobileOtp('')}
                >
                  Resend
                </button>
              </div>
              <input 
                type="text"
                maxLength={6}
                value={mobileOtp}
                onChange={(e) => setMobileOtp(e.target.value.replace(/\D/g, ''))}
                className="w-full h-11 text-center text-xl tracking-[0.5em] font-medium border border-gray-300 rounded-lg focus:border-brand-primary outline-none placeholder:tracking-normal placeholder:text-sm placeholder:text-gray-400"
                placeholder="Enter Mobile OTP"
                required
              />
            </div>

            {/* Email OTP Section */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <p className="text-sm text-gray-700">
                  Email OTP sent to <strong className="break-all">{email}</strong>
                </p>
                <button 
                  type="button" 
                  className="text-xs text-brand-primary font-medium hover:underline" 
                  onClick={() => setEmailOtp('')}
                >
                  Resend
                </button>
              </div>
              <input 
                type="text"
                maxLength={6}
                value={emailOtp}
                onChange={(e) => setEmailOtp(e.target.value.replace(/\D/g, ''))}
                className="w-full h-11 text-center text-xl tracking-[0.5em] font-medium border border-gray-300 rounded-lg focus:border-brand-primary outline-none placeholder:tracking-normal placeholder:text-sm placeholder:text-gray-400"
                placeholder="Enter Email OTP"
                required
              />
            </div>
            
            <button type="submit" className="w-full h-11 bg-brand-primary text-white text-sm font-medium rounded-md hover:bg-brand-primary-hover transition-colors shadow-md cursor-pointer mt-2">
              Verify & Create Account
            </button>
            
            <div className="text-center mt-1">
              <button 
                type="button" 
                className="text-sm text-gray-500 hover:text-brand-primary hover:underline transition-colors" 
                onClick={() => setStep('register')}
              >
                Back to Edit Details
              </button>
            </div>
          </form>
        )}

        {/* Switch to Login */}
        <div className="text-center mt-2 pt-2 border-t border-gray-100">
          <p className="text-sm text-gray-500">
            Already have an account?{' '}
            Already have an account?{' '}
            <button 
              onClick={() => {
                searchParams.delete('register');
                searchParams.set('login', 'true');
                setSearchParams(searchParams);
              }}
              className="text-brand-primary font-medium hover:underline cursor-pointer"
            >
              Login here
            </button>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Register;
