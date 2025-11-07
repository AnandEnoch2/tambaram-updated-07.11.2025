import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Search, Filter, BarChart3, TrendingUp, CheckCircle, Clock, XCircle, Pause } from 'lucide-react';

const AllOtherSchemes = ({ isEnglish }: { isEnglish: boolean }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('slNo');

  const schemes = [
    {
      slNo: 1,
      scheme: "15TH CFC-MPC-AAQ",
      noOfProjects: 2,
      projectCost: 2.05,
      completed: 0,
      onGoing: 1,
      notStarted: 1,
      cancelled: 0,
      amountReceived: 0.00,
      expenditureMade: 0.00,
      expenditureVsReceived: 0.00,
      expenditureVsAS: 0.00,
      roadLength: 772.00
    },
    {
      slNo: 2,
      scheme: "15TH CFC-MPC-SWM",
      noOfProjects: 21,
      projectCost: 13.79,
      completed: 0,
      onGoing: 0,
      notStarted: 21,
      cancelled: 0,
      amountReceived: 0.00,
      expenditureMade: 0.00,
      expenditureVsReceived: 0.00,
      expenditureVsAS: 0.00,
      roadLength: 0
    },
    {
      slNo: 3,
      scheme: "Integrated UGSS",
      noOfProjects: 3,
      projectCost: 211.15,
      completed: 0,
      onGoing: 3,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 121.50,
      expenditureMade: 158.01,
      expenditureVsReceived: 130.05,
      expenditureVsAS: 74.83,
      roadLength: 0
    },
    {
      slNo: 4,
      scheme: "New Office Building",
      noOfProjects: 1,
      projectCost: 43.40,
      completed: 0,
      onGoing: 0,
      notStarted: 1,
      cancelled: 0,
      amountReceived: 0.00,
      expenditureMade: 0.00,
      expenditureVsReceived: 0.00,
      expenditureVsAS: 0.00,
      roadLength: 0
    },
    {
      slNo: 5,
      scheme: "SFC -SCHOOL IMPROVEMENT GRANT-O&M WORKS",
      noOfProjects: 1,
      projectCost: 0.08,
      completed: 0,
      onGoing: 0,
      notStarted: 1,
      cancelled: 0,
      amountReceived: 0.00,
      expenditureMade: 0.00,
      expenditureVsReceived: 0.00,
      expenditureVsAS: 0.00,
      roadLength: 0
    },
    {
      slNo: 6,
      scheme: "WS Internal Plumbing",
      noOfProjects: 1,
      projectCost: 2.90,
      completed: 0,
      onGoing: 0,
      notStarted: 1,
      cancelled: 0,
      amountReceived: 1.37,
      expenditureMade: 0.98,
      expenditureVsReceived: 71.53,
      expenditureVsAS: 33.79,
      roadLength: 0
    },
    {
      slNo: 7,
      scheme: "Elementary Education Fund",
      noOfProjects: 1,
      projectCost: 0.60,
      completed: 1,
      onGoing: 0,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 0.60,
      expenditureMade: 0.60,
      expenditureVsReceived: 100.00,
      expenditureVsAS: 100.00,
      roadLength: 0
    },
    {
      slNo: 8,
      scheme: "SFC -SCHOOL IMPROVEMENT GRANT – INFRASTRUCTURE WORKS",
      noOfProjects: 8,
      projectCost: 5.71,
      completed: 1,
      onGoing: 3,
      notStarted: 4,
      cancelled: 0,
      amountReceived: 1.54,
      expenditureMade: 0.57,
      expenditureVsReceived: 37.01,
      expenditureVsAS: 9.98,
      roadLength: 0
    },
    {
      slNo: 9,
      scheme: "UGD-Internal Plumbing",
      noOfProjects: 6,
      projectCost: 34.53,
      completed: 1,
      onGoing: 5,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 12.50,
      expenditureMade: 8.53,
      expenditureVsReceived: 68.24,
      expenditureVsAS: 24.70,
      roadLength: 0
    },
    {
      slNo: 10,
      scheme: "WATER SUPPLY IMPROVEMENT SCHEME",
      noOfProjects: 1,
      projectCost: 18.78,
      completed: 1,
      onGoing: 0,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 17.68,
      expenditureMade: 17.68,
      expenditureVsReceived: 100.00,
      expenditureVsAS: 94.14,
      roadLength: 0
    },
    {
      slNo: 11,
      scheme: "General Fund",
      noOfProjects: 2,
      projectCost: 0.10,
      completed: 2,
      onGoing: 0,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 0.10,
      expenditureMade: 0.00,
      expenditureVsReceived: 0.00,
      expenditureVsAS: 0.00,
      roadLength: 250.00
    },
    {
      slNo: 12,
      scheme: "National Urban Health Mission",
      noOfProjects: 2,
      projectCost: 1.45,
      completed: 2,
      onGoing: 0,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 1.45,
      expenditureMade: 1.26,
      expenditureVsReceived: 86.90,
      expenditureVsAS: 86.90,
      roadLength: 0
    },
    {
      slNo: 13,
      scheme: "State Finance Commission-URDF",
      noOfProjects: 2,
      projectCost: 1.02,
      completed: 2,
      onGoing: 0,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 0.00,
      expenditureMade: 0.00,
      expenditureVsReceived: 0.00,
      expenditureVsAS: 0.00,
      roadLength: 1510.00
    },
    {
      slNo: 14,
      scheme: "15th CFC UnTied Grant",
      noOfProjects: 7,
      projectCost: 7.31,
      completed: 3,
      onGoing: 4,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 7.90,
      expenditureMade: 1.88,
      expenditureVsReceived: 23.80,
      expenditureVsAS: 25.72,
      roadLength: 3703.00
    },
    {
      slNo: 15,
      scheme: "IUDM",
      noOfProjects: 3,
      projectCost: 9.85,
      completed: 3,
      onGoing: 0,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 7.97,
      expenditureMade: 6.04,
      expenditureVsReceived: 75.78,
      expenditureVsAS: 61.32,
      roadLength: 0
    },
    {
      slNo: 16,
      scheme: "SBM",
      noOfProjects: 6,
      projectCost: 37.06,
      completed: 3,
      onGoing: 2,
      notStarted: 1,
      cancelled: 0,
      amountReceived: 32.79,
      expenditureMade: 21.77,
      expenditureVsReceived: 66.39,
      expenditureVsAS: 58.74,
      roadLength: 0
    },
    {
      slNo: 17,
      scheme: "Chennai River Restoration Trust",
      noOfProjects: 8,
      projectCost: 29.54,
      completed: 5,
      onGoing: 0,
      notStarted: 0,
      cancelled: 3,
      amountReceived: 6.51,
      expenditureMade: 7.40,
      expenditureVsReceived: 113.67,
      expenditureVsAS: 25.05,
      roadLength: 0
    },
    {
      slNo: 18,
      scheme: "CMBFS-COMMON KITCHEN",
      noOfProjects: 5,
      projectCost: 1.38,
      completed: 5,
      onGoing: 0,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 0.91,
      expenditureMade: 1.11,
      expenditureVsReceived: 121.98,
      expenditureVsAS: 80.43,
      roadLength: 0
    },
    {
      slNo: 19,
      scheme: "State Urban Infrastructure Development Fund",
      noOfProjects: 6,
      projectCost: 54.81,
      completed: 5,
      onGoing: 1,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 34.62,
      expenditureMade: 36.76,
      expenditureVsReceived: 106.18,
      expenditureVsAS: 67.07,
      roadLength: 0
    },
    {
      slNo: 20,
      scheme: "AMRUT 2.O",
      noOfProjects: 17,
      projectCost: 29.11,
      completed: 7,
      onGoing: 9,
      notStarted: 1,
      cancelled: 0,
      amountReceived: 2.23,
      expenditureMade: 0.87,
      expenditureVsReceived: 39.01,
      expenditureVsAS: 2.99,
      roadLength: 0
    },
    {
      slNo: 21,
      scheme: "CGF",
      noOfProjects: 11,
      projectCost: 27.51,
      completed: 10,
      onGoing: 1,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 25.90,
      expenditureMade: 18.68,
      expenditureVsReceived: 72.12,
      expenditureVsAS: 67.90,
      roadLength: 0
    },
    {
      slNo: 22,
      scheme: "TNSUDP",
      noOfProjects: 10,
      projectCost: 20.00,
      completed: 10,
      onGoing: 0,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 9.90,
      expenditureMade: 10.79,
      expenditureVsReceived: 108.99,
      expenditureVsAS: 53.95,
      roadLength: 16724.00
    },
    {
      slNo: 23,
      scheme: "Kalaignar Nagarpura Mempatu Thittam",
      noOfProjects: 16,
      projectCost: 14.15,
      completed: 12,
      onGoing: 1,
      notStarted: 3,
      cancelled: 0,
      amountReceived: 8.29,
      expenditureMade: 7.29,
      expenditureVsReceived: 87.94,
      expenditureVsAS: 51.52,
      roadLength: 4426.00
    },
    {
      slNo: 24,
      scheme: "SRP",
      noOfProjects: 13,
      projectCost: 18.94,
      completed: 12,
      onGoing: 0,
      notStarted: 0,
      cancelled: 1,
      amountReceived: 12.66,
      expenditureMade: 10.36,
      expenditureVsReceived: 81.83,
      expenditureVsAS: 54.70,
      roadLength: 9149.00
    },
    {
      slNo: 25,
      scheme: "Namakku Naame Thittam",
      noOfProjects: 23,
      projectCost: 5.07,
      completed: 19,
      onGoing: 2,
      notStarted: 1,
      cancelled: 1,
      amountReceived: 3.67,
      expenditureMade: 3.21,
      expenditureVsReceived: 87.47,
      expenditureVsAS: 63.31,
      roadLength: 900.00
    },
    {
      slNo: 26,
      scheme: "15thCFC-Health",
      noOfProjects: 26,
      projectCost: 8.92,
      completed: 22,
      onGoing: 4,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 6.61,
      expenditureMade: 3.50,
      expenditureVsReceived: 52.95,
      expenditureVsAS: 39.24,
      roadLength: 0
    },
    {
      slNo: 27,
      scheme: "State Disaster Mitigation Fund",
      noOfProjects: 25,
      projectCost: 68.35,
      completed: 25,
      onGoing: 0,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 62.85,
      expenditureMade: 53.99,
      expenditureVsReceived: 85.90,
      expenditureVsAS: 78.99,
      roadLength: 0
    },
    {
      slNo: 28,
      scheme: "SBM 2.0",
      noOfProjects: 83,
      projectCost: 96.88,
      completed: 35,
      onGoing: 34,
      notStarted: 14,
      cancelled: 0,
      amountReceived: 52.61,
      expenditureMade: 7.01,
      expenditureVsReceived: 13.32,
      expenditureVsAS: 7.24,
      roadLength: 0
    },
    {
      slNo: 29,
      scheme: "MP Fund",
      noOfProjects: 48,
      projectCost: 3.30,
      completed: 46,
      onGoing: 2,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 2.18,
      expenditureMade: 1.61,
      expenditureVsReceived: 73.85,
      expenditureVsAS: 48.79,
      roadLength: 0
    },
    {
      slNo: 30,
      scheme: "Nagarpura Salai Mempattu Thittam",
      noOfProjects: 47,
      projectCost: 41.82,
      completed: 46,
      onGoing: 1,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 38.01,
      expenditureMade: 35.95,
      expenditureVsReceived: 94.58,
      expenditureVsAS: 85.96,
      roadLength: 113507.00
    },
    {
      slNo: 31,
      scheme: "15th CFC",
      noOfProjects: 54,
      projectCost: 39.40,
      completed: 49,
      onGoing: 4,
      notStarted: 0,
      cancelled: 1,
      amountReceived: 37.03,
      expenditureMade: 34.05,
      expenditureVsReceived: 91.95,
      expenditureVsAS: 86.42,
      roadLength: 4633.00
    },
    {
      slNo: 32,
      scheme: "TURIP",
      noOfProjects: 50,
      projectCost: 63.21,
      completed: 50,
      onGoing: 0,
      notStarted: 0,
      cancelled: 0,
      amountReceived: 55.26,
      expenditureMade: 47.89,
      expenditureVsReceived: 86.66,
      expenditureVsAS: 75.76,
      roadLength: 167337.00
    },
    {
      slNo: 33,
      scheme: "MLA Fund",
      noOfProjects: 120,
      projectCost: 13.09,
      completed: 90,
      onGoing: 25,
      notStarted: 1,
      cancelled: 4,
      amountReceived: 6.30,
      expenditureMade: 4.31,
      expenditureVsReceived: 68.41,
      expenditureVsAS: 32.93,
      roadLength: 0
    },
    {
      slNo: 34,
      scheme: "State Disaster Response Fund",
      noOfProjects: 132,
      projectCost: 10.81,
      completed: 129,
      onGoing: 0,
      notStarted: 0,
      cancelled: 3,
      amountReceived: 10.57,
      expenditureMade: 9.55,
      expenditureVsReceived: 90.35,
      expenditureVsAS: 88.34,
      roadLength: 41501.00
    }
  ];

  // Calculate totals
  const totals = {
    schemes: schemes.length,
    projects: schemes.reduce((sum, scheme) => sum + scheme.noOfProjects, 0),
    projectCost: schemes.reduce((sum, scheme) => sum + scheme.projectCost, 0),
    completed: schemes.reduce((sum, scheme) => sum + scheme.completed, 0),
    onGoing: schemes.reduce((sum, scheme) => sum + scheme.onGoing, 0),
    notStarted: schemes.reduce((sum, scheme) => sum + scheme.notStarted, 0),
    cancelled: schemes.reduce((sum, scheme) => sum + scheme.cancelled, 0),
    amountReceived: schemes.reduce((sum, scheme) => sum + scheme.amountReceived, 0),
    expenditureMade: schemes.reduce((sum, scheme) => sum + scheme.expenditureMade, 0),
    roadLength: schemes.reduce((sum, scheme) => sum + scheme.roadLength, 0)
  };

  // Filter and sort schemes
  const filteredSchemes = schemes
    .filter(scheme => {
      const matchesSearch = scheme.scheme.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || 
        (statusFilter === 'completed' && scheme.completed > 0) ||
        (statusFilter === 'ongoing' && scheme.onGoing > 0) ||
        (statusFilter === 'notstarted' && scheme.notStarted > 0) ||
        (statusFilter === 'cancelled' && scheme.cancelled > 0);
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'projectCost':
          return b.projectCost - a.projectCost;
        case 'noOfProjects':
          return b.noOfProjects - a.noOfProjects;
        case 'expenditure':
          return b.expenditureMade - a.expenditureMade;
        default:
          return a.slNo - b.slNo;
      }
    });

  const getStatusIcon = (scheme: any) => {
    if (scheme.completed === scheme.noOfProjects) return <CheckCircle className="text-green-600" size={16} />;
    if (scheme.onGoing > 0) return <Clock className="text-blue-600" size={16} />;
    if (scheme.cancelled > 0) return <XCircle className="text-red-600" size={16} />;
    if (scheme.notStarted > 0) return <Pause className="text-gray-600" size={16} />;
    return null;
  };

  const getStatusText = (scheme: any) => {
    if (scheme.completed === scheme.noOfProjects) return isEnglish ? "Completed" : "முடிந்தது";
    if (scheme.onGoing > 0) return isEnglish ? "Ongoing" : "நடந்து கொண்டிருக்கிறது";
    if (scheme.cancelled > 0) return isEnglish ? "Cancelled" : "ரத்து செய்யப்பட்டது";
    if (scheme.notStarted > 0) return isEnglish ? "Not Started" : "தொடங்கப்படவில்லை";
    return isEnglish ? "Mixed Status" : "கலப்பு நிலை";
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
              {isEnglish ? "All Other Schemes" : <span className="tamil">மற்ற எல்லா திட்டங்கள்</span>}
            </h1>
            <h2 className="text-2xl font-semibold text-white/90 mb-4">
              {isEnglish ? "Tambaram City Municipal Corporation" : <span className="tamil">தாம்பரம் நகர நகராட்சி</span>}
            </h2>
            <p className="text-white/80 max-w-3xl mx-auto">
              {isEnglish 
                ? "Comprehensive overview of all municipal development schemes, their progress, and financial status." 
                : <span className="tamil">அனைத்து நகராட்சி வளர்ச்சி திட்டங்கள், அவற்றின் முன்னேற்றம் மற்றும் நிதி நிலை பற்றிய விரிவான கண்ணோட்டம்.</span>}
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          {/* Summary Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8"
          >
            <div className="bg-white rounded-lg shadow-md p-4 text-center">
              <BarChart3 className="text-blue-600 mx-auto mb-2" size={24} />
              <p className="text-2xl font-bold text-blue-600">{totals.schemes}</p>
              <p className="text-sm text-gray-600">
                {isEnglish ? "Total Schemes" : <span className="tamil">மொத்த திட்டங்கள்</span>}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4 text-center">
              <TrendingUp className="text-green-600 mx-auto mb-2" size={24} />
              <p className="text-2xl font-bold text-green-600">{totals.projects}</p>
              <p className="text-sm text-gray-600">
                {isEnglish ? "Total Projects" : <span className="tamil">மொத்த திட்டங்கள்</span>}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4 text-center">
              <CheckCircle className="text-purple-600 mx-auto mb-2" size={24} />
              <p className="text-2xl font-bold text-purple-600">{totals.completed}</p>
              <p className="text-sm text-gray-600">
                {isEnglish ? "Completed" : <span className="tamil">முடிந்தது</span>}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4 text-center">
              <Clock className="text-orange-600 mx-auto mb-2" size={24} />
              <p className="text-2xl font-bold text-orange-600">{totals.onGoing}</p>
              <p className="text-sm text-gray-600">
                {isEnglish ? "Ongoing" : <span className="tamil">நடந்து கொண்டிருக்கிறது</span>}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4 text-center">
              <span className="text-indigo-600 mx-auto mb-2 text-2xl font-bold">₹</span>
              <p className="text-2xl font-bold text-indigo-600">{totals.projectCost.toFixed(2)}</p>
              <p className="text-sm text-gray-600">
                {isEnglish ? "Cost (Cr)" : <span className="tamil">செலவு (கோடி)</span>}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4 text-center">
              <span className="text-cyan-600 mx-auto mb-2 text-2xl font-bold">₹</span>
              <p className="text-2xl font-bold text-cyan-600">{totals.expenditureMade.toFixed(2)}</p>
              <p className="text-sm text-gray-600">
                {isEnglish ? "Spent (Cr)" : <span className="tamil">செலவழிக்கப்பட்டது (கோடி)</span>}
              </p>
            </div>
          </motion.div>

          {/* Search and Filter Controls */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isEnglish ? "Search Schemes" : <span className="tamil">திட்டங்களைத் தேடுங்கள்</span>}
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={isEnglish ? "Search by scheme name..." : "திட்டத்தின் பெயரால் தேடுங்கள்..."}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isEnglish ? "Filter by Status" : <span className="tamil">நிலை மூலம் வடிகட்டுங்கள்</span>}
                </label>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
                  >
                    <option value="all">{isEnglish ? "All Status" : "அனைத்து நிலை"}</option>
                    <option value="completed">{isEnglish ? "Completed" : "முடிந்தது"}</option>
                    <option value="ongoing">{isEnglish ? "Ongoing" : "நடந்து கொண்டிருக்கிறது"}</option>
                    <option value="notstarted">{isEnglish ? "Not Started" : "தொடங்கப்படவில்லை"}</option>
                    <option value="cancelled">{isEnglish ? "Cancelled" : "ரத்து செய்யப்பட்டது"}</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isEnglish ? "Sort By" : <span className="tamil">வரிசைப்படுத்து</span>}
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="slNo">{isEnglish ? "Serial Number" : "வரிசை எண்"}</option>
                  <option value="projectCost">{isEnglish ? "Project Cost" : "திட்ட செலவு"}</option>
                  <option value="noOfProjects">{isEnglish ? "Number of Projects" : "திட்டங்களின் எண்ணிக்கை"}</option>
                  <option value="expenditure">{isEnglish ? "Expenditure" : "செலவு"}</option>
                </select>
              </div>
            </div>
            
            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                {isEnglish 
                  ? `Showing ${filteredSchemes.length} of ${schemes.length} schemes` 
                  : <span className="tamil">{schemes.length} திட்டங்களில் {filteredSchemes.length} காட்டப்படுகிறது</span>}
              </p>
              <button className="btn btn-outline flex items-center text-sm">
                <Download size={16} className="mr-2" />
                {isEnglish ? "Export Data" : <span className="tamil">தரவு ஏற்றுமதி</span>}
              </button>
            </div>
          </div>

          {/* Schemes Table */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead className="bg-primary-600 text-white">
                  <tr>
                    <th className="border border-gray-300 px-3 py-3 text-left text-xs font-medium">
                      {isEnglish ? "Sl.No" : <span className="tamil">வ.எண்</span>}
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-left text-xs font-medium">
                      {isEnglish ? "Scheme" : <span className="tamil">திட்டம்</span>}
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-center text-xs font-medium">
                      {isEnglish ? "No of Projects" : <span className="tamil">திட்டங்களின் எண்ணிக்கை</span>}
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-center text-xs font-medium">
                      {isEnglish ? "Project Cost (in Cr)" : <span className="tamil">திட்ட செலவு (கோடியில்)</span>}
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-center text-xs font-medium">
                      {isEnglish ? "Completed" : <span className="tamil">முடிந்தது</span>}
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-center text-xs font-medium">
                      {isEnglish ? "On Going" : <span className="tamil">நடந்து கொண்டிருக்கிறது</span>}
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-center text-xs font-medium">
                      {isEnglish ? "Not Started" : <span className="tamil">தொடங்கப்படவில்லை</span>}
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-center text-xs font-medium">
                      {isEnglish ? "Cancelled" : <span className="tamil">ரத்து செய்யப்பட்டது</span>}
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-center text-xs font-medium">
                      {isEnglish ? "Amount Received (in Cr)" : <span className="tamil">பெறப்பட்ட தொகை (கோடியில்)</span>}
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-center text-xs font-medium">
                      {isEnglish ? "Expenditure Made (in Cr)" : <span className="tamil">செலவழிக்கப்பட்ட தொகை (கோடியில்)</span>}
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-center text-xs font-medium">
                      {isEnglish ? "% of Expenditure w.r.t. Amount Received" : <span className="tamil">பெறப்பட்ட தொகைக்கு எதிரான செலவு %</span>}
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-center text-xs font-medium">
                      {isEnglish ? "% of Expenditure w.r.t. AS Amount" : <span className="tamil">AS தொகைக்கு எதிரான செலவு %</span>}
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-center text-xs font-medium">
                      {isEnglish ? "Road Length in Kms" : <span className="tamil">சாலை நீளம் கி.மீ</span>}
                    </th>
                    <th className="border border-gray-300 px-3 py-3 text-center text-xs font-medium">
                      {isEnglish ? "Status" : <span className="tamil">நிலை</span>}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSchemes.map((scheme, index) => (
                    <motion.tr
                      key={scheme.slNo}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.02 }}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="border border-gray-300 px-3 py-3 text-sm text-center font-medium">
                        {scheme.slNo}
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-sm font-medium text-primary-800">
                        {scheme.scheme}
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-sm text-center">
                        {scheme.noOfProjects}
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-sm text-center font-medium">
                        ₹{scheme.projectCost.toFixed(2)}
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-sm text-center">
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                          {scheme.completed}
                        </span>
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-sm text-center">
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                          {scheme.onGoing}
                        </span>
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-sm text-center">
                        <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">
                          {scheme.notStarted}
                        </span>
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-sm text-center">
                        <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs">
                          {scheme.cancelled}
                        </span>
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-sm text-center">
                        ₹{scheme.amountReceived.toFixed(2)}
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-sm text-center">
                        ₹{scheme.expenditureMade.toFixed(2)}
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-sm text-center">
                        {scheme.expenditureVsReceived.toFixed(2)}%
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-sm text-center">
                        {scheme.expenditureVsAS.toFixed(2)}%
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-sm text-center">
                        {scheme.roadLength > 0 ? scheme.roadLength.toLocaleString() : '-'}
                      </td>
                      <td className="border border-gray-300 px-3 py-3 text-sm text-center">
                        <div className="flex items-center justify-center">
                          {getStatusIcon(scheme)}
                          <span className="ml-1 text-xs">{getStatusText(scheme)}</span>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                  
                  {/* Total Row */}
                  <tr className="bg-primary-100 font-bold">
                    <td className="border border-gray-300 px-3 py-3 text-sm text-center">
                      {isEnglish ? "Total" : <span className="tamil">மொத்தம்</span>}
                    </td>
                    <td className="border border-gray-300 px-3 py-3 text-sm font-bold">
                      {totals.schemes} {isEnglish ? "Schemes" : <span className="tamil">திட்டங்கள்</span>}
                    </td>
                    <td className="border border-gray-300 px-3 py-3 text-sm text-center font-bold">
                      {totals.projects}
                    </td>
                    <td className="border border-gray-300 px-3 py-3 text-sm text-center font-bold">
                      ₹{totals.projectCost.toFixed(2)}
                    </td>
                    <td className="border border-gray-300 px-3 py-3 text-sm text-center font-bold">
                      {totals.completed}
                    </td>
                    <td className="border border-gray-300 px-3 py-3 text-sm text-center font-bold">
                      {totals.onGoing}
                    </td>
                    <td className="border border-gray-300 px-3 py-3 text-sm text-center font-bold">
                      {totals.notStarted}
                    </td>
                    <td className="border border-gray-300 px-3 py-3 text-sm text-center font-bold">
                      {totals.cancelled}
                    </td>
                    <td className="border border-gray-300 px-3 py-3 text-sm text-center font-bold">
                      ₹{totals.amountReceived.toFixed(2)}
                    </td>
                    <td className="border border-gray-300 px-3 py-3 text-sm text-center font-bold">
                      ₹{totals.expenditureMade.toFixed(2)}
                    </td>
                    <td className="border border-gray-300 px-3 py-3 text-sm text-center font-bold">
                      {((totals.expenditureMade / totals.amountReceived) * 100).toFixed(2)}%
                    </td>
                    <td className="border border-gray-300 px-3 py-3 text-sm text-center font-bold">
                      {((totals.expenditureMade / totals.projectCost) * 100).toFixed(2)}%
                    </td>
                    <td className="border border-gray-300 px-3 py-3 text-sm text-center font-bold">
                      {totals.roadLength.toLocaleString()}
                    </td>
                    <td className="border border-gray-300 px-3 py-3 text-sm text-center">
                      -
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-primary-800 mb-4">
                {isEnglish ? "Project Progress" : <span className="tamil">திட்ட முன்னேற்றம்</span>}
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    {isEnglish ? "Completion Rate:" : <span className="tamil">முடிவு விகிதம்:</span>}
                  </span>
                  <span className="font-bold text-green-600">
                    {((totals.completed / totals.projects) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    {isEnglish ? "Ongoing Projects:" : <span className="tamil">நடந்து கொண்டிருக்கும் திட்டங்கள்:</span>}
                  </span>
                  <span className="font-bold text-blue-600">
                    {((totals.onGoing / totals.projects) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-primary-800 mb-4">
                {isEnglish ? "Financial Overview" : <span className="tamil">நிதி கண்ணோட்டம்</span>}
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    {isEnglish ? "Fund Utilization:" : <span className="tamil">நிதி பயன்பாடு:</span>}
                  </span>
                  <span className="font-bold text-purple-600">
                    {((totals.expenditureMade / totals.amountReceived) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    {isEnglish ? "Budget Efficiency:" : <span className="tamil">பட்ஜெட் திறன்:</span>}
                  </span>
                  <span className="font-bold text-indigo-600">
                    {((totals.expenditureMade / totals.projectCost) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-primary-800 mb-4">
                {isEnglish ? "Infrastructure Impact" : <span className="tamil">உள்கட்டமைப்பு தாக்கம்</span>}
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    {isEnglish ? "Total Road Length:" : <span className="tamil">மொத்த சாலை நீளம்:</span>}
                  </span>
                  <span className="font-bold text-cyan-600">
                    {(totals.roadLength / 1000).toFixed(1)} km
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    {isEnglish ? "Average Cost per km:" : <span className="tamil">கி.மீ.க்கு சராசரி செலவு:</span>}
                  </span>
                  <span className="font-bold text-orange-600">
                    ₹{((totals.projectCost * 10000000) / totals.roadLength).toFixed(0)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Additional Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="mt-8 bg-white rounded-lg shadow-md p-6"
          >
            <h3 className="text-xl font-bold text-primary-800 mb-4">
              {isEnglish ? "Important Notes" : <span className="tamil">முக்கியமான குறிப்புகள்</span>}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">
                  {isEnglish ? "Data Explanation:" : <span className="tamil">தரவு விளக்கம்:</span>}
                </h4>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "All amounts are in Indian Rupees (Crores)" 
                        : <span className="tamil">அனைத்து தொகைகளும் இந்திய ரூபாயில் (கோடிகளில்)</span>}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "Road length is measured in kilometers where applicable" 
                        : <span className="tamil">சாலை நீளம் பொருந்தும் இடங்களில் கிலோமீட்டரில் அளவிடப்படுகிறது</span>}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2 mt-1">•</span>
                    <span>
                      {isEnglish 
                        ? "Expenditure percentages are calculated against received amounts and sanctioned amounts" 
                        : <span className="tamil">செலவு சதவீதங்கள் பெறப்பட்ட தொகைகள் மற்றும் அனுமதிக்கப்பட்ட தொகைகளுக்கு எதிராக கணக்கிடப்படுகின்றன</span>}
                    </span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">
                  {isEnglish ? "Contact Information:" : <span className="tamil">தொடர்பு தகவல்:</span>}
                </h4>
                <div className="space-y-2 text-gray-700 text-sm">
                  <p>
                    <span className="font-medium">
                      {isEnglish ? "For scheme inquiries:" : <span className="tamil">திட்ட விசாரணைகளுக்கு:</span>}
                    </span>
                  </p>
                  <p>
                    {isEnglish ? "Phone: 044-22266206" : "தொலைபேசி: 044-22266206"}
                  </p>
                  <p>
                    {isEnglish ? "Email: schemes@tambaram.gov.in" : "மின்னஞ்சல்: schemes@tambaram.gov.in"}
                  </p>
                  <p>
                    {isEnglish ? "Helpline: 18004254355 / 18004251600" : "உதவி எண்: 18004254355 / 18004251600"}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AllOtherSchemes;