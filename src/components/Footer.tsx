import { Rss, MapPin, Mail, Phone, Send } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-gradient-to-r from-[#FF5A60] from-40% via-[#FF5A60]/80 to-[#FF5A60]/10 text-white pt-20 pb-8 w-full border-t border-red-400/30">
      <div className="max-w-[1200px] mx-auto px-8 relative z-10">
        
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand & About */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-6">
              <img src={logo} alt="Kande-Pohe Logo" className="h-10 md:h-12 w-auto object-contain brightness-0 invert" />
            </div>
            <p className="text-white/90 text-[0.95rem] leading-relaxed mb-8">
              Kande-Pohe helps you find your perfect soulmate. Join today and start searching for your partner right away.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a href="#" className="w-10 h-10 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#FF5A60] transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.325V1.325C24 .597 23.403 0 22.675 0z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#FF5A60] transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#FF5A60] transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#FF5A60] transition-colors">
                <Rss className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Explore Us */}
          <div className="flex flex-col lg:pl-8">
            <h3 className="text-lg font-bold mb-6">Explore Us</h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-white/90 hover:text-white hover:underline underline-offset-4 text-[0.95rem] transition-all">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-white/90 hover:text-white hover:underline underline-offset-4 text-[0.95rem] transition-all">
                  About Kande-Pohe Marathi Matrimony
                </a>
              </li>
              <li>
                <a href="#" className="text-white/90 hover:text-white hover:underline underline-offset-4 text-[0.95rem] transition-all">
                  Contact Us
                </a>
              </li>
            
              <li>
                <a href="#" className="text-white/90 hover:text-white hover:underline underline-offset-4 text-[0.95rem] transition-all">
                  Help / Feedback
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details */} 
          <div className="flex flex-col">
            <h3 className="text-lg font-bold mb-6">Contact Details</h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                <span className="text-white/90 text-[0.95rem] leading-relaxed">
                  Sunset Lake RoadSuite B-2,<br />
                  Newark, Delaware -19702, USA
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0" />
                <a href="mailto:presale@wpdating.com" className="text-white/90 text-[0.95rem] hover:underline">
                  presale@wpdating.com
                </a>
              </li>
              <li className="flex flex-col gap-1 mt-2">
                <span className="text-white/90 text-[0.9rem]">
                  (10.00 AM – 07.00 PM)
                </span>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 shrink-0" />
                  <span className="text-white/90 text-[0.95rem]">
                    +91 80075 80058
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="flex flex-col">
            <h3 className="text-lg font-bold mb-6">Subscribe To Newsletter</h3>
            <p className="text-white/90 text-[0.95rem] leading-relaxed mb-6">
              Be the first one to know about out new features, updates and many more.
            </p>
            <form className="flex w-full" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-[#ff6b70] text-white placeholder:text-white/70 px-4 py-3 border border-white/30 focus:outline-none focus:border-white transition-colors"
                required
              />
              <button 
                type="submit" 
                className="bg-white text-[#FF5A60] px-4 py-3 flex items-center justify-center hover:bg-gray-100 transition-colors"
                aria-label="Subscribe"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4 text-white/80 text-sm">
          <p>Copyright © 2026 Kande-Pohe. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">FAQ</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
