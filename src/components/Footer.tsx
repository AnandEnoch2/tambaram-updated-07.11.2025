import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';

const Footer = ({ isEnglish }: { isEnglish: boolean }) => {
  return (
    <footer className="bg-primary-900 text-white pt-8 sm:pt-12 pb-4 sm:pb-6 w-full">
      <div className="w-full max-w-none px-2 sm:px-4 lg:px-6 xl:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 border-b border-primary-700 pb-2 inline-block">
              {isEnglish ? "About Us" : <span className="tamil">எங்களைப் பற்றி</span>}
            </h3>
            <p className="mb-4 text-sm sm:text-base">
              {isEnglish 
                ? "The Tambaram City Municipal Corporation is dedicated to providing efficient and transparent tax collection services to all citizens."
                : <span className="tamil">தாம்பரம் நகர நகராட்சி அனைத்து குடிமக்களுக்கும் திறமையான மற்றும் வெளிப்படையான வரி சேகரிப்பு சேவைகளை வழங்குவதில் அர்ப்பணிப்புடன் உள்ளது.</span>
              }
            </p>
          </div>
          
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 border-b border-primary-700 pb-2 inline-block">
              {isEnglish ? "Quick Links" : <span className="tamil">விரைவு இணைப்புகள்</span>}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/payment-methods" className="hover:text-accent transition-colors text-sm sm:text-base">
                  {isEnglish ? "Payment Methods" : <span className="tamil">கட்டண முறைகள்</span>}
                </Link>
              </li>
              <li>
                <Link to="/calculator" className="hover:text-accent transition-colors text-sm sm:text-base">
                  {isEnglish ? "Tax Calculator" : <span className="tamil">வரி கணிப்பான்</span>}
                </Link>
              </li>
              <li>
                <Link to="/due-dates" className="hover:text-accent transition-colors text-sm sm:text-base">
                  {isEnglish ? "Due Dates" : <span className="tamil">காலக்கெடு தேதிகள்</span>}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-accent transition-colors text-sm sm:text-base">
                  {isEnglish ? "FAQ" : <span className="tamil">அடிக்கடி கேட்கப்படும் கேள்விகள்</span>}
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 border-b border-primary-700 pb-2 inline-block">
              {isEnglish ? "Contact Us" : <span className="tamil">தொடர்பு கொள்ளுங்கள்</span>}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={16} className="mr-2 mt-1 text-accent flex-shrink-0" />
                <span className="text-sm sm:text-base">
                  {isEnglish 
                    ? "1, Municipal Office Road, Chennai - 600001, Tamil Nadu, India"
                    : <span className="tamil">1, நகராட்சி அலுவலக சாலை, சென்னை - 600001, தமிழ்நாடு, இந்தியா</span>
                  }
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={16} className="mr-2 text-accent" />
                <span className="text-sm sm:text-base">18004254355 / 18004251600</span>
              </li>
              <li className="flex items-center">
                <Mail size={16} className="mr-2 text-accent" />
                <span className="text-sm sm:text-base">contact@tnmunicipal.gov.in</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 border-b border-primary-700 pb-2 inline-block">
              {isEnglish ? "Follow Us" : <span className="tamil">எங்களை பின்தொடரவும்</span>}
            </h3>
            <div className="flex space-x-4 mb-6">
              <a 
                href="https://www.facebook.com/share/v/19FJaHXPPm/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors transform hover:scale-110" 
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="https://www.instagram.com/reel/DME1lFcCHXc/?igsh=ajdyMG9rc2l5dDE4" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors transform hover:scale-110" 
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://whatsapp.com/channel/0029VaqlOACBadmejYWP7b3T" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors transform hover:scale-110" 
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
            </div>
            <div>
              <h4 className="font-bold mb-2 text-sm sm:text-base">
                {isEnglish ? "Working Hours" : <span className="tamil">வேலை நேரம்</span>}
              </h4>
              <p className="text-sm">
                {isEnglish 
                  ? "Monday - Friday: 9:00 AM - 5:30 PM"
                  : <span className="tamil">திங்கள் - வெள்ளி: காலை 9:00 - மாலை 5:30</span>
                }
              </p>
              <p className="text-sm">
                {isEnglish 
                  ? "Saturday: 9:00 AM - 1:00 PM"
                  : <span className="tamil">சனி: காலை 9:00 - மதியம் 1:00</span>
                }
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-8 sm:mt-10 pt-4 sm:pt-6 border-t border-primary-700 text-center">
          <p className="text-sm sm:text-base">
            {isEnglish 
              ? "© 2025 Tambaram City Municipal Corporation. All Rights Reserved."
              : <span className="tamil">© 2025 தாம்பரம் நகர நகராட்சி. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.</span>
            }
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;