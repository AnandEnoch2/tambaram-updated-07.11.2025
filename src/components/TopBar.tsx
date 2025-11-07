import React from 'react';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';

const TopBar = ({ isEnglish }: { isEnglish: boolean }) => {
  return (
    <div className="bg-primary-900 text-white py-1 sm:py-2 text-xs sm:text-sm w-full">
      <div className="w-full max-w-none px-2 sm:px-4 lg:px-6 xl:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-1 sm:space-y-0">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <div className="flex items-center">
              <Phone size={12} className="mr-1" />
              <span>18004254355 / 18004251600</span>
            </div>
            <div className="flex items-center">
              <Mail size={12} className="mr-1" />
              <span className="hidden sm:inline">contact@tnmunicipal.gov.in</span>
              <span className="sm:hidden">Email</span>
            </div>
            <div className="flex items-center">
              <Clock size={12} className="mr-1" />
              <span>
                {isEnglish ? "Mon-Fri: 9AM-5:30PM" : <span className="tamil">திங்கள்-வெள்ளி: 9AM-5:30PM</span>}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 text-xs">
            <a href="/emergency" className="hover:text-accent transition-colors">
              {isEnglish ? "Emergency: 100, 101, 108" : <span className="tamil">அவசரம்: 100, 101, 108</span>}
            </a>
            <a href="/accessibility" className="hover:text-accent transition-colors hidden sm:inline">
              {isEnglish ? "Accessibility" : <span className="tamil">அணுகல்</span>}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;