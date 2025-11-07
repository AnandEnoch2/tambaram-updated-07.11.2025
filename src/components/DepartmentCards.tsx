import React from 'react';
import { motion } from 'framer-motion';
import { Building, Wrench, Heart, GraduationCap, MapPin, Truck, Droplets, Zap } from 'lucide-react';

const DepartmentCards = ({ isEnglish }: { isEnglish: boolean }) => {
  const departments = [
    {
      icon: <Building className="h-8 w-8" />,
      name: isEnglish ? "Revenue Department" : <span className="tamil">வருவாய் துறை</span>,
      description: isEnglish ? "Property tax, assessments, and revenue collection" : <span className="tamil">சொத்து வரி, மதிப்பீடுகள் மற்றும் வருவாய் சேகரிப்பு</span>,
      services: ["Property Tax", "Assessment", "Revenue Collection"],
      link: "/revenue"
    },
    {
      icon: <Wrench className="h-8 w-8" />,
      name: isEnglish ? "Engineering Department" : <span className="tamil">பொறியியல் துறை</span>,
      description: isEnglish ? "Infrastructure development and maintenance" : <span className="tamil">உள்கட்டமைப்பு வளர்ச்சி மற்றும் பராமரிப்பு</span>,
      services: ["Road Construction", "Building Permits", "Infrastructure"],
      link: "/engineering"
    },
    {
      icon: <Heart className="h-8 w-8" />,
      name: isEnglish ? "Health Department" : <span className="tamil">சுகாதாரத் துறை</span>,
      description: isEnglish ? "Public health services and sanitation" : <span className="tamil">பொது சுகாதார சேவைகள் மற்றும் சுகாதாரம்</span>,
      services: ["Health Services", "Sanitation", "Disease Control"],
      link: "/public-health-section"
    },
    {
      icon: <GraduationCap className="h-8 w-8" />,
      name: isEnglish ? "Education Department" : <span className="tamil">கல்வித் துறை</span>,
      description: isEnglish ? "Municipal schools and educational programs" : <span className="tamil">நகராட்சி பள்ளிகள் மற்றும் கல்வி திட்டங்கள்</span>,
      services: ["Municipal Schools", "Education Programs", "Scholarships"],
      link: "/education"
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      name: isEnglish ? "Town Planning" : <span className="tamil">நகர திட்டமிடல்</span>,
      description: isEnglish ? "Urban planning and development control" : <span className="tamil">நகர்ப்புற திட்டமிடல் மற்றும் வளர்ச்சி கட்டுப்பாடு</span>,
      services: ["Urban Planning", "Development Control", "Zoning"],
      link: "/town-planning"
    },
    {
      icon: <Truck className="h-8 w-8" />,
      name: isEnglish ? "Solid Waste Management" : <span className="tamil">திட கழிவு மேலாண்மை</span>,
      description: isEnglish ? "Waste collection and disposal services" : <span className="tamil">கழிவு சேகரிப்பு மற்றும் அகற்றல் சேவைகள்</span>,
      services: ["Waste Collection", "Recycling", "Disposal"],
      link: "/waste-management"
    },
    {
      icon: <Droplets className="h-8 w-8" />,
      name: isEnglish ? "Water Supply" : <span className="tamil">நீர் வழங்கல்</span>,
      description: isEnglish ? "Water supply and distribution management" : <span className="tamil">நீர் வழங்கல் மற்றும் விநியோக மேலாண்மை</span>,
      services: ["Water Supply", "Quality Control", "Distribution"],
      link: "/water-supply"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      name: isEnglish ? "Electrical Department" : <span className="tamil">மின்சார துறை</span>,
      description: isEnglish ? "Street lighting and electrical maintenance" : <span className="tamil">தெரு விளக்குகள் மற்றும் மின் பராமரிப்பு</span>,
      services: ["Street Lighting", "Electrical Maintenance", "Power Supply"],
      link: "/electrical"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">
            {isEnglish ? "Municipal Departments" : <span className="tamil">நகராட்சி துறைகள்</span>}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            {isEnglish 
              ? "Our specialized departments work together to provide comprehensive municipal services to citizens of Tambaram City." 
              : <span className="tamil">எங்கள் சிறப்பு துறைகள் தாம்பரம் நகர குடிமக்களுக்கு விரிவான நகராட்சி சேவைகளை வழங்க ஒன்றாக வேலை செய்கின்றன.</span>}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dept, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="text-primary-600 mb-4 group-hover:text-accent transition-colors">
                {dept.icon}
              </div>
              <h3 className="text-lg font-bold text-primary-800 mb-2">
                {dept.name}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {dept.description}
              </p>
              <div className="space-y-1">
                {dept.services.slice(0, 3).map((service, serviceIndex) => (
                  <div key={serviceIndex} className="text-xs text-primary-600 bg-primary-50 px-2 py-1 rounded">
                    {service}
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <a 
                  href={dept.link}
                  className="text-primary-600 hover:text-primary-800 font-medium text-sm"
                >
                  {isEnglish ? "Learn More →" : <span className="tamil">மேலும் அறிய →</span>}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DepartmentCards;