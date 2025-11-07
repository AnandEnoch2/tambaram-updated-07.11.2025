import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Building, FileText, Users, Phone, Mail, Clock, Ruler, Home, Factory } from 'lucide-react';

const TownPlanningSection = ({ isEnglish }: { isEnglish: boolean }) => {
  const planningServices = [
    {
      icon: <Building className="h-8 w-8" />,
      title: isEnglish ? "Building Plan Approval" : <span className="tamil">கட்டிட திட்ட அனுமதி</span>,
      description: isEnglish 
        ? "Approval of building plans for residential, commercial, and industrial constructions" 
        : <span className="tamil">குடியிருப்பு, வணிக மற்றும் தொழில்துறை கட்டுமானங்களுக்கான கட்டிட திட்ட அனுமதி</span>,
      services: [
        isEnglish ? "New Building Plan Approval" : "புதிய கட்டிட திட்ட அனுமதி",
        isEnglish ? "Building Plan Modification" : "கட்டிட திட்ட மாற்றம்",
        isEnglish ? "Completion Certificate" : "முடிவு சான்றிதழ்"
      ]
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: isEnglish ? "Layout Approval" : <span className="tamil">தளவமைப்பு அனுமதி</span>,
      description: isEnglish 
        ? "Approval of subdivision layouts and development schemes" 
        : <span className="tamil">துணைப்பிரிவு தளவமைப்புகள் மற்றும் வளர்ச்சி திட்டங்களின் அனுமதி</span>,
      services: [
        isEnglish ? "Residential Layout Approval" : "குடியிருப்பு தளவமைப்பு அனுமதி",
        isEnglish ? "Commercial Layout Approval" : "வணிக தளவமைப்பு அனுமதி",
        isEnglish ? "Layout Modification" : "தளவமைப்பு மாற்றம்"
      ]
    },
    {
      icon: <Ruler className="h-8 w-8" />,
      title: isEnglish ? "Development Control" : <span className="tamil">வளர்ச்சி கட்டுப்பாடு</span>,
      description: isEnglish 
        ? "Monitoring and controlling urban development as per master plan" 
        : <span className="tamil">மாஸ்டர் திட்டத்தின் படி நகர்ப்புற வளர்ச்சியை கண்காணித்தல் மற்றும் கட்டுப்படுத்துதல்</span>,
      services: [
        isEnglish ? "Zoning Compliance" : "மண்டல இணக்கம்",
        isEnglish ? "Development Monitoring" : "வளர்ச்சி கண்காணிப்பு",
        isEnglish ? "Violation Control" : "மீறல் கட்டுப்பாடு"
      ]
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: isEnglish ? "Planning Permissions" : <span className="tamil">திட்டமிடல் அனுமதிகள்</span>,
      description: isEnglish 
        ? "Various planning permissions and clearances for development projects" 
        : <span className="tamil">வளர்ச்சி திட்டங்களுக்கான பல்வேறு திட்டமிடல் அனுமதிகள் மற்றும் அனுமதிகள்</span>,
      services: [
        isEnglish ? "Change of Land Use" : "நில பயன்பாட்டு மாற்றம்",
        isEnglish ? "Setback Relaxation" : "பின்னடைவு தளர்வு",
        isEnglish ? "Height Clearance" : "உயர அனுமதி"
      ]
    }
  ];

  const townPlanningOfficers = [
    {
      name: "G. SIVAKUMAR",
      designation: isEnglish ? "Town Planning Officer" : <span className="tamil">நகர திட்டமிடல் அதிகாரி</span>,
      phone: "9444030586",
      email: "townplanning@tambaram.gov.in",
      zones: isEnglish ? "All Zones" : "அனைத்து மண்டலங்கள்",
      responsibilities: [
        isEnglish ? "Overall Town Planning Activities" : "ஒட்டுமொத்த நகர திட்டமிடல் நடவடிக்கைகள்",
        isEnglish ? "Building Plan Approvals" : "கட்டிட திட்ட அனுமதிகள்",
        isEnglish ? "Layout Approvals" : "தளவமைப்பு அனுமதிகள்",
        isEnglish ? "Development Control" : "வளர்ச்சி கட்டுப்பாடு"
      ]
    }
  ];

  const zoneInspectors = [
    { zone: "Zone 1", inspector: "SANTHOSH KUMAR K", designation: "Town Planning Inspector", contact: "7502940342", wards: "1-14" },
    { zone: "Zone 2", inspector: "G SIVAKUMAR", designation: "Town Planning Officer", contact: "9444030586", wards: "15-28" },
    { zone: "Zone 3", inspector: "SANTHOSH KUMAR K", designation: "Town Planning Inspector", contact: "7502940342", wards: "29-42" },
    { zone: "Zone 4", inspector: "G SIVAKUMAR", designation: "Town Planning Officer", contact: "9444030586", wards: "43-56" },
    { zone: "Zone 5", inspector: "M CHELLAPANDI", designation: "Town Planning Inspector", contact: "9790593017", wards: "57-70" }
  ];

  const planningStaff = [
    { slNo: 1, name: "G. SIVAKUMAR", designation: "Town Planning Officer" },
    { slNo: 2, name: "SANTHOSH KUMAR K", designation: "Town Planning Inspector" },
    { slNo: 3, name: "M CHELLAPANDI", designation: "Town Planning Inspector" },
    { slNo: 4, name: "R. MURUGAN", designation: "Junior Draughtsman" },
    { slNo: 5, name: "S. KUMAR", designation: "Junior Draughtsman" },
    { slNo: 6, name: "P. SELVAM", designation: "Field Assistant" },
    { slNo: 7, name: "K. RAMAN", designation: "Field Assistant" },
    { slNo: 8, name: "M. RAJA", designation: "Office Assistant" },
    { slNo: 9, name: "S. DEVI", designation: "Office Assistant" },
    { slNo: 10, name: "Vacant", designation: "Junior Assistant" }
  ];

  const buildingTypes = [
    {
      icon: <Home className="h-6 w-6" />,
      type: isEnglish ? "Residential" : <span className="tamil">குடியிருப்பு</span>,
      description: isEnglish ? "Houses, apartments, residential complexes" : <span className="tamil">வீடுகள், அபார்ட்மெண்ட்கள், குடியிருப்பு வளாகங்கள்</span>,
      color: "bg-green-500"
    },
    {
      icon: <Building className="h-6 w-6" />,
      type: isEnglish ? "Commercial" : <span className="tamil">வணிக</span>,
      description: isEnglish ? "Shops, offices, commercial buildings" : <span className="tamil">கடைகள், அலுவலகங்கள், வணிக கட்டிடங்கள்</span>,
      color: "bg-blue-500"
    },
    {
      icon: <Factory className="h-6 w-6" />,
      type: isEnglish ? "Industrial" : <span className="tamil">தொழில்துறை</span>,
      description: isEnglish ? "Factories, warehouses, industrial units" : <span className="tamil">தொழிற்சாலைகள், கிடங்குகள், தொழில்துறை அலகுகள்</span>,
      color: "bg-orange-500"
    }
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
            <MapPin className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "Town Planning Section" : <span className="tamil">நகர திட்டமிடல் பிரிவு</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Responsible for urban planning, building approvals, layout permissions, and development control in Tambaram Corporation." 
                : <span className="tamil">தாம்பரம் நகராட்சியில் நகர்ப்புற திட்டமிடல், கட்டிட அனுமதிகள், தளவமைப்பு அனுமதிகள் மற்றும் வளர்ச்சி கட்டுப்பாட்டுக்கு பொறுப்பு.</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            
            {/* Town Planning Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-primary-800 mb-8 text-center">
                {isEnglish ? "Town Planning Services" : <span className="tamil">நகர திட்டமிடல் சேவைகள்</span>}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {planningServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-center mb-4">
                      <div className="text-primary-600 mr-4">
                        {service.icon}
                      </div>
                      <h3 className="text-xl font-bold text-primary-800">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-4">
                      {service.description}
                    </p>
                    <div className="space-y-2">
                      {service.services.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-center">
                          <span className="w-2 h-2 bg-primary-600 rounded-full mr-3"></span>
                          <span className="text-sm text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Building Types */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <h3 className="text-2xl font-bold text-primary-800 mb-6 text-center">
                {isEnglish ? "Building Categories" : <span className="tamil">கட்டிட வகைகள்</span>}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {buildingTypes.map((building, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow"
                  >
                    <div className={`${building.color} text-white p-4 rounded-full inline-flex mb-4`}>
                      {building.icon}
                    </div>
                    <h4 className="text-lg font-bold text-primary-800 mb-2">
                      {building.type}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {building.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Town Planning Officer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-lg shadow-md overflow-hidden mb-8"
            >
              <div className="bg-blue-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Users className="mr-3" />
                  {isEnglish ? "Town Planning Officer" : <span className="tamil">நகர திட்டமிடல் அதிகாரி</span>}
                </h2>
              </div>
              
              <div className="p-6">
                {townPlanningOfficers.map((officer, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-xl font-bold text-primary-800 mb-2">{officer.name}</h3>
                      <p className="text-primary-600 font-semibold mb-4">{officer.designation}</p>
                      <div className="space-y-2">
                        <div className="flex items-center">
                          <Phone size={16} className="text-primary-600 mr-3" />
                          <span>{officer.phone}</span>
                        </div>
                        <div className="flex items-center">
                          <Mail size={16} className="text-primary-600 mr-3" />
                          <span>{officer.email}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin size={16} className="text-primary-600 mr-3" />
                          <span>{officer.zones}</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-primary-50 rounded-lg p-4">
                      <h4 className="font-semibold text-primary-800 mb-2">
                        {isEnglish ? "Key Responsibilities:" : <span className="tamil">முக்கிய பொறுப்புகள்:</span>}
                      </h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        {officer.responsibilities.map((responsibility, respIndex) => (
                          <li key={respIndex}>• {responsibility}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Zone-wise Inspectors */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-lg shadow-md overflow-hidden mb-8"
            >
              <div className="bg-green-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <MapPin className="mr-3" />
                  {isEnglish ? "Zone-wise Town Planning Inspectors" : <span className="tamil">மண்டல வாரியான நகர திட்டமிடல் ஆய்வாளர்கள்</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Zone" : <span className="tamil">மண்டலம்</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Inspector/Officer" : <span className="tamil">ஆய்வாளர்/அதிகாரி</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Designation" : <span className="tamil">பதவி</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Ward Numbers" : <span className="tamil">வார்டு எண்கள்</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Contact" : <span className="tamil">தொடர்பு</span>}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {zoneInspectors.map((zone, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="border border-gray-300 px-4 py-3 font-medium text-primary-800">
                            {zone.zone}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-gray-800 font-medium">
                            {zone.inspector}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-gray-700">
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              {zone.designation}
                            </span>
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-gray-700 text-sm">
                            {zone.wards}
                          </td>
                          <td className="border border-gray-300 px-4 py-3">
                            <a
                              href={`tel:${zone.contact}`}
                              className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
                            >
                              <Phone size={14} className="mr-1" />
                              {zone.contact}
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* Town Planning Staff Directory */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="bg-white rounded-lg shadow-md overflow-hidden mb-8"
            >
              <div className="bg-purple-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Users className="mr-3" />
                  {isEnglish ? "Town Planning Staff Directory" : <span className="tamil">நகர திட்டமிடல் ஊழியர் அடைவு</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "S.No" : <span className="tamil">வ.எண்</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Name" : <span className="tamil">பெயர்</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Designation" : <span className="tamil">பதவி</span>}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-blue-50">
                        <td colSpan={3} className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-800">
                          {isEnglish ? "TOWN PLANNING SECTION" : <span className="tamil">நகர திட்டமிடல் பிரிவு</span>}
                        </td>
                      </tr>
                      {planningStaff.map((staff, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="border border-gray-300 px-4 py-3 text-center font-medium text-gray-800">
                            {staff.slNo}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 font-medium text-gray-800">
                            {staff.name}
                          </td>
                          <td className="border border-gray-300 px-4 py-3 text-gray-700">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              staff.designation.includes('Officer') ? 'bg-purple-100 text-purple-800' :
                              staff.designation.includes('Inspector') ? 'bg-blue-100 text-blue-800' :
                              staff.designation.includes('Draughtsman') ? 'bg-green-100 text-green-800' :
                              staff.designation.includes('Assistant') ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {staff.designation}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* Application Process */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.0 }}
              className="bg-white rounded-lg shadow-md p-8 mb-8"
            >
              <h3 className="text-2xl font-bold text-primary-800 mb-6 text-center">
                {isEnglish ? "Building Plan Approval Process" : <span className="tamil">கட்டிட திட்ட அனுமதி செயல்முறை</span>}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  {
                    step: "1",
                    title: isEnglish ? "Submit Application" : <span className="tamil">விண்ணப்பம் சமர்ப்பிக்கவும்</span>,
                    description: isEnglish ? "Submit building plan with required documents" : <span className="tamil">தேவையான ஆவணங்களுடன் கட்டிட திட்டத்தை சமர்ப்பிக்கவும்</span>
                  },
                  {
                    step: "2",
                    title: isEnglish ? "Technical Review" : <span className="tamil">தொழில்நுட்ப மதிப்பாய்வு</span>,
                    description: isEnglish ? "Plan reviewed by technical team" : <span className="tamil">தொழில்நுட்ப குழுவால் திட்டம் மதிப்பாய்வு செய்யப்படுகிறது</span>
                  },
                  {
                    step: "3",
                    title: isEnglish ? "Site Inspection" : <span className="tamil">தள ஆய்வு</span>,
                    description: isEnglish ? "Physical verification of the site" : <span className="tamil">தளத்தின் உடல் சரிபார்ப்பு</span>
                  },
                  {
                    step: "4",
                    title: isEnglish ? "Approval/Rejection" : <span className="tamil">அனுமதி/நிராகரிப்பு</span>,
                    description: isEnglish ? "Final decision communicated" : <span className="tamil">இறுதி முடிவு தெரிவிக்கப்படுகிறது</span>
                  }
                ].map((step, index) => (
                  <div key={index} className="text-center">
                    <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                      {step.step}
                    </div>
                    <h4 className="font-bold text-primary-800 mb-2">{step.title}</h4>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Office Hours and Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-primary-800 mb-4 flex items-center">
                  <Clock className="mr-2" />
                  {isEnglish ? "Office Hours" : <span className="tamil">அலுவலக நேரம்</span>}
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <span className="font-medium">
                      {isEnglish ? "Monday - Friday:" : <span className="tamil">திங்கள் - வெள்ளி:</span>}
                    </span>
                    {isEnglish ? " 9:00 AM - 5:30 PM" : " காலை 9:00 - மாலை 5:30"}
                  </p>
                  <p>
                    <span className="font-medium">
                      {isEnglish ? "Saturday:" : <span className="tamil">சனி:</span>}
                    </span>
                    {isEnglish ? " 9:00 AM - 1:00 PM" : " காலை 9:00 - மதியம் 1:00"}
                  </p>
                  <p>
                    <span className="font-medium">
                      {isEnglish ? "Sunday:" : <span className="tamil">ஞாயிறு:</span>}
                    </span>
                    {isEnglish ? " Closed" : " மூடப்பட்டது"}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-primary-800 mb-4">
                  {isEnglish ? "Contact Town Planning Section" : <span className="tamil">நகர திட்டமிடல் பிரிவைத் தொடர்பு கொள்ளுங்கள்</span>}
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Phone size={16} className="text-primary-600 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">
                        {isEnglish ? "Phone" : <span className="tamil">தொலைபேசி</span>}
                      </p>
                      <p className="font-medium">044-22266206</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Mail size={16} className="text-primary-600 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">
                        {isEnglish ? "Email" : <span className="tamil">மின்னஞ்சல்</span>}
                      </p>
                      <p className="font-medium">townplanning@tambaram.gov.in</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MapPin size={16} className="text-primary-600 mr-3" />
                    <div>
                      <p className="text-sm text-gray-600">
                        {isEnglish ? "Address" : <span className="tamil">முகவரி</span>}
                      </p>
                      <p className="font-medium text-sm">28, Muthurenga Mudali Street, West Tambaram, Chennai – 600 045</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default TownPlanningSection;