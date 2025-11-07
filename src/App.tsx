import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import useAutoRedirect from './hooks/useAutoRedirect';
import AutoRedirectNotification from './components/AutoRedirectNotification';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import IdleScreensaver from './components/IdleScreensaver';
import FloatingSocialIcons from './components/FloatingSocialIcons';
import Home from './pages/Home';
import PaymentMethods from './pages/PaymentMethods';
import PaymentPage from './pages/PaymentPage';
import Calculator from './pages/Calculator';
import Search from './pages/Search';
import NotFound from './pages/NotFound';
import EGovernance from './pages/EGovernance';
import OfficersDetail from './pages/OfficersDetail';
import Contact from './pages/Contact';
import HowToReach from './pages/HowToReach';
import PlacesOfInterest from './pages/PlacesOfInterest';
import Commissioner from './pages/Commissioner';
import DeputyMayor1 from './pages/DeputyMayor1';
import GeneralSection from './pages/GeneralSection';
import RevenueSection from './pages/RevenueSection';
import TownPlanningSection from './pages/TownPlanningSection';
import EngineeringSection from './pages/EngineeringSection';
import InformationTechnologySection from './pages/InformationTechnologySection';
import PublicHealthSection from './pages/PublicHealthSection';
import AllOtherSchemes from './pages/AllOtherSchemes';
import TNSUDPReport from './pages/TNSUDPReport';
import AmrutReforms from './pages/AmrutReforms';
import HelpLine from './pages/HelpLine';
import ImportantContacts from './pages/ImportantContacts';
import Hospitals from './pages/Hospitals';
import Hotels from './pages/Hotels';
import EducationalInstitutions from './pages/EducationalInstitutions';
import ShoppingCenter from './pages/ShoppingCenter';
import PoliceStation from './pages/PoliceStation';
import TrainSchedule from './pages/TrainSchedule';

// Component to handle auto-redirect logic
const AutoRedirectHandler = () => {
  useAutoRedirect(2); // 2 minutes timeout
  return null;
};

function App() {
  const [isEnglish, setIsEnglish] = useState<boolean>(true);

  const toggleLanguage = () => {
    setIsEnglish(!isEnglish);
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <AutoRedirectHandler />
        <TopBar isEnglish={isEnglish} />
        <Navbar toggleLanguage={toggleLanguage} isEnglish={isEnglish} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home isEnglish={isEnglish} />} />
            <Route path="/payment-methods" element={<PaymentMethods isEnglish={isEnglish} />} />
            <Route path="/payment" element={<PaymentPage isEnglish={isEnglish} />} />
            <Route path="/calculator" element={<Calculator isEnglish={isEnglish} />} />
            <Route path="/search" element={<Search isEnglish={isEnglish} />} />
            <Route path="/e-governance" element={<EGovernance isEnglish={isEnglish} />} />
            <Route path="/officers-detail" element={<OfficersDetail isEnglish={isEnglish} />} />
            <Route path="/contact" element={<Contact isEnglish={isEnglish} />} />
            <Route path="/how-to-reach" element={<HowToReach isEnglish={isEnglish} />} />
            <Route path="/places-of-interest" element={<PlacesOfInterest isEnglish={isEnglish} />} />
            <Route path="/commissioner" element={<Commissioner isEnglish={isEnglish} />} />
            <Route path="/deputy-mayor-1" element={<DeputyMayor1 isEnglish={isEnglish} />} />
            <Route path="/general-section" element={<GeneralSection isEnglish={isEnglish} />} />
            <Route path="/revenue-section" element={<RevenueSection isEnglish={isEnglish} />} />
            <Route path="/town-planning-section" element={<TownPlanningSection isEnglish={isEnglish} />} />
            <Route path="/engineering-section" element={<EngineeringSection isEnglish={isEnglish} />} />
            <Route path="/public-health-section" element={<PublicHealthSection isEnglish={isEnglish} />} />
            <Route path="information-technology-section" element={<InformationTechnologySection isEnglish={isEnglish} />} />
            <Route path="/all-other-schemes" element={<AllOtherSchemes isEnglish={isEnglish} />} />
            <Route path="/tnsudp-report" element={<TNSUDPReport isEnglish={isEnglish} />} />
            <Route path="/amrut-reforms" element={<AmrutReforms isEnglish={isEnglish} />} />
            <Route path="/help-line" element={<HelpLine isEnglish={isEnglish} />} />
            <Route path="/important-contacts" element={<ImportantContacts isEnglish={isEnglish} />} />
            <Route path="/hospitals" element={<Hospitals isEnglish={isEnglish} />} />
            <Route path="/hotels" element={<Hotels isEnglish={isEnglish} />} />
            <Route path="/educational-institutions" element={<EducationalInstitutions isEnglish={isEnglish} />} />
            <Route path="/shopping-center" element={<ShoppingCenter isEnglish={isEnglish} />} />
            <Route path="/police-station" element={<PoliceStation isEnglish={isEnglish} />} />
            <Route path="/train-schedule" element={<TrainSchedule isEnglish={isEnglish} />} />
            <Route path="*" element={<NotFound isEnglish={isEnglish} />} />
          </Routes>
        </main>
        <Footer isEnglish={isEnglish} />
        
        {/* Auto Redirect Notification */}
        <AutoRedirectNotification isEnglish={isEnglish} />
        
        {/* Idle Screensaver */}
        <IdleScreensaver isEnglish={isEnglish} />
        
        {/* Floating Social Media Icons */}
        <FloatingSocialIcons />
      </div>
    </Router>
  );
}

export default App;