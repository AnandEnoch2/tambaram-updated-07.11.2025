import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Users, Shield, CheckCircle, ArrowRight, Globe, Database, Settings } from 'lucide-react';

const EGovernance = ({ isEnglish }: { isEnglish: boolean }) => {
  const phaseIModules = [
    "Birth and Death Registration",
    "Property Tax",
    "Water Supply",
    "Profession Tax",
    "Non Tax Items",
    "Under Ground Drainage",
    "Trade License",
    "Financial Accounting",
    "Citizen facilitation Center",
    "Citizen Portal",
    "Grievance Redressal",
    "System Administrator"
  ];

  const phaseIIModules = [
    "Agenda",
    "Assembly Questions and Answers",
    "Integrated Personnel Management System",
    "Legal",
    "Asset Booking Asset Management",
    "Audit",
    "Building Plan",
    "Employee Self Service",
    "E-office",
    "Hospital Management",
    "Procurement",
    "School Management",
    "Solid Waste Management",
    "Vehicle management",
    "Ward Works"
  ];

  const applicationFeatures = [
    "Single login",
    "Unique User ID",
    "Role based solution",
    "Workflow based",
    "Biometric login",
    "Dashboard",
    "Citizen Portal",
    "Bi-lingual",
    "Audit Trail enabled",
    "Integrated with single window system",
    "High Availability (24×7)",
    "SMS and email enabled",
    "Multiple Delivery Channels",
    "Integrated with Payment Gateway",
    "Integrated with Common Service Centre",
    "Access Security through UID,PWD, Biometric enabled Service Oriented Architecture"
  ];

  const citizenBenefits = [
    "A transparent system with visible accountability from the Department Convenience in interaction with the Department",
    "To get timely services and accurate information about his queries relation to services provided and participation in matters relating to them.",
    "To get timely services and accurate information about his queries relation to services provided and participation in matters relating to them.",
    "Minimum turnaround time in receiving a service",
    "Availability of a virtual interface (anywhere, anytime interface like internet) with the department than a physical interface",
    "Efficient mechanism for Grievances redressal and filing appeals",
    "Speedy disposal of appeals",
    "Elimination of discretionary human interface in the decision making processes while dealing with the public."
  ];

  const employeeBenefits = [
    "Greater transparency and accountability in the system to bring credibility to the intra-departmental processes Simplification of Administration of the department",
    "Simplification of Administration of the department",
    "Strengthen the head count in the service delivery front to avoid backlog and delivery of services in front line offices",
    "Capacity Building of the Key Resource Persons through extensive training on Technical lines and strengthening the institutional capacity building framework",
    "Performance incentives for motivation of the Project Team and the Operational Team",
    "In-house training facility"
  ];

  return (
    <div>
      {/* Header */}
      <div className="bg-primary-800 py-12">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Monitor className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "E-Governance" : <span className="tamil">மின்-ஆட்சி</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Digital transformation of municipal services through integrated e-solutions" 
                : <span className="tamil">ஒருங்கிணைந்த மின்-தீர்வுகள் மூலம் நகராட்சி சேவைகளின் டிஜிட்டல் மாற்றம்</span>}
            </p>
          </motion.div>
        </div>
      </div>

      {/* UTIS Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-blue-600 mb-4">
              Urban Tree Information System (UTIS)
            </h2>
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">
              Urban Tree – An integrated e-Solution for ULB's
            </h3>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold text-green-600 mb-6">
              {isEnglish ? "Vision" : <span className="tamil">தொலைநோக்கு</span>}
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              {isEnglish 
                ? "To make all Urban Local Body Services accessible to the common man from anywhere, anytime through various service delivery outlets and ensure efficiency, accuracy, transparency speedy & reliability of such services, at affordable costs to the basic needs of the common man in the State of Tamilnadu."
                : <span className="tamil">தமிழ்நாடு மாநிலத்தில் பொதுமக்களின் அடிப்படைத் தேவைகளுக்கு மலிவு விலையில், அனைத்து நகர்ப்புற உள்ளாட்சி அமைப்பு சேவைகளை எங்கிருந்தும், எப்போதும் பல்வேறு சேவை வழங்கல் நிலையங்கள் மூலம் பொதுமக்களுக்கு அணுகக்கூடியதாக ஆக்குவதும், அத்தகைய சேவைகளின் திறன், துல்லியம், வெளிப்படைத்தன்மை, வேகம் மற்றும் நம்பகத்தன்மையை உறுதி செய்வதும்.</span>}
            </p>
          </motion.div>

          {/* Phase I Modules */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold text-green-600 mb-6">
              {isEnglish ? "Phase I Modules" : <span className="tamil">கட்டம் I தொகுதிகள்</span>}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {phaseIModules.map((module, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center p-3 bg-green-50 rounded-lg"
                >
                  <CheckCircle size={16} className="text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-800">{module}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Phase II Modules */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold text-green-600 mb-6">
              {isEnglish ? "Phase II Modules" : <span className="tamil">கட்டம் II தொகுதிகள்</span>}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {phaseIIModules.map((module, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center p-3 bg-blue-50 rounded-lg"
                >
                  <CheckCircle size={16} className="text-blue-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-800">{module}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Application Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold text-green-600 mb-6">
              {isEnglish ? "Application Features" : <span className="tamil">பயன்பாட்டு அம்சங்கள்</span>}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {applicationFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center p-3 bg-purple-50 rounded-lg"
                >
                  <Settings size={16} className="text-purple-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-800">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Benefits to Citizens */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-green-600 mb-6 flex items-center">
                <Users className="mr-3" />
                {isEnglish ? "Benefits to Citizen" : <span className="tamil">குடிமக்களுக்கான நன்மைகள்</span>}
              </h3>
              <div className="space-y-4">
                {citizenBenefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start p-4 bg-white rounded-lg shadow-sm"
                  >
                    <ArrowRight size={16} className="text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Benefits to Employees */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-green-600 mb-6 flex items-center">
                <Shield className="mr-3" />
                {isEnglish ? "Benefits to employees – G2G" : <span className="tamil">ஊழியர்களுக்கான நன்மைகள் – G2G</span>}
              </h3>
              <div className="space-y-4">
                {employeeBenefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start p-4 bg-white rounded-lg shadow-sm"
                  >
                    <ArrowRight size={16} className="text-blue-600 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary-800 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">
              {isEnglish ? "Experience Digital Governance" : <span className="tamil">டிஜிட்டல் ஆட்சியை அனுபவிக்கவும்</span>}
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              {isEnglish 
                ? "Join the digital revolution in municipal services. Access all services online with transparency, efficiency, and convenience." 
                : <span className="tamil">நகராட்சி சேவைகளில் டிஜிட்டல் புரட்சியில் சேருங்கள். வெளிப்படைத்தன்மை, திறன் மற்றும் வசதியுடன் அனைத்து சேவைகளையும் ஆன்லைனில் அணுகவும்.</span>}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="https://tnurbanepay.tn.gov.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                {isEnglish ? "Access Services" : <span className="tamil">சேவைகளை அணுகவும்</span>}
              </a>
              <a 
                href="/citizen-portal" 
                className="btn btn-outline bg-transparent border-white text-white hover:bg-white/10"
              >
                {isEnglish ? "Citizen Portal" : <span className="tamil">குடிமக்கள் போர்டல்</span>}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default EGovernance;