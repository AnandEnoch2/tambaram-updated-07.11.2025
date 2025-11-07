import React from 'react';
import { motion } from 'framer-motion';
import { User, Phone, Mail, MapPin, Building, Users } from 'lucide-react';

const Commissioner = ({ isEnglish }: { isEnglish: boolean }) => {
  const commissionerData = {
    name: "Thiru.S.Balachander, I.A.S",
    designation: isEnglish ? "Corporation Commissioner" : <span className="tamil">நகராட்சி ஆணையர்</span>,
    officeAddress: "28, Muthurengam Street, West Tambaram, Chennai – 600 045.",
    phone: "044-22266206, 18004254355",
    email: "commr.tambaram@tn.gov.in"
  };

  const deputyCommissioners = [
    {
      name: "Tmt.S.Sasikala",
      officeAddress: "28, Muthurengam Street,West Tambaram, Chennai – 600 045.",
      email: "commr.tambaram@tn.gov.in"
    },
    {
      name: "Vacant",
      officeAddress: "28, Muthurengam Street,West Tambaram, Chennai – 600 045.",
      email: "commr.tambaram@tn.gov.in"
    }
  ];

  const cityEngineer = {
    name: "VIJULA.D",
    officeAddress: "28, Muthurengam Street,West Tambaram, Chennai – 600 045.",
    email: "commr.tambaram@tn.gov.in"
  };

  const assistantCommissioners = [
    {
      name: "Tmt.B.Sornalatha",
      officeAddress: "New Colony,Chrompet Chennai-44",
      email: "commr.tambaram@tn.gov.in"
    },
    {
      name: "Tmt.G.Rajalakshmi",
      officeAddress: "1,Kalaivani street, Kamarajapuram, Rajakillpakkam,Chennai -73",
      email: "commr.tambaram@tn.gov.in"
    }
  ];

  const assistantCommissionerRevenue = {
    name: "Senthil Kumar Rathinam",
    designation: isEnglish ? "Assistant Commissioner Revenue" : <span className="tamil">உதவி ஆணையர் வருவாய்</span>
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
            <User className="text-white mx-auto mb-4" size={48} />
            <h1 className="text-4xl font-bold text-white mb-4">
              {isEnglish ? "Commissioner" : <span className="tamil">ஆணையர்</span>}
            </h1>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Meet the leadership team of Tambaram City Municipal Corporation" 
                : <span className="tamil">தாம்பரம் நகர நகராட்சியின் தலைமைக் குழுவைச் சந்திக்கவும்</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto space-y-12">
            
            {/* Corporation Commissioner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="bg-blue-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Building className="mr-3" />
                  {isEnglish ? "Corporation Commissioner" : <span className="tamil">நகராட்சி ஆணையர்</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <tbody>
                      <tr className="border-b border-gray-200">
                        <td className="py-3 px-4 font-semibold text-blue-600 bg-blue-50 border-r border-gray-200">
                          {isEnglish ? "Name" : <span className="tamil">பெயர்</span>}
                        </td>
                        <td className="py-3 px-4 text-gray-800">{commissionerData.name}</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-3 px-4 font-semibold text-blue-600 bg-blue-50 border-r border-gray-200">
                          {isEnglish ? "Office Address" : <span className="tamil">அலுவலக முகவரி</span>}
                        </td>
                        <td className="py-3 px-4 text-gray-800">{commissionerData.officeAddress}</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-3 px-4 font-semibold text-blue-600 bg-blue-50 border-r border-gray-200">
                          {isEnglish ? "Phone" : <span className="tamil">தொலைபேசி</span>}
                        </td>
                        <td className="py-3 px-4 text-gray-800">
                          <a href={`tel:${commissionerData.phone.split(',')[0]}`} className="text-blue-600 hover:text-blue-800">
                            {commissionerData.phone}
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-semibold text-blue-600 bg-blue-50 border-r border-gray-200">
                          {isEnglish ? "E-Mail" : <span className="tamil">மின்னஞ்சல்</span>}
                        </td>
                        <td className="py-3 px-4 text-gray-800">
                          <a href={`mailto:${commissionerData.email}`} className="text-blue-600 hover:text-blue-800">
                            {commissionerData.email}
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* Deputy Commissioners */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="bg-green-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Users className="mr-3" />
                  {isEnglish ? "Deputy Commissioners" : <span className="tamil">துணை ஆணையர்கள்</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Name" : <span className="tamil">பெயர்</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Name" : <span className="tamil">பெயர்</span>}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3 text-gray-800">{deputyCommissioners[0].name}</td>
                        <td className="border border-gray-300 px-4 py-3 text-gray-800">{deputyCommissioners[1].name}</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3 font-semibold text-blue-600">
                          {isEnglish ? "Office Address" : <span className="tamil">அலுவலக முகவரி</span>}
                        </td>
                        <td className="border border-gray-300 px-4 py-3 font-semibold text-blue-600">
                          {isEnglish ? "Office Address" : <span className="tamil">அலுவலக முகவரி</span>}
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3 text-gray-800">{deputyCommissioners[0].officeAddress}</td>
                        <td className="border border-gray-300 px-4 py-3 text-gray-800">{deputyCommissioners[1].officeAddress}</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3 font-semibold text-blue-600">
                          {isEnglish ? "E-Mail" : <span className="tamil">மின்னஞ்சல்</span>}
                        </td>
                        <td className="border border-gray-300 px-4 py-3 font-semibold text-blue-600">
                          {isEnglish ? "E-Mail" : <span className="tamil">மின்னஞ்சல்</span>}
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3 text-gray-800">
                          <a href={`mailto:${deputyCommissioners[0].email}`} className="text-blue-600 hover:text-blue-800">
                            {deputyCommissioners[0].email}
                          </a>
                        </td>
                        <td className="border border-gray-300 px-4 py-3 text-gray-800">
                          <a href={`mailto:${deputyCommissioners[1].email}`} className="text-blue-600 hover:text-blue-800">
                            {deputyCommissioners[1].email}
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* City Engineer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="bg-purple-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Building className="mr-3" />
                  {isEnglish ? "City Engineer" : <span className="tamil">நகர பொறியாளர்</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <tbody>
                      <tr className="border-b border-gray-200">
                        <td className="py-3 px-4 font-semibold text-blue-600 bg-blue-50 border-r border-gray-200">
                          {isEnglish ? "Name" : <span className="tamil">பெயர்</span>}
                        </td>
                        <td className="py-3 px-4 text-gray-800">{cityEngineer.name}</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-3 px-4 font-semibold text-blue-600 bg-blue-50 border-r border-gray-200">
                          {isEnglish ? "Office Address" : <span className="tamil">அலுவலக முகவரி</span>}
                        </td>
                        <td className="py-3 px-4 text-gray-800">{cityEngineer.officeAddress}</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-semibold text-blue-600 bg-blue-50 border-r border-gray-200">
                          {isEnglish ? "E-Mail" : <span className="tamil">மின்னஞ்சல்</span>}
                        </td>
                        <td className="py-3 px-4 text-gray-800">
                          <a href={`mailto:${cityEngineer.email}`} className="text-blue-600 hover:text-blue-800">
                            {cityEngineer.email}
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* Assistant Commissioners */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="bg-orange-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Users className="mr-3" />
                  {isEnglish ? "Assistant Commissioners" : <span className="tamil">உதவி ஆணையர்கள்</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Name" : <span className="tamil">பெயர்</span>}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
                          {isEnglish ? "Name" : <span className="tamil">பெயர்</span>}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3 text-gray-800">{assistantCommissioners[0].name}</td>
                        <td className="border border-gray-300 px-4 py-3 text-gray-800">{assistantCommissioners[1].name}</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3 font-semibold text-blue-600">
                          {isEnglish ? "Office Address" : <span className="tamil">அலுவலக முகவரி</span>}
                        </td>
                        <td className="border border-gray-300 px-4 py-3 font-semibold text-blue-600">
                          {isEnglish ? "Office Address" : <span className="tamil">அலுவலக முகவரி</span>}
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3 text-gray-800">{assistantCommissioners[0].officeAddress}</td>
                        <td className="border border-gray-300 px-4 py-3 text-gray-800">{assistantCommissioners[1].officeAddress}</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3 font-semibold text-blue-600">
                          {isEnglish ? "E-Mail" : <span className="tamil">மின்னஞ்சல்</span>}
                        </td>
                        <td className="border border-gray-300 px-4 py-3 font-semibold text-blue-600">
                          {isEnglish ? "E-Mail" : <span className="tamil">மின்னஞ்சல்</span>}
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3 text-gray-800">
                          <a href={`mailto:${assistantCommissioners[0].email}`} className="text-blue-600 hover:text-blue-800">
                            {assistantCommissioners[0].email}
                          </a>
                        </td>
                        <td className="border border-gray-300 px-4 py-3 text-gray-800">
                          <a href={`mailto:${assistantCommissioners[1].email}`} className="text-blue-600 hover:text-blue-800">
                            {assistantCommissioners[1].email}
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* Assistant Commissioner Revenue */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="bg-indigo-600 text-white p-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <User className="mr-3" />
                  {isEnglish ? "Assistant Commissioner Revenue" : <span className="tamil">உதவி ஆணையர் வருவாய்</span>}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{assistantCommissionerRevenue.name}</h3>
                  <p className="text-gray-600">{assistantCommissionerRevenue.designation}</p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Commissioner;