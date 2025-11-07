import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';

const Navbar = ({ toggleLanguage, isEnglish }: { toggleLanguage: () => void, isEnglish: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Close all dropdowns when language changes
  useEffect(() => {
    setActiveDropdown(null);
  }, [isEnglish]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleDropdown = (dropdown: string) => {
    const dropdownKey = typeof dropdown === 'string' ? dropdown : dropdown.toString();
    setActiveDropdown(activeDropdown === dropdownKey ? null : dropdownKey);
  };

  const handleMouseEnter = (dropdown: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    const dropdownKey = typeof dropdown === 'string' ? dropdown : dropdown.toString();
    setActiveDropdown(dropdownKey);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  };

  const closeDropdown = () => {
    setActiveDropdown(null);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setActiveDropdown(null);
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  const menuItems = [
    {
      title: isEnglish ? "Home" : <span className="tamil">முகப்பு</span>,
      link: "/",
      hasDropdown: false
    },
    {
      title: isEnglish ? "About Us" : <span className="tamil">எங்களைப் பற்றி</span>,
      link: "#",
      hasDropdown: true,
      dropdown: [
        { title: isEnglish ? "E-Governance" : <span className="tamil">மின்-ஆட்சி</span>, link: "/e-governance" },
        { title: isEnglish ? "Officers Detail" : <span className="tamil">அதிகாரிகள் விவரம்</span>, link: "/officers-detail" },
        { title: isEnglish ? "Contact Us" : <span className="tamil">எங்களைத் தொடர்பு கொள்ளுங்கள்</span>, link: "/contact" }
      ]
    },
    {
      title: isEnglish ? "About City" : <span className="tamil">நகரம் பற்றி</span>,
      link: "#",
      hasDropdown: true,
      dropdown: [
        { title: isEnglish ? "How to Reach" : <span className="tamil">எப்படி வருவது</span>, link: "/how-to-reach" },
        { title: isEnglish ? "Places of Interest" : <span className="tamil">ஆர்வமுள்ள இடங்கள்</span>, link: "/places-of-interest" }
      ]
    },
    {
      title: isEnglish ? "Who's Who" : <span className="tamil">யார் யார்</span>,
      link: "#",
      hasDropdown: true,
      dropdown: [
        { title: isEnglish ? "Commissioner" : <span className="tamil">ஆணையர்</span>, link: "/commissioner" },
        { title: isEnglish ? "Mayor" : <span className="tamil">மேயர்</span>, link: "/mayor" },
        { title: isEnglish ? "Deputy Mayor 1" : <span className="tamil">துணை மேயர் 1</span>, link: "/deputy-mayor-1" },
        { title: isEnglish ? "Councillors" : <span className="tamil">கவுன்சிலர்கள்</span>, link: "/councillors" }
      ]
    },
    {
      title: isEnglish ? "Departments" : <span className="tamil">துறைகள்</span>,
      link: "#",
      hasDropdown: true,
      dropdown: [
        { title: isEnglish ? "General Section" : <span className="tamil">பொது பிரிவு</span>, link: "/general-section" },
        { title: isEnglish ? "Revenue Section" : <span className="tamil">வருவாய் பிரிவு</span>, link: "/revenue-section" },
        { title: isEnglish ? "Town Planning Section" : <span className="tamil">நகர திட்டமிடல் பிரிவு</span>, link: "/town-planning-section" },
        { title: isEnglish ? "Engineering Section" : <span className="tamil">பொறியியல் பிரிவு</span>, link: "/engineering-section" },
        { title: isEnglish ? "Public Health Section" : <span className="tamil">பொது சுகாதார பிரிவு</span>, link: "/public-health-section" },
        { title: isEnglish ? "Information Technology Section" : <span className="tamil">தகவல் தொழில்நுட்ப பிரிவு</span>, link: "/information-technology-section" }
      ]
    },
    {
      title: isEnglish ? "Salient Features" : <span className="tamil">முக்கிய அம்சங்கள்</span>,
      link: "#",
      hasDropdown: true,
      dropdown: [
        { title: isEnglish ? "Administrative Reports" : <span className="tamil">நிர்வாக அறிக்கைகள்</span>, link: "/administrative-reports" },
        { title: isEnglish ? "General Information" : <span className="tamil">பொது தகவல்</span>, link: "/general-information" },
        { title: isEnglish ? "Below Poverty Line Families" : <span className="tamil">வறுமைக் கோட்டுக்குக் கீழே உள்ள குடும்பங்கள்</span>, link: "/bpl-families" },
        { title: isEnglish ? "Citizen Charter" : <span className="tamil">குடிமக்கள் சாசனம்</span>, link: "/citizen-charter" },
        { title: isEnglish ? "Audited Financial Statement" : <span className="tamil">தணிக்கை செய்யப்பட்ட நிதி அறிக்கை</span>, link: "/financial-statement" },
        { title: isEnglish ? "Budget Details" : <span className="tamil">பட்ஜெட் விவரங்கள்</span>, link: "/budget-details" },
        { title: isEnglish ? "Council Resolution" : <span className="tamil">கவுன்சில் தீர்மானம்</span>, link: "/council-resolution" },
        { title: isEnglish ? "Solid Waste Management" : <span className="tamil">திட கழிவு மேலாண்மை</span>, link: "/solid-waste-management" },
        { title: isEnglish ? "Water Supply" : <span className="tamil">நீர் வழங்கல்</span>, link: "/water-supply" },
        { title: isEnglish ? "Street Lights" : <span className="tamil">தெரு விளக்குகள்</span>, link: "/street-lights" }
      ]
    },
    {
      title: isEnglish ? "City Services" : <span className="tamil">நகர சேவைகள்</span>,
      link: "#",
      hasDropdown: true,
      dropdown: [
        { title: isEnglish ? "Help Line" : <span className="tamil">உதவி எண்</span>, link: "/help-line" },
        { title: isEnglish ? "Important Contacts" : <span className="tamil">முக்கியமான தொடர்புகள்</span>, link: "/important-contacts" },
        { title: isEnglish ? "Hospitals" : <span className="tamil">மருத்துவமனைகள்</span>, link: "/hospitals" },
        { title: isEnglish ? "Hotels" : <span className="tamil">ஹோட்டல்கள்</span>, link: "/hotels" },
        { title: isEnglish ? "Educational Institutions" : <span className="tamil">கல்வி நிறுவனங்கள்</span>, link: "/educational-institutions" },
        { title: isEnglish ? "Shopping Center" : <span className="tamil">ஷாப்பிங் சென்டர்</span>, link: "/shopping-center" },
        { title: isEnglish ? "Police Station, Fire Station, Rescue" : <span className="tamil">காவல் நிலையம், தீயணைப்பு நிலையம், மீட்பு</span>, link: "/police-station" },
        { title: isEnglish ? "Train Schedule and Buses" : <span className="tamil">ரயில், பேருந்துகள் அட்டவணை</span>, link: "/train-schedule" },
      ]
    },
    {
      title: isEnglish ? "Schemes" : <span className="tamil">திட்டங்கள்</span>,
      link: "#",
      hasDropdown: true,
      dropdown: [
        { title: isEnglish ? "TNSUDP - Roads and SWD - EA Report" : <span className="tamil">TNSUDP - சாலைகள் மற்றும் SWD - EA அறிக்கை</span>, link: "/tnsudp-report" },
        { title: isEnglish ? "Amrut Reforms" : <span className="tamil">அம்ருத் சீர்திருத்தங்கள்</span>, link: "/amrut-reforms" },
        { title: isEnglish ? "All Other Schemes" : <span className="tamil">மற்ற எல்லா திட்டங்கள்</span>, link: "/all-other-schemes" }
      ]
    }
  ];

  return (
    <nav className="bg-white shadow-lg w-full fixed top-0 left-0 right-0 z-50">
      {/* Full width container with edge-to-edge padding */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="flex justify-between items-center h-24">
          {/* Logo and Title Section */}
          <div className="flex items-center flex-shrink-0">
            <img 
              src="https://www.tnurbantree.tn.gov.in/tambaram/wp-content/uploads/sites/19/2023/03/cropped-TAMBARAM-2.jpg" 
              alt="Tamil Nadu Municipal Logo" 
             className="h-20 w-20 mr-3" 
            />
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-primary-900 leading-tight">
                {isEnglish ? (
                  "Tambaram City Municipal Corporation"
                ) : (
                  <span className="tamil">தாம்பரம் நகர நகராட்சி</span>
                )}
              </h1>
              <p className="text-xs text-gray-600">
                {isEnglish ? "Tambaram City Corporation" : <span className="tamil">தாம்பரம் நகர நகராட்சி</span>}
              </p>
            </div>
            <div className="sm:hidden">
              <h1 className="text-sm font-bold text-primary-900">
                {isEnglish ? "Tambaram Municipal" : <span className="tamil">தாம்பரம் நகராட்சி</span>}
              </h1>
            </div>
          </div>
          
          {/* Desktop Menu - Expanded to fill available space */}
          <div className="hidden lg:flex items-center justify-end flex-1 ml-8">
            <div className="flex items-center space-x-1 xl:space-x-2">
              {menuItems.map((item, index) => (
                <div key={index} className="relative">
                  {item.hasDropdown ? (
                    <div 
                      className="relative"
                      onMouseEnter={() => handleMouseEnter(`${index}-${isEnglish ? 'en' : 'ta'}`)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <button 
                        className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-700 hover:bg-primary-50 rounded-md transition-colors duration-200 whitespace-nowrap"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleDropdown(`${index}-${isEnglish ? 'en' : 'ta'}`);
                        }}
                      >
                        <span>{item.title}</span>
                        <ChevronDown 
                          size={14} 
                          className={`ml-1 transition-transform duration-200 ${
                            activeDropdown === `${index}-${isEnglish ? 'en' : 'ta'}` ? 'rotate-180' : ''
                          }`} 
                        />
                      </button>
                      {activeDropdown === `${index}-${isEnglish ? 'en' : 'ta'}` && (
                        <div 
                          className="absolute top-full left-0 bg-white shadow-xl rounded-lg py-2 min-w-64 z-[60] border border-gray-100 max-h-96 overflow-y-auto"
                          onMouseEnter={() => handleMouseEnter(`${index}-${isEnglish ? 'en' : 'ta'}`)}
                          onMouseLeave={handleMouseLeave}
                        >
                          {item.dropdown?.map((dropItem, dropIndex) => (
                            <Link
                              key={dropIndex}
                              to={dropItem.link}
                              className="block px-4 py-3 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors duration-200 border-b border-gray-50 last:border-b-0"
                              onClick={() => closeDropdown()}
                            >
                              {dropItem.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link 
                      to={item.link} 
                      className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-700 hover:bg-primary-50 rounded-md transition-colors duration-200 whitespace-nowrap"
                    >
                      {item.title}
                    </Link>
                  )}
                </div>
              ))}
            </div>
            
            {/* Language Toggle */}
            <button 
              onClick={toggleLanguage} 
              className="flex items-center ml-4 px-3 py-2 text-sm font-medium text-primary-700 hover:text-primary-900 hover:bg-primary-50 border border-primary-300 rounded-md transition-colors duration-200 flex-shrink-0"
              aria-label={isEnglish ? "Switch to Tamil" : "Switch to English"}
            >
              <Globe size={16} className="mr-2" />
              <span>{isEnglish ? "தமிழ்" : "English"}</span>
            </button>
          </div>
          
          {/* Mobile menu button and language toggle */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={toggleLanguage}
              className="p-2 text-primary-700 hover:text-primary-900 hover:bg-primary-50 rounded-md transition-colors duration-200"
              aria-label={isEnglish ? "Switch to Tamil" : "Switch to English"}
            >
              <Globe size={20} />
            </button>
            <button 
              onClick={toggleMenu} 
              className="p-2 text-gray-700 hover:text-primary-700 hover:bg-primary-50 rounded-md transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4 max-h-[80vh] overflow-y-auto">
            <div className="space-y-1">
              {menuItems.map((item, index) => (
                <div key={index}>
                  {item.hasDropdown ? (
                    <div>
                      <button
                        onClick={() => toggleDropdown(`${index}-${isEnglish ? 'en' : 'ta'}`)}
                        className="w-full flex items-center justify-between px-4 py-3 text-base font-medium text-gray-700 hover:text-primary-700 hover:bg-primary-50 rounded-md transition-colors duration-200"
                      >
                        <span>{item.title}</span>
                        <ChevronDown 
                          size={16} 
                          className={`transition-transform duration-200 ${
                            activeDropdown === `${index}-${isEnglish ? 'en' : 'ta'}` ? 'rotate-180' : ''
                          }`} 
                        />
                      </button>
                      {activeDropdown === `${index}-${isEnglish ? 'en' : 'ta'}` && (
                        <div className="ml-4 mt-2 space-y-1 bg-gray-50 rounded-md p-2 max-h-60 overflow-y-auto">
                          {item.dropdown?.map((dropItem, dropIndex) => (
                            <Link
                              key={dropIndex}
                              to={dropItem.link}
                              className="block px-4 py-2 text-sm text-gray-600 hover:text-primary-700 hover:bg-white rounded-md transition-colors duration-200"
                              onClick={() => {
                                setIsOpen(false);
                                setActiveDropdown(null);
                              }}
                            >
                              {dropItem.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link 
                      to={item.link} 
                      className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-primary-700 hover:bg-primary-50 rounded-md transition-colors duration-200"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.title}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;