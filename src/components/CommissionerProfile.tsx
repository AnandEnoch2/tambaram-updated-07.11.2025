import React from 'react';
import { motion } from 'framer-motion';
import { User, Phone, Mail, MapPin, Award, Calendar } from 'lucide-react';

const CommissionerProfile = ({ isEnglish }: { isEnglish: boolean }) => {
  const commissionerData = {
    name: isEnglish ? "Thiru.S.Balachander, I.A.S" : <span className="tamil">திரு.எஸ்.பாலச்சந்தர், I.A.S</span>,
    designation: isEnglish ? "Corporation Commissioner" : <span className="tamil">நகராட்சி ஆணையர்</span>,
    image: "https://www.tnurbantree.tn.gov.in/tambaram/wp-content/uploads/sites/19/2024/10/WhatsApp-Image-2024-10-04-at-14.41.51.jpeg",
    phone: "044-22266206",
    email: "commr.tambaram@tn.gov.in",
    office: isEnglish ? "28, Muthurenga Mudali Street, West Tambaram, Chennai – 600 045" : <span className="tamil">28, முத்துரங்க முதலி தெரு, மேற்கு தாம்பரம், சென்னை – 600 045</span>,
    qualifications: [
      isEnglish ? "Indian Administrative Service (I.A.S)" : "இந்திய நிர்வாக சேவை (I.A.S)",
      isEnglish ? "Master's in Public Administration" : "பொது நிர்வாகத்தில் முதுகலை",
      isEnglish ? "Bachelor's in Civil Engineering" : "சிவில் இன்ஜினியரிங்கில் இளங்கலை"
    ],
    achievements: [
      isEnglish ? "Digital Governance Excellence Award 2024" : "டிஜிட்டல் ஆட்சி சிறப்பு விருது 2024",
      isEnglish ? "Best Municipal Corporation - Tamil Nadu 2023" : "சிறந்த நகராட்சி - தமிழ்நாடு 2023",
      isEnglish ? "Smart City Implementation Leader" : "ஸ்மார்ட் சிட்டி செயல்படுத்தல் தலைவர்"
    ],
    message: isEnglish 
      ? "As Commissioner of Tambaram Corporation, I am committed to providing efficient, transparent, and citizen-centric services. Our focus is on digital transformation, sustainable development, and improving the quality of life for all residents of Tambaram."
      : <span className="tamil">தாம்பரம் நகராட்சியின் ஆணையராக, திறமையான, வெளிப்படையான மற்றும் குடிமக்கள் மையமான சேவைகளை வழங்குவதில் நான் உறுதியாக உள்ளேன். டிஜிட்டல் மாற்றம், நிலையான வளர்ச்சி மற்றும் தாம்பரத்தின் அனைத்து குடியிருப்பாளர்களின் வாழ்க்கைத் தரத்தை மேம்படுத்துவதில் எங்கள் கவனம் உள்ளது.</span>
  };

  const mayorData = {
    name: isEnglish ? "Thirumathi.K.Vasanthakumari" : <span className="tamil">திருமதி கே.வசந்தகுமாரி</span>,
    designation: isEnglish ? "Hon’ble Mayor" : <span className="tamil">மதிப்பிற்குரிய மேயர்</span>,
    image: "https://www.tnurbantree.tn.gov.in/tambaram/wp-content/uploads/sites/19/2022/03/Tam-Mayor-2.jpg",
    phone: "7305541470",
    email: "vasanthakumarigokul@gmail.com",
    office: isEnglish ? "No.25, Bajanai Koil Street,Kadaperi, West Tambaram,Chennai  – 600 045" : <span className="tamil">25, பஜனை கோயில் தெரு, கடப்பேரி, மேற்கு தாம்பரம், சென்னை - 600 045"</span>,
    achievements: [
      isEnglish ? "Women Leadership Award 2023" : "பெண்கள் தலைமைத்துவ விருது 2023",
      isEnglish ? "Green Tambaram Initiative Lead" : "பசுமை தாம்பரம் முயற்சியின் தலைமை",
      isEnglish ? "Community Development Champion" : "சமூக மேம்பாட்டு முன்னோடி"
    ],
    message: isEnglish
      ? "As Mayor, my vision is to make Tambaram a cleaner, greener, and more inclusive city. Together with the Corporation, we aim to ensure efficient civic amenities, sustainable growth, and participatory governance for all."
      : <span className="tamil">மேயராக, தாம்பரத்தை சுத்தமான, பசுமையான மற்றும் அனைவரையும் இணைக்கும் நகரமாக மாற்றுவதே என் நோக்கம். நகராட்சியுடன் இணைந்து, திறமையான குடிமைப் பணிகள், நிலையான வளர்ச்சி மற்றும் பங்கேற்பு ஆட்சி ஆகியவற்றை உறுதிசெய்வதே எங்கள் இலக்கு.</span>
  };

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-800 mb-4">
            {isEnglish ? "Corporation Leadership" : <span className="tamil">நகராட்சி தலைமைத்துவம்</span>}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            {isEnglish 
              ? "Meet our dedicated leadership team guiding Tambaram Corporation towards excellence in governance and citizen welfare."
              : <span className="tamil">நகராட்சி ஆட்சியில் சிறப்பையும் குடிமக்கள் நலனையும் நோக்கி தாம்பரம் நகராட்சியை வழிநடத்தும் எங்கள் அர்ப்பணிப்புள்ள தலைமைத்துவத்தை சந்திக்கவும்.</span>}
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Grid for Commissioner and Mayor side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Commissioner Section */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-2xl p-8 text-center shadow-md"
            >
              <div className="relative mb-6">
                <img
                  src={commissionerData.image}
                  alt="Commissioner"
                  className="w-48 h-64 mx-auto object-cover border-4 border-white shadow-xl rounded-lg"
                />
                <div className="absolute -bottom-2 -right-2 bg-primary-600 text-white p-2 rounded-full">
                  <Award size={20} />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-primary-800 mb-2">
                {commissionerData.name}
              </h3>
              <p className="text-primary-600 font-semibold mb-4">
                {commissionerData.designation}
              </p>
              <p className="text-gray-700 mb-3">{commissionerData.experience}</p>
              <p className="text-gray-600 mb-4">{commissionerData.joinedDate}</p>

              {/* Added Phone and Office Address */}
              <div className="text-left mb-4">
                <p className="flex items-center text-gray-700">
                  <Phone size={16} className="mr-2 text-primary-600" />
                  {commissionerData.phone}
                </p>
                <p className="flex items-start mt-2 text-gray-700">
                  <MapPin size={16} className="mr-2 text-primary-600 mt-1" />
                  {commissionerData.office}
                </p>
              </div>

              <div className="mt-4 text-left">
                <h4 className="font-bold text-primary-800 mb-2">
                  {isEnglish ? "Message" : <span className="tamil">செய்தி</span>}
                </h4>
                <blockquote className="italic text-gray-700 text-sm leading-relaxed">
                  "{commissionerData.message}"
                </blockquote>
              </div>
            </motion.div>

            {/* Mayor Section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-8 text-center shadow-md"
            >
              <div className="relative mb-6">
                <img
                  src={mayorData.image}
                  alt="Mayor"
                  className="w-48 h-64 mx-auto object-cover border-4 border-white shadow-xl rounded-lg"
                />
                <div className="absolute -bottom-2 -right-2 bg-yellow-600 text-white p-2 rounded-full">
                  <Award size={20} />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-yellow-800 mb-2">
                {mayorData.name}
              </h3>
              <p className="text-yellow-700 font-semibold mb-4">
                {mayorData.designation}
              </p>
              <p className="text-gray-700 mb-3">{mayorData.experience}</p>
              <p className="text-gray-600 mb-4">{mayorData.joinedDate}</p>

              {/* Added Phone and Office Address */}
              <div className="text-left mb-4">
                <p className="flex items-center text-gray-700">
                  <Phone size={16} className="mr-2 text-yellow-600" />
                  {mayorData.phone}
                </p>
                <p className="flex items-start mt-2 text-gray-700">
                  <MapPin size={16} className="mr-2 text-yellow-600 mt-1" />
                  {mayorData.office}
                </p>
              </div>

              <div className="mt-4 text-left">
                <h4 className="font-bold text-yellow-800 mb-2">
                  {isEnglish ? "Message" : <span className="tamil">செய்தி</span>}
                </h4>
                <blockquote className="italic text-gray-700 text-sm leading-relaxed">
                  "{mayorData.message}"
                </blockquote>
              </div>
            </motion.div>
          </div>

          {/* Keep all other existing sections below unchanged */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="bg-white rounded-lg shadow-md p-6">
              <h4 className="text-lg font-bold text-primary-800 mb-4">
                {isEnglish ? "Office Hours" : <span className="tamil">அலுவலக நேரம்</span>}
              </h4>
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
              <h4 className="text-lg font-bold text-primary-800 mb-4">
                {isEnglish ? "Public Interaction" : <span className="tamil">பொது தொடர்பு</span>}
              </h4>
              <div className="space-y-2 text-gray-700">
                <p>
                  <span className="font-medium">
                    {isEnglish ? "Public Grievance Hours:" : <span className="tamil">பொது புகார் நேரம்:</span>}
                  </span>
                </p>
                <p>
                  {isEnglish ? "Every Tuesday & Thursday" : "ஒவ்வொரு செவ்வாய் & வியாழன்"}
                </p>
                <p>
                  {isEnglish ? "10:00 AM - 12:00 PM" : "காலை 10:00 - மதியம் 12:00"}
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  {isEnglish 
                    ? "Prior appointment recommended for personal meetings" 
                    : <span className="tamil">தனிப்பட்ட சந்திப்புகளுக்கு முன் அப்பாயின்ட்மென்ட் பரிந்துரைக்கப்படுகிறது</span>}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CommissionerProfile;
