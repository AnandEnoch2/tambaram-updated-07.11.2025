import React from 'react';
import Hero from '../components/Hero';
import NULMLinks from '../components/NULMLinks';
import CommissionerProfile from '../components/CommissionerProfile';
import CorporationInfo from '../components/CorporationInfo';
import PublicGrievances from '../components/PublicGrievances';
import ThozhiSection from '../components/ThozhiSection';
import TambaramWardMap from '../components/TambaramWardMap';
import UrgentNotices from '../components/UrgentNotices';
import NewServices from '../components/NewServices';
import SpecialOffers from '../components/SpecialOffers';
import OfficialNotices from '../components/OfficialNotices';
import HelplineServices from '../components/HelplineServices';
import ExternalLinks from '../components/ExternalLinks';
import QuickServices from '../components/QuickServices';
import PaymentSteps from '../components/PaymentSteps';
import PaymentMethodsSection from '../components/PaymentMethodsSection';
import Statistics from '../components/Statistics';
import TambaramSlideshow from '../components/TambaramSlideshow';
import DepartmentCards from '../components/DepartmentCards';
import CitizenPortal from '../components/CitizenPortal';
import NewsUpdates from '../components/NewsUpdates';
import ImportantLinks from '../components/ImportantLinks';
import DigitalIndia from '../components/DigitalIndia';
import FAQSection from '../components/FAQSection';
import MunicipalCards from '../components/MunicipalCards';
import WaterSupplyTimeTable from '../components/WaterSupplyTimeTable';


const Home = ({ isEnglish }: { isEnglish: boolean }) => {
  return (
    <div>
      <Hero isEnglish={isEnglish} />
      
      {/* NULM Links and Commissioner Profile */}
      <NULMLinks isEnglish={isEnglish} />
      <CommissionerProfile isEnglish={isEnglish} />
      <CorporationInfo isEnglish={isEnglish} />
      <PublicGrievances isEnglish={isEnglish} />
       <TambaramWardMap isEnglish={isEnglish} />
      
     
      
      {/* Water Supply Distribution Time Table */}
      <WaterSupplyTimeTable isEnglish={isEnglish} />
      
      {/* Thozhi Section - Moved here for better flow */}
      <ThozhiSection isEnglish={isEnglish} />
      
      <Statistics isEnglish={isEnglish} />
     
      <TambaramSlideshow isEnglish={isEnglish} />
      <DepartmentCards isEnglish={isEnglish} />
     <MunicipalCards isEnglish={isEnglish} />
      <CitizenPortal isEnglish={isEnglish} />
      <NewsUpdates isEnglish={isEnglish} />
      <ImportantLinks isEnglish={isEnglish} />
      <DigitalIndia isEnglish={isEnglish} />
      <FAQSection isEnglish={isEnglish} />

       {/* Separate Link Sections */}
      <UrgentNotices isEnglish={isEnglish} />
      <NewServices isEnglish={isEnglish} />
      <SpecialOffers isEnglish={isEnglish} />
      <OfficialNotices isEnglish={isEnglish} />
      <HelplineServices isEnglish={isEnglish} />
      <ExternalLinks isEnglish={isEnglish} />
      
      {/* Existing Components */}
      <QuickServices isEnglish={isEnglish} />
      <PaymentSteps isEnglish={isEnglish} />
      <PaymentMethodsSection isEnglish={isEnglish} />
      
      {/* Call to Action Section */}
      <section className="py-16 bg-primary-800 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-6">
            {isEnglish 
              ? "Ready to Experience Digital Municipal Services?" 
              : <span className="tamil">டிஜிட்டல் நகராட்சி சேவைகளை அனுபவிக்க தயாரா?</span>}
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            {isEnglish 
              ? "Join millions of citizens who have already embraced digital municipal services. Fast, secure, and available 24/7." 
              : <span className="tamil">டிஜிட்டல் நகராட்சி சேவைகளை ஏற்கனவே ஏற்றுக்கொண்ட மில்லியன் கணக்கான குடிமக்களுடன் சேருங்கள். வேகமான, பாதுகாப்பான மற்றும் 24/7 கிடைக்கும்.</span>}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="btn btn-secondary">
              {isEnglish ? "Pay Property Tax" : <span className="tamil">சொத்து வரி செலுத்துங்கள்</span>}
            </button>
            <button className="btn btn-outline bg-transparent border-white text-white hover:bg-white/10">
              {isEnglish ? "Explore All Services" : <span className="tamil">அனைத்து சேவைகளையும் ஆராயுங்கள்</span>}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;