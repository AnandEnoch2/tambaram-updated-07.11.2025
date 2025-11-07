import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, MapPin, Users, Calendar, Building } from 'lucide-react';

const TNSUDPReport = ({ isEnglish }: { isEnglish: boolean }) => {
  const reports = [
    {
      title: isEnglish ? "TNSUDP – Roads and SWD – EA Report" : <span className="tamil">TNSUDP – சாலைகள் மற்றும் SWD – EA அறிக்கை</span>,
      description: isEnglish 
        ? "Environmental Assessment report for Tamil Nadu Sustainable Urban Development Project covering roads and storm water drainage systems"
        : <span className="tamil">சாலைகள் மற்றும் புயல் நீர் வடிகால் அமைப்புகளை உள்ளடக்கிய தமிழ்நாடு நிலையான நகர்ப்புற வளர்ச்சி திட்டத்திற்கான சுற்றுச்சூழல் மதிப்பீட்டு அறிக்கை</span>,
      icon: <FileText className="h-6 w-6" />,
      link: "/ENVIRONMENTAL-REPORT.pdf",
      type: "main-report"
    }
  ];

  const annexures = [
    {
      title: isEnglish ? "Annexure 1 - Tambaram Environmental Screening" : <span className="tamil">இணைப்பு 1 - தாம்பரம் சுற்றுச்சூழல் ஸ்கிரீனிங்</span>,
      description: isEnglish 
        ? "Environmental screening assessment for Tambaram area under TNSUDP project"
        : <span className="tamil">TNSUDP திட்டத்தின் கீழ் தாம்பரம் பகுதிக்கான சுற்றுச்சூழல் ஸ்கிரீனிங் மதிப்பீடு</span>,
      link: "/Tambaram-Env.pdf",
      type: "annexure"
    },
    {
      title: isEnglish ? "Annexure 1 - Tambaram Town Map" : <span className="tamil">இணைப்பு 1 - தாம்பரம் நகர வரைபடம்</span>,
      description: isEnglish 
        ? "Detailed town map of Tambaram showing project areas and infrastructure"
        : <span className="tamil">திட்ட பகுதிகள் மற்றும் உள்கட்டமைப்பைக் காட்டும் தாம்பரத்தின் விரிவான நகர வரைபடம்</span>,
      link: "/Tambaram-Town-map.jpg",
      type: "annexure"
    },
    {
      title: isEnglish ? "Annexure 2 - TNSUDP 2020-21" : <span className="tamil">இணைப்பு 2 - TNSUDP 2020-21</span>,
      description: isEnglish 
        ? "TNSUDP project documentation and progress report for the year 2020-21"
        : <span className="tamil">2020-21 ஆம் ஆண்டுக்கான TNSUDP திட்ட ஆவணங்கள் மற்றும் முன்னேற்ற அறிக்கை</span>,
      link: "/TNSUDP-2020-21.pdf",
      type: "annexure"
    },
    {
      title: isEnglish ? "Annexure 2 - TNSUDP 2020-2021 Attendance" : <span className="tamil">இணைப்பு 2 - TNSUDP 2020-2021 வருகை</span>,
      description: isEnglish 
        ? "Attendance records and meeting documentation for TNSUDP project meetings during 2020-2021"
        : <span className="tamil">2020-2021 இல் TNSUDP திட்ட கூட்டங்களுக்கான வருகை பதிவுகள் மற்றும் கூட்ட ஆவணங்கள்</span>,
      link: "/TNSUDP-2020-2021-Attendance-.pdf",
      type: "annexure"
    }
  ];

  const projectHighlights = [
    {
      icon: <Building className="h-8 w-8" />,
      title: isEnglish ? "Infrastructure Development" : <span className="tamil">உள்கட்டமைப்பு வளர்ச்சி</span>,
      description: isEnglish 
        ? "Comprehensive road network improvement and storm water drainage systems"
        : <span className="tamil">விரிவான சாலை நெட்வொர்க் மேம்பாடு மற்றும் புயல் நீர் வடிகால் அமைப்புகள்</span>
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: isEnglish ? "Environmental Assessment" : <span className="tamil">சுற்றுச்சூழல் மதிப்பீடு</span>,
      description: isEnglish 
        ? "Thorough environmental impact assessment and mitigation measures"
        : <span className="tamil">முழுமையான சுற்றுச்சூழல் தாக்க மதிப்பீடு மற்றும் தணிப்பு நடவடிக்கைகள்</span>
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: isEnglish ? "Community Engagement" : <span className="tamil">சமூக ஈடுபாடு</span>,
      description: isEnglish 
        ? "Stakeholder consultations and community participation in project planning"
        : <span className="tamil">திட்ட திட்டமிடலில் பங்குதாரர் ஆலோசனைகள் மற்றும் சமூக பங்கேற்பு</span>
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
            <FileText className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "TNSUDP - Roads and SWD - EA Report" : <span className="tamil">TNSUDP - சாலைகள் மற்றும் SWD - EA அறிக்கை</span>}
            </h1>
            <h2 className="text-2xl font-semibold text-white/90 mb-4">
              {isEnglish ? "Tamil Nadu Sustainable Urban Development Project" : <span className="tamil">தமிழ்நாடு நிலையான நகர்ப்புற வளர்ச்சி திட்டம்</span>}
            </h2>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Comprehensive environmental assessment and project documentation for sustainable urban infrastructure development in Tambaram."
                : <span className="tamil">தாம்பரத்தில் நிலையான நகர்ப்புற உள்கட்டமைப்பு வளர்ச்சிக்கான விரிவான சுற்றுச்சூழல் மதிப்பீடு மற்றும் திட்ட ஆவணங்கள்.</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            
            {/* Project Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-primary-800 mb-6">
                {isEnglish ? "Project Overview" : <span className="tamil">திட்ட கண்ணோட்டம்</span>}
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {isEnglish 
                  ? "The Tamil Nadu Sustainable Urban Development Project (TNSUDP) is a comprehensive initiative aimed at improving urban infrastructure, particularly focusing on road networks and storm water drainage systems. This Environmental Assessment (EA) report provides detailed analysis of the environmental impacts and mitigation measures for the Tambaram component of the project."
                  : <span className="tamil">தமிழ்நாடு நிலையான நகர்ப்புற வளர்ச்சி திட்டம் (TNSUDP) நகர்ப்புற உள்கட்டமைப்பை மேம்படுத்துவதை நோக்கமாகக் கொண்ட ஒரு விரிவான முன்முயற்சியாகும், குறிப்பாக சாலை நெட்வொர்க்குகள் மற்றும் புயல் நீர் வடிகால் அமைப்புகளில் கவனம் செலுத்துகிறது. இந்த சுற்றுச்சூழல் மதிப்பீட்டு (EA) அறிக்கை திட்டத்தின் தாம்பரம் கூறுக்கான சுற்றுச்சூழல் தாக்கங்கள் மற்றும் தணிப்பு நடவடிக்கைகளின் விரிவான பகுப்பாய்வை வழங்குகிறது.</span>}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projectHighlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center p-4 bg-primary-50 rounded-lg"
                  >
                    <div className="text-primary-600 mb-3 flex justify-center">
                      {highlight.icon}
                    </div>
                    <h3 className="font-bold text-primary-800 mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {highlight.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Main Report */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <h2 className="text-2xl font-bold text-primary-800 mb-6">
                {isEnglish ? "Main Report" : <span className="tamil">முக்கிய அறிக்கை</span>}
              </h2>
              
              {reports.map((report, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start flex-1">
                      <div className="text-primary-600 mr-4 mt-1">
                        {report.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-primary-800 mb-2">
                          {report.title}
                        </h3>
                        <p className="text-gray-600 mb-4">
                          {report.description}
                        </p>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar size={16} className="mr-2" />
                          <span>
                            {isEnglish ? "Updated: 2021" : "புதுப்பிக்கப்பட்டது: 2021"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <a
                      href={report.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary flex items-center ml-4"
                    >
                      <Download size={16} className="mr-2" />
                      {isEnglish ? "Download" : <span className="tamil">பதிவிறக்கம்</span>}
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Annexures */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mb-8"
            >
              <h2 className="text-2xl font-bold text-primary-800 mb-6">
                {isEnglish ? "Annexures" : <span className="tamil">இணைப்புகள்</span>}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {annexures.map((annexure, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-center mb-3">
                      <FileText className="text-blue-600 mr-3" size={20} />
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                        {isEnglish ? "ANNEXURE" : "இணைப்பு"}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-primary-800 mb-2">
                      {annexure.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {annexure.description}
                    </p>
                    
                    <a
                      href={annexure.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline flex items-center justify-center w-full"
                    >
                      <Download size={16} className="mr-2" />
                      {isEnglish ? "View Document" : <span className="tamil">ஆவணத்தைப் பார்க்கவும்</span>}
                    </a>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Project Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-lg shadow-md p-8 mb-8"
            >
              <h3 className="text-xl font-bold text-primary-800 mb-6">
                {isEnglish ? "Project Timeline & Status" : <span className="tamil">திட்ட காலக்கெடு & நிலை</span>}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 mb-2">2020</div>
                  <p className="text-sm text-green-700">
                    {isEnglish ? "Project Initiation" : <span className="tamil">திட்ட தொடக்கம்</span>}
                  </p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600 mb-2">2021</div>
                  <p className="text-sm text-blue-700">
                    {isEnglish ? "EA Report Completion" : <span className="tamil">EA அறிக்கை முடிவு</span>}
                  </p>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600 mb-2">2022</div>
                  <p className="text-sm text-orange-700">
                    {isEnglish ? "Implementation Phase" : <span className="tamil">செயல்படுத்தல் கட்டம்</span>}
                  </p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600 mb-2">2024</div>
                  <p className="text-sm text-purple-700">
                    {isEnglish ? "Project Completion" : <span className="tamil">திட்ட முடிவு</span>}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="bg-white rounded-lg shadow-md p-8"
            >
              <h3 className="text-xl font-bold text-primary-800 mb-6">
                {isEnglish ? "Project Information & Contact" : <span className="tamil">திட்ட தகவல் & தொடர்பு</span>}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">
                    {isEnglish ? "Project Details:" : <span className="tamil">திட்ட விவரங்கள்:</span>}
                  </h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Total project cost: ₹20 Crores" 
                          : <span className="tamil">மொத்த திட்ட செலவு: ₹20 கோடி</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Road length covered: 16.724 km" 
                          : <span className="tamil">சாலை நீளம்: 16.724 கி.மீ</span>}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2 mt-1">•</span>
                      <span>
                        {isEnglish 
                          ? "Storm water drainage network improvement" 
                          : <span className="tamil">புயல் நீர் வடிகால் நெட்வொர்க் மேம்பாடு</span>}
                      </span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">
                    {isEnglish ? "For More Information:" : <span className="tamil">மேலும் தகவலுக்கு:</span>}
                  </h4>
                  <div className="space-y-2 text-gray-700">
                    <p>
                      <span className="font-medium">
                        {isEnglish ? "Engineering Department" : <span className="tamil">பொறியியல் துறை</span>}
                      </span>
                    </p>
                    <p>
                      {isEnglish ? "Phone: 044-22266206" : "தொலைபேசி: 044-22266206"}
                    </p>
                    <p>
                      {isEnglish ? "Email: engineering@tambaram.gov.in" : "மின்னஞ்சல்: engineering@tambaram.gov.in"}
                    </p>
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

export default TNSUDPReport;