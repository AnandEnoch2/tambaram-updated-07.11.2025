import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle, Clock, Users, Building, Recycle, Target, BarChart3 } from 'lucide-react';

const AmrutReforms = ({ isEnglish }: { isEnglish: boolean }) => {
  const [activeReform, setActiveReform] = useState<number | null>(null);

  const reforms = [
    {
      id: 1,
      title: isEnglish ? "Reform I - Human Resource Management" : <span className="tamil">சீர்திருத்தம் I - மனித வள மேலாண்மை</span>,
      icon: <Users className="h-8 w-8" />,
      color: "bg-blue-500",
      items: [
        {
          text: isEnglish ? "Online Notification of Recruitment rules for all Municipal cadres" : <span className="tamil">அனைத்து நகராட்சி பணியாளர்களுக்கான ஆட்சேர்ப்பு விதிகளின் ஆன்லைன் அறிவிப்பு</span>,
          status: "completed"
        },
        {
          text: isEnglish ? "Online up to Date Service Records" : <span className="tamil">ஆன்லைன் புதுப்பித்த சேவை பதிவுகள்</span>,
          status: "completed"
        },
        {
          text: isEnglish ? "Staff details and Seniority List" : <span className="tamil">ஊழியர் விவரங்கள் மற்றும் மூத்தமை பட்டியல்</span>,
          status: "completed"
        },
        {
          text: isEnglish ? "Online Bio Metric Attendance System" : <span className="tamil">ஆன்லைன் பயோ மெட்ரிக் வருகை அமைப்பு</span>,
          status: "completed"
        },
        {
          text: isEnglish ? "Online Payment of Salary and Wages" : <span className="tamil">சம்பளம் மற்றும் கூலியின் ஆன்லைன் கட்டணம்</span>,
          status: "completed"
        },
        {
          text: isEnglish ? "Online Employees Grievance Redressal System" : <span className="tamil">ஆன்லைன் ஊழியர் புகார் தீர்வு அமைப்பு</span>,
          status: "completed"
        },
        {
          text: isEnglish ? "Suo-motu disclosure under RTI Act" : <span className="tamil">RTI சட்டத்தின் கீழ் சுயமாக வெளிப்படுத்தல்</span>,
          status: "completed"
        }
      ]
    },
    {
      id: 2,
      title: isEnglish ? "Reform II - Procurement & Asset Management" : <span className="tamil">சீர்திருத்தம் II - கொள்முதல் & சொத்து மேலாண்மை</span>,
      icon: <Building className="h-8 w-8" />,
      color: "bg-green-500",
      items: [
        {
          text: isEnglish ? "Online issue of Notice inviting Tender and Providing tender documents" : <span className="tamil">ஏலம் அழைக்கும் அறிவிப்பு மற்றும் ஏல ஆவணங்களை வழங்குவதின் ஆன்லைன் வெளியீடு</span>,
          status: "completed"
        },
        {
          text: isEnglish ? "Online submission of tender including online payment of EMD" : <span className="tamil">EMD ஆன்லைன் கட்டணம் உட்பட ஏலத்தின் ஆன்லைன் சமர்ப்பணம்</span>,
          status: "completed"
        },
        {
          text: isEnglish ? "Online Payments to contractor" : <span className="tamil">ஒப்பந்ததாரருக்கு ஆன்லைன் கட்டணங்கள்</span>,
          status: "completed"
        },
        {
          text: isEnglish ? "Geo tagging of Assets created" : <span className="tamil">உருவாக்கப்பட்ட சொத்துகளின் புவியியல் குறியிடல்</span>,
          status: "completed"
        }
      ]
    },
    {
      id: 4,
      title: isEnglish ? "Reform IV - Financial Transparency" : <span className="tamil">சீர்திருத்தம் IV - நிதி வெளிப்படைத்தன்மை</span>,
      icon: <BarChart3 className="h-8 w-8" />,
      color: "bg-purple-500",
      items: [
        {
          text: isEnglish ? "Annual Financial Statement" : <span className="tamil">வருடாந்திர நிதி அறிக்கை</span>,
          status: "completed"
        }
      ]
    },
    {
      id: 5,
      title: isEnglish ? "Reform V - Infrastructure Development" : <span className="tamil">சீர்திருத்தம் V - உள்கட்டமைப்பு வளர்ச்சி</span>,
      icon: <Target className="h-8 w-8" />,
      color: "bg-orange-500",
      items: [
        {
          text: isEnglish ? "Development / construction and value addition in a park with children's facilities" : <span className="tamil">குழந்தைகள் வசதிகளுடன் கூடிய பூங்காவில் வளர்ச்சி / கட்டுமானம் மற்றும் மதிப்பு சேர்க்கை</span>,
          status: "completed"
        }
      ]
    },
    {
      id: 6,
      title: isEnglish ? "Reform VI - Solid Waste Management" : <span className="tamil">சீர்திருத்தம் VI - திட கழிவு மேலாண்மை</span>,
      icon: <Recycle className="h-8 w-8" />,
      color: "bg-emerald-500",
      items: [
        {
          text: isEnglish ? "City Sanitation Plan" : <span className="tamil">நகர சுகாதார திட்டம்</span>,
          status: "completed",
          subtext: isEnglish ? "City Sanitation Plan – DPR" : <span className="tamil">நகர சுகாதார திட்டம் – DPR</span>
        },
        {
          text: isEnglish ? "Elimination of Open defecation" : <span className="tamil">திறந்தவெளி மலம் கழித்தலை ஒழித்தல்</span>,
          status: "completed"
        },
        {
          text: isEnglish ? "% of wards with 100% door to door waste collection" : <span className="tamil">100% வீடு வீடாக கழிவு சேகரிப்பு உள்ள வார்டுகளின் %</span>,
          status: "completed",
         
        },
        {
          text: isEnglish ? "% of complaints resolution on Swachh App" : <span className="tamil">ஸ்வச் ஆப்பில் புகார் தீர்வின் %</span>,
          status: "completed",
        
        },
        {
          text: isEnglish ? "Percentage of wards practicing 100% source segregation" : <span className="tamil">100% மூல பிரித்தல் பின்பற்றும் வார்டுகளின் சதவீதம்</span>,
          status: "completed",
        
        },
        {
          text: isEnglish ? "% of waste being processed scientifically" : <span className="tamil">அறிவியல் முறையில் செயலாக்கப்படும் கழிவின் %</span>,
          status: "completed",
          
        }
      ]
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-600" size={16} />;
      case 'in-progress':
        return <Clock className="text-orange-600" size={16} />;
      default:
        return <Clock className="text-gray-600" size={16} />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return isEnglish ? "Completed" : <span className="tamil">முடிந்தது</span>;
      case 'in-progress':
        return isEnglish ? "In Progress" : <span className="tamil">நடந்து கொண்டிருக்கிறது</span>;
      default:
        return isEnglish ? "Pending" : <span className="tamil">நிலுவையில்</span>;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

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
              {isEnglish ? "AMRUT Reforms" : <span className="tamil">AMRUT சீர்திருத்தங்கள்</span>}
            </h1>
            <h2 className="text-2xl font-semibold text-white/90 mb-4">
              {isEnglish ? "Atal Mission for Rejuvenation and Urban Transformation" : <span className="tamil">அடல் மிஷன் ஃபார் ரிஜுவினேஷன் அண்ட் அர்பன் ட்ரான்ஸ்ஃபார்மேஷன்</span>}
            </h2>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Comprehensive reforms implemented by Tambaram Corporation under the AMRUT scheme to enhance urban governance and service delivery." 
                : <span className="tamil">நகர்ப்புற ஆட்சி மற்றும் சேவை வழங்கலை மேம்படுத்த AMRUT திட்டத்தின் கீழ் தாம்பரம் நகராட்சியால் செயல்படுத்தப்பட்ட விரிவான சீர்திருத்தங்கள்.</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            
            {/* Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-primary-800 mb-6">
                {isEnglish ? "AMRUT Reforms Overview" : <span className="tamil">AMRUT சீர்திருத்தங்கள் கண்ணோட்டம்</span>}
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {isEnglish 
                  ? "The Atal Mission for Rejuvenation and Urban Transformation (AMRUT) is a flagship scheme of the Government of India aimed at improving urban infrastructure and governance. Tambaram Corporation has successfully implemented various reforms under this mission to enhance transparency, efficiency, and citizen services."
                  : <span className="tamil">அடல் மிஷன் ஃபார் ரிஜுவினேஷன் அண்ட் அர்பன் ட்ரான்ஸ்ஃபார்மேஷன் (AMRUT) என்பது நகர்ப்புற உள்கட்டமைப்பு மற்றும் ஆட்சியை மேம்படுத்துவதை நோக்கமாகக் கொண்ட இந்திய அரசின் முக்கிய திட்டமாகும். வெளிப்படைத்தன்மை, திறன் மற்றும் குடிமக்கள் சேவைகளை மேம்படுத்த தாம்பரம் நகராட்சி இந்த பணியின் கீழ் பல்வேறு சீர்திருத்தங்களை வெற்றிகரமாக செயல்படுத்தியுள்ளது.</span>}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600 mb-2">6</div>
                  <p className="text-blue-800 font-medium">
                    {isEnglish ? "Reform Categories" : <span className="tamil">சீர்திருத்த வகைகள்</span>}
                  </p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 mb-2">18</div>
                  <p className="text-green-800 font-medium">
                    {isEnglish ? "Total Reforms" : <span className="tamil">மொத்த சீர்திருத்தங்கள்</span>}
                  </p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600 mb-2">89%</div>
                  <p className="text-purple-800 font-medium">
                    {isEnglish ? "Implementation Rate" : <span className="tamil">செயல்படுத்தல் விகிதம்</span>}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Reforms List */}
            <div className="space-y-6">
              {reforms.map((reform, index) => (
                <motion.div
                  key={reform.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-md overflow-hidden"
                >
                  <div 
                    className={`${reform.color} text-white p-6 cursor-pointer`}
                    onClick={() => setActiveReform(activeReform === reform.id ? null : reform.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="mr-4">
                          {reform.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold">{reform.title}</h3>
                          <p className="text-white/80 text-sm">
                            {reform.items.length} {isEnglish ? "initiatives" : "முன்முயற்சிகள்"}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">
                          {Math.round((reform.items.filter(item => item.status === 'completed').length / reform.items.length) * 100)}%
                        </div>
                        <div className="text-white/80 text-sm">
                          {isEnglish ? "Complete" : "முடிந்தது"}
                        </div>
                      </div>
                    </div>
                  </div>

                  {activeReform === reform.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-6"
                    >
                      <div className="space-y-4">
                        {reform.items.map((item, itemIndex) => (
                          <motion.div
                            key={itemIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: itemIndex * 0.1 }}
                            className="flex items-start justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors duration-200"
                            onClick={() => {
                              // Generate PDF filename based on item text
                              const pdfName = item.text
                                .toLowerCase()
                                .replace(/[^a-z0-9\s]/g, '')
                                .replace(/\s+/g, '-')
                                .substring(0, 50) + '.pdf';
                              window.open(`/${pdfName}`, '_blank');
                            }}
                          >
                            <div className="flex-1">
                              <div className="flex items-start">
                                <div className="mr-3 mt-1">
                                  {getStatusIcon(item.status)}
                                </div>
                                <div>
                                  <p className="text-gray-800 font-medium hover:text-primary-700 transition-colors">{item.text}</p>
                                  {item.subtext && (
                                    <p className="text-gray-600 text-sm mt-1">{item.subtext}</p>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="mt-2 text-xs text-gray-500 hover:text-primary-600 transition-colors">
                                {isEnglish ? "Click to view PDF" : <span className="tamil">PDF பார்க்க கிளிக் செய்யவும்</span>}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Status Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-12 bg-white rounded-lg shadow-md p-8"
            >
              <h3 className="text-xl font-bold text-primary-800 mb-6">
                {isEnglish ? "Status of Solid Waste Management" : <span className="tamil">திட கழிவு மேலாண்மையின் நிலை</span>}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
                  <p className="text-green-800 font-medium text-sm">
                    {isEnglish ? "Door to Door Collection" : <span className="tamil">வீடு வீடாக சேகரிப்பு</span>}
                  </p>
                </div>
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">92%</div>
                  <p className="text-blue-800 font-medium text-sm">
                    {isEnglish ? "Complaint Resolution" : <span className="tamil">புகார் தீர்வு</span>}
                  </p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">78%</div>
                  <p className="text-purple-800 font-medium text-sm">
                    {isEnglish ? "Source Segregation" : <span className="tamil">மூல பிரித்தல்</span>}
                  </p>
                </div>
                <div className="bg-orange-50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-2">70%</div>
                  <p className="text-orange-800 font-medium text-sm">
                    {isEnglish ? "Scientific Processing" : <span className="tamil">அறிவியல் செயலாக்கம்</span>}
                  </p>
                </div>
                <div className="bg-red-50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">100%</div>
                  <p className="text-red-800 font-medium text-sm">
                    {isEnglish ? "Open Defecation Free" : <span className="tamil">திறந்தவெளி மலம் கழித்தல் இல்லாத</span>}
                  </p>
                </div>
                <div className="bg-indigo-50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-indigo-600 mb-2">100%</div>
                  <p className="text-indigo-800 font-medium text-sm">
                    {isEnglish ? "Sanitation Plan" : <span className="tamil">சுகாதார திட்டம்</span>}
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
              className="mt-8 bg-white rounded-lg shadow-md p-6"
            >
              <h3 className="text-lg font-bold text-primary-800 mb-4">
                {isEnglish ? "For More Information" : <span className="tamil">மேலும் தகவலுக்கு</span>}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "AMRUT Cell" : <span className="tamil">AMRUT பிரிவு</span>}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {isEnglish ? "Phone: 044-22266206" : "தொலைபேசி: 044-22266206"}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {isEnglish ? "Email: amrut@tambaram.gov.in" : "மின்னஞ்சல்: amrut@tambaram.gov.in"}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {isEnglish ? "Implementation Status" : <span className="tamil">செயல்படுத்தல் நிலை</span>}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {isEnglish ? "Last Updated: January 2025" : "கடைசியாக புதுப்பிக்கப்பட்டது: ஜனவரி 2025"}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {isEnglish ? "Next Review: March 2025" : "அடுத்த மதிப்பாய்வு: மார்ச் 2025"}
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default AmrutReforms;