"use client";

import { useState, useEffect, useRef } from 'react';
import { BsCheckCircle } from 'react-icons/bs';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaStethoscope, FaBook, FaHeartbeat, FaMedkit, FaChevronDown, FaSearch, FaPhone } from 'react-icons/fa';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { prodServerUrl } from '../../../app/global/server';
import Link from 'next/link';
import 'flag-icons/css/flag-icons.min.css'; 
import CoursePopup from '@/component/popup/CoursePopup';

const countryCodes = [
  { code: '+1', name: 'United States', flag: 'us' },
  { code: '+44', name: 'United Kingdom', flag: 'gb' },
  { code: '+91', name: 'India', flag: 'in' },
  { code: '+61', name: 'Australia', flag: 'au' },
  { code: '+86', name: 'China', flag: 'cn' },
  { code: '+49', name: 'Germany', flag: 'de' },
  { code: '+33', name: 'France', flag: 'fr' },
  { code: '+81', name: 'Japan', flag: 'jp' },
  { code: '+7', name: 'Russia', flag: 'ru' },
  { code: '+55', name: 'Brazil', flag: 'br' },
  { code: '+27', name: 'South Africa', flag: 'za' },
  { code: '+971', name: 'United Arab Emirates', flag: 'ae' },
  { code: '+966', name: 'Saudi Arabia', flag: 'sa' },
  { code: '+65', name: 'Singapore', flag: 'sg' },
  { code: '+60', name: 'Malaysia', flag: 'my' },
  { code: '+234', name: 'Nigeria', flag: 'ng' },
  { code: '+20', name: 'Egypt', flag: 'eg' },
  { code: '+92', name: 'Pakistan', flag: 'pk' },
  { code: '+880', name: 'Bangladesh', flag: 'bd' },
  { code: '+94', name: 'Sri Lanka', flag: 'lk' },
];

const Herosection = () => {
  const [countryCode, setCountryCode] = useState('+91'); // Default to India
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentCouponIndex, setCurrentCouponIndex] = useState(0);
  const [coupons, setCoupons] = useState([]);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState(null);
  const [interestMockTest, setInterestMockTest] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [formStatus, setFormStatus] = useState(null);
  const countryDropdownRef = useRef(null);
  const [showCoursePopup, setShowCoursePopup] = useState(false);

  const router = useRouter();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target)) {
        setShowCountryDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter countries based on search query
  const filteredCountries = countryCodes.filter(
    (country) =>
      country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.code.includes(searchQuery)
  );

  // Handle country selection
  const handleCountrySelect = (code) => {
    setCountryCode(code);
    setShowCountryDropdown(false);
    setSearchQuery('');
  };

  // Fetch coupons
  useEffect(() => {
    const fetchCoupons = async () => {
      setCouponLoading(true);
      try {
        const response = await axios.get(`${prodServerUrl}/show-coupon/herosection`);
        console.log("hero section ",response)
        const couponData = response.data.data || [];
        if (Array.isArray(couponData)) {
          setCoupons(couponData);
        } else {
          setCouponError('Invalid coupon data format');
        }
      } catch (err) {
        console.error('Coupon Fetch Error:', err);
        setCouponError('Failed to load coupons: ' + err.message);
      } finally {
        setCouponLoading(false);
      }
    };
    fetchCoupons();
  }, []);

  // Coupon sliding
  useEffect(() => {
    if (coupons.length > 0) {
      const interval = setInterval(() => {
        setCurrentCouponIndex((prev) => (prev + 1) % coupons.length);
      }, 10000);
      return () => clearInterval(interval);
    }
  }, [coupons]);

  // Set visibility
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const staggerChildren = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus(null);
    const fullPhoneNumber = `${countryCode}${phoneNumber}`; 
    try {
      const response = await axios.post(`${prodServerUrl}/create-lead-form-mock`, {
        fullName,
        email,
        WpNumber: fullPhoneNumber,
        interest_mock_test: interestMockTest,
      });
      setFormStatus({ type: 'success', message: 'Form submitted successfully!' });
      setFullName('');
      setEmail('');
      setPhoneNumber('');
      setCountryCode('+91');
      setInterestMockTest('');
            router.push(`/thank-you?type=popup&name=${encodeURIComponent(fullName)}`);

    } catch (err) {
      setFormStatus({ type: 'error', message: 'Failed to submit form. Please try again.' });
      console.log(err);
    }
  };

  return (
    <div className="relative w-full overflow-hidden">
      {/* Background and Decorative Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#022C53] via-[#034380] to-[#1ba5af]">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            backgroundSize: '150px 150px',
          }}
        ></div>
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-yellow-300 rounded-full filter blur-[120px] opacity-10 transform translate-x-1/4 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[#1ba5af] rounded-full filter blur-[100px] opacity-15 transform -translate-x-1/4 translate-y-1/4"></div>
        <div className="absolute top-1/2 left-1/2 w-1/3 h-1/3 bg-blue-300 rounded-full filter blur-[80px] opacity-10 transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute top-[30%] right-[30%] w-1/4 h-1/4 bg-white rounded-full filter blur-[100px] opacity-5"></div>
        <div className="absolute bottom-[20%] right-[10%] w-1/5 h-1/5 bg-yellow-200 rounded-full filter blur-[80px] opacity-10"></div>
      </div>

      {/* Decorative Medical Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[10%] right-[5%] opacity-10 animate-pulse">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="white">
            <path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM18 14H14V18H10V14H6V10H10V6H14V10H18V14Z" />
          </svg>
        </div>
        <div className="absolute top-[40%] left-[7%] opacity-10 animate-pulse" style={{ animationDelay: '1s' }}>
          <svg width="60" height="60" viewBox="0 0 24 24" fill="white">
            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z" />
          </svg>
        </div>
        <div className="absolute bottom-[20%] right-[15%] opacity-10 animate-pulse" style={{ animationDelay: '2s' }}>
          <svg width="70" height="70" viewBox="0 0 24 24" fill="white">
            <path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM9 17H7V10H9V17ZM13 17H11V7H13V17ZM17 17H15V13H17V17Z" />
          </svg>
        </div>
      </div>

      {/* Subtle Animated Wave */}
      <div className="absolute bottom-0 left-0 right-0 h-16 opacity-10">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full h-full">
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,208C1248,192,1344,192,1392,192L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          >
            <animate
              attributeName="d"
              dur="10s"
              repeatCount="indefinite"
              values="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,208C1248,192,1344,192,1392,192L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z; 
              M0,256L48,240C96,224,192,192,288,181.3C384,171,480,181,576,186.7C672,192,768,192,864,176C960,160,1056,128,1152,133.3C1248,139,1344,181,1392,202.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
              M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,208C1248,192,1344,192,1392,192L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></animate>
          </path>
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12 sm:pb-16 lg:pb-24">
        {/* Left Content - Coupons */}
        <motion.div
          className="w-full lg:w-1/2 text-center lg:text-left mb-8 lg:mb-0"
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          variants={fadeIn}
          transition={{ duration: 0.6 }}
        >
          <div className="relative w-full overflow-hidden">
  {couponLoading ? (
    <p className="text-white text-base sm:text-lg text-center lg:text-left">Loading offers...</p>
  ) : couponError ? (
    <p className="text-red-300 text-base sm:text-lg text-center lg:text-left">{couponError}</p>
  ) : coupons.length === 0 ? (
    <motion.div
      className="text-center lg:text-left text-white"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.5 }}
    >
     <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-yellow-300 font-bold mb-3 sm:mb-4 leading-tight">
  <span className="text-white">
    Get Up to </span>40% Off 
</h1>
<h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-yellow-300 font-bold mb-4 sm:mb-6 leading-tight">
  <span className="text-white">
   On </span> All Courses
</h1>

    </motion.div>
    ) : (
    <motion.div
      key={currentCouponIndex}
      className="text-center md:text-left text-white"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
        <span className="text-yellow-300">
          OFFER FOR {coupons[currentCouponIndex].courseTitle} {coupons[currentCouponIndex].courseDuration} {coupons[currentCouponIndex].courseDurationType}
        </span>
      </h1>

      <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
        <div className="bg-gradient-to-r from-red-600 to-red-500 text-white px-4 sm:px-6 py-2 rounded-full text-base sm:text-xl font-bold shadow-lg">
          {coupons[currentCouponIndex].discount} OFF
        </div>

        <div className="bg-gradient-to-r from-[#022C53] to-[#1ba5af] px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-md border border-blue-400/20">
          <p className="text-white text-base sm:text-xl font-bold">
            USE CODE: {coupons[currentCouponIndex].code}
          </p>
        </div>
      </div>
    </motion.div>
  )}
</div>



          <motion.ul
            className="mb-6 sm:mb-8 space-y-2 sm:space-y-3 md:space-y-4 text-base sm:text-lg text-left lg:text-xl"
            variants={staggerChildren}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
          >
            {[
              'Trusted by Thousands of Medical Professionals',
              '750+ Practice Questions with Solutions',
              'Comprehensive Online Live Interaction Classes',
              '5 Mega Mock Tests',
            ].map((item, index) => (
              <motion.li key={index} className="flex items-center text-white" variants={fadeIn}>
                <div className="bg-yellow-300 p-1.5 rounded-full mr-3 flex items-center justify-center shadow-md">
                  <BsCheckCircle className="text-[#022C53] text-lg" />
                </div>
                <span className="text-shadow-sm">{item}</span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.button
            onClick={() => setShowCoursePopup(true)}
            className="w-full sm:mt-10 sm:w-auto px-4 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-[#1ba5af] to-[#17969f] hover:from-[#1cbac5] hover:to-[#19a3ad] text-white rounded-xl text-sm sm:text-base md:text-xl font-bold shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl border border-teal-400/20 cursor-pointer"
            variants={fadeIn}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
            transition={{ delay: 0.8, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Download Courses Brochures →
          </motion.button>
        </motion.div>

        {/* Right Content - Coupons with Enroll Button */}
        <motion.div
          className="w-full lg:w-1/2 mt-8 lg:mt-0 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="relative w-[280px] h-[380px] sm:w-[320px] sm:h-[420px] md:w-[380px] md:h-[480px] lg:w-[400px] lg:h-[500px]">
            <div className="absolute inset-0 bg-gradient-to-br from-[#022C53]/80 to-[#1ba5af]/80 rounded-full shadow-xl border border-blue-400/30 flex items-center justify-center overflow-hidden">
              <div className="absolute w-[110%] h-[110%] rounded-full border-4 border-white/10 animate-ping"></div>
              <div
                className="absolute w-[105%] h-[105%] rounded-full border-4 border-white/5 animate-ping"
                style={{ animationDelay: '1s' }}
              ></div>
              <div className="absolute top-[20%] w-[80%] h-[40px]">
                <svg viewBox="0 0 400 50" className="w-full h-full">
                  <path
                    d="M0,25 L50,25 L70,10 L90,40 L110,25 L130,25 L150,10 L170,40 L190,25 L210,25 L230,10 L250,40 L270,25 L290,25 L310,10 L330,40 L350,25 L400,25"
                    fill="none"
                    stroke="rgba(255,255,255,0.6)"
                    strokeWidth="2"
                    strokeDasharray="400"
                    strokeDashoffset="400"
                    className="animate-heartbeat"
                  />
                </svg>
              </div>
              <motion.div
                key={currentCouponIndex}
                className="text-center z-10 mb-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                {couponLoading ? (
                  <p className="text-white text-lg">Loading offers...</p>
                ) : couponError ? (
                  <p className="text-red-300 text-lg">{couponError}</p>
                ) : coupons.length === 0 ? (
                  
                   <>
                    <h2 className="text-gray-200">EXCLUSIVE OFFER</h2>
                    <h3 className="text-white text-xl md:text-2xl font-bold mb-2 mt-2">
                      MRCP PACES 2025
                    </h3>
                    <div className="bg-yellow-300/90 text-[#022C53] text-xl md:text-2xl font-bold px-6 py-1 rounded-full mb-3 shadow-md mx-auto w-60 md:w-80">
                    4 DAYS
                    </div>
                   <div className="flex flex-col items-center">
  <div className="inline-block bg-gradient-to-r from-red-600 to-red-500 text-white px-6 py-2 rounded-full text-xl font-bold mb-4 shadow-lg">
    Upto 40% OFF
  </div>
 {/* <Link href="#mocktest-form" scroll={false} passHref> */}
  {/* <motion.a
    onClick={(e) => {
      e.preventDefault();
      const el = document.getElementById('mocktest-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', '#mocktest-form');
      }
    }}
    className="inline-block px-8 py-3 bg-gradient-to-r from-[#1ba5af] to-[#17969f] hover:from-[#1cbac5] hover:to-[#19a3ad] text-white rounded-xl text-lg font-bold shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl border border-teal-400/20 cursor-pointer"
  >
    Enroll Now
  </motion.a> */}
{/* </Link> */}

{/* <Link href="/courses/mrcp-uk-paces-course" passHref legacyBehavior>
  <motion.a
    className="inline-block px-8 py-3 bg-gradient-to-r from-[#1ba5af] to-[#17969f] hover:from-[#1cbac5] hover:to-[#19a3ad] text-white rounded-xl text-lg font-bold shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl border border-teal-400/20 cursor-pointer"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.98 }}
  >
    Enroll Now
  </motion.a>
</Link> */}


<motion.button
  onClick={() => router.push('/courses/mrcp-uk-paces-course')}
  className="inline-block px-8 py-3 bg-gradient-to-r from-[#1ba5af] to-[#17969f] hover:from-[#1cbac5] hover:to-[#19a3ad] text-white rounded-xl text-lg font-bold shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl border border-teal-400/20 cursor-pointer"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.98 }}
>
  Enroll Now
</motion.button>

 
</div>

                  </>
                    
                   

                ) : (
                  <>
                    <h2 className="text-gray-200">EXCLUSIVE OFFER</h2>
                    <h3 className="text-white text-xl md:text-xl font-bold mb-2 mt-2">
                      {coupons[currentCouponIndex]?.courseTitle || 'No Title Available'}
                    </h3>
                    <div className="bg-yellow-300/90 text-[#022C53] text-xl md:text-2xl font-bold px-6 py-1 rounded-full mb-3 shadow-md mx-auto w-60 md:w-80">
                      {coupons[currentCouponIndex]?.courseDuration || 'N/A'} {coupons[currentCouponIndex]?.courseDurationType || ''}
                    </div>
                   <div className="flex flex-col items-center">
  <div className="inline-block bg-gradient-to-r from-red-600 to-red-500 text-white px-6 py-2 rounded-full text-xl font-bold mb-4 shadow-lg">
    {coupons[currentCouponIndex].discount} OFF
  </div>
  <Link href={`/courses/${coupons[currentCouponIndex].
courseSlug}`}>
    <motion.button
      className="px-8 py-3 bg-gradient-to-r from-[#1ba5af] to-[#17969f] hover:from-[#1cbac5] hover:to-[#19a3ad] text-white rounded-xl text-lg font-bold shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl border border-teal-400/20 cursor-pointer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      Enroll Now
    </motion.button>
  </Link>
</div>

                  </>
                )}
              </motion.div>
            </div>
            <div className="absolute inset-0">
              <motion.div
                className="absolute top-[10%] right-[15%] text-white/80 text-4xl md:text-5xl"
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <FaStethoscope />
              </motion.div>
              <motion.div
                className="absolute bottom-[20%] left-[10%] text-white/80 text-4xl md:text-5xl"
                animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <FaBook />
              </motion.div>
              <motion.div
                className="absolute top-[15%] left-[20%] text-white/80 text-4xl md:text-5xl"
                animate={{ y: [0, -8, 0], rotate: [0, -3, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <FaGraduationCap />
              </motion.div>
              <motion.div
                className="absolute bottom-[30%] right-[20%] text-white/80 text-4xl md:text-5xl"
                animate={{ y: [0, 8, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
              >
                <FaHeartbeat />
              </motion.div>
              <motion.div
                className="absolute top-[50%] right-[10%] text-white/80 text-4xl md:text-5xl"
                animate={{ y: [0, 5, 0], rotate: [0, 3, 0] }}
                transition={{ duration: '4.5s', repeat: Infinity, ease: 'easeInOut', delay: '1.5s' }}
              >
                <FaMedkit />
              </motion.div>
            </div>
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-white/40"
                style={{ width: `${Math.random() * 6 + 3}px`, height: `${Math.random() * 6 + 3}px` }}
                initial={{ x: Math.random() * 400 - 200, y: Math.random() * 400 - 200, opacity: Math.random() * 0.5 + 0.3 }}
                animate={{ x: Math.random() * 400 - 200, y: Math.random() * 400 - 200, opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: Math.random() * 10 + 10, repeat: Infinity, ease: 'linear' }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <div id="mocktest-form" className="relative z-20 w-full max-w-6xl mx-auto px-4 -mt-10 md:-mt-16 mb-16">
        <motion.div
          className="w-full bg-gradient-to-r from-[#085094] to-[#034380] rounded-xl py-8 px-6 shadow-2xl border border-blue-400/20"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
        >
          <h2 className="text-white md:text-3xl text-2xl font-bold mb-3 text-center">
            Join the Ultimate <span className="text-yellow-300">Free Mock Test</span> for EDIC and MRCP
          </h2>
          <p className="text-gray-300 text-center mb-6 max-w-3xl mx-auto">
            Prepare with Confidence and Boost Your Success! – Sign Up Now to Secure Your Spot!
          </p>
          {formStatus && (
            <p className={`text-center mb-4 ${formStatus.type === 'success' ? 'text-green-300' : 'text-red-300'}`}>
              {formStatus.message}
            </p>
          )}
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col md:flex-row items-center md:px-8 px-0 gap-6">
              <div className="flex flex-col flex-1 w-full">
                <label htmlFor="name" className="text-yellow-300 font-medium mb-2">
                  Name
                </label>
                <input
  type="text"
  id="fullName"
  placeholder="e.g. John Doe"
  value={fullName}
  onChange={(e) => setFullName(e.target.value)}
  className="w-full bg-blue-900/50 border border-blue-400/30 text-white py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300/50 placeholder:text-gray-400 transition-all duration-300"
  required
/>

              </div>
              <div className="flex flex-col flex-1 w-full">
                <label htmlFor="email" className="text-yellow-300 font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="e.g. john123@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
  className="w-full bg-blue-900/50 border border-blue-400/30 text-white py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300/50 placeholder:text-gray-400 transition-all duration-300"
                  required
                />
              </div>
              <div className="flex flex-col flex-1 w-full">
                <label htmlFor="phone" className="text-yellow-300 font-medium mb-2">
                  WhatsApp Number
                </label>
                <div className="flex">
                  <div className="relative" ref={countryDropdownRef}>
                    <button
                      type="button"
                      onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                      className="flex items-center justify-between w-[90px] px-3 py-3 border border-blue-400/30 rounded-l-lg bg-blue-900/50 text-white hover:bg-blue-900/70 transition-colors duration-300"
                    >
                      <span className={`fi fi-${countryCodes.find((c) => c.code === countryCode)?.flag || 'in'} mr-2`}></span>
                      <span>{countryCode}</span>
                      <FaChevronDown
                        className={`ml-1 text-sm transition-transform duration-200 ${showCountryDropdown ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {showCountryDropdown && (
                      <div className="absolute z-50 mt-1 w-64 bg-gray-800 rounded-md shadow-lg border border-blue-400/30 max-h-60 overflow-y-auto">
                        <div className="sticky top-0 z-10 p-2 bg-gray-800 border-b border-gray-700">
                          <div className="relative">
                            <FaSearch className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                            <input
                              type="text"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              placeholder="Search countries..."
                              className="w-full pl-8 pr-1 py-1 bg-gray-800 border border-gray-600 text-white rounded-md focus:ring-2 focus:ring-yellow-300/50 text-sm focus:border-blue-400"
                            />
                          </div>
                        </div>
                        <div className="z-0">
                          {filteredCountries.length > 0 ? (
                            filteredCountries.map((country) => (
                              <button
                                key={country.code}
                                type="button"
                                onClick={() => handleCountrySelect(country.code)}
                                className="flex items-center w-full px-4 py-2 text-sm text-white hover:bg-gray-700 transition-colors duration-200"
                              >
                                <span className={`fi fi-${country.flag} mr-2`}></span>
                                <span className="font-medium">{country.code}</span>
                                <span className="ml-2 text-gray-400 truncate">{country.name}</span>
                              </button>
                            ))
                          ) : (
                            <div className="px-4 py-2 text-gray-400 text-sm text-center">No countries found</div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                      <FaPhone className="text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      id="phone"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      required
                      pattern="[0-9]*"
                      inputMode="numeric"
                      className="w-full pl-12 pr-4 py-2 h-[50px] bg-blue-900/50 border border-blue-400/30 text-white border-l-0 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-yellow-300/50 placeholder:text-gray-400 transition-all duration-300"
                      placeholder=""
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col flex-1 w-full">
                <label htmlFor="interest_mock_test" className="text-yellow-300 font-medium mb-2">
                  Interested In
                </label>
                <select
                  id="interest_mock_test"
                  value={interestMockTest}
                  onChange={(e) => setInterestMockTest(e.target.value)}
                  className="w-full bg-blue-900/50 border border-blue-400/30 text-white py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300/50 placeholder:text-gray-400 transition-all duration-300"
                  required
                >
                  <option className="bg-blue-900 text-white" value="" disabled>Select Mock Test</option>
                  <option className="bg-blue-900 text-white" value="edic">EDIC</option>
                  <option className="bg-blue-900 text-white" value="mrcp">MRCP</option>
                </select>
              </div>
            </div>
            <div className="flex justify-center mt-6">
              <motion.button
                type="submit"
                className="md:px-10 px-6 py-4 bg-gradient-to-r from-[#1ba5af] to-[#17969f] hover:from-[#1cbac5] hover:to-[#19a3ad] text-white rounded-lg font-bold text-lg shadow-lg transform transition-all duration-300 border border-teal-400/20 cursor-pointer"
                whileHover={{ scale: 1.05, boxShadow: '0 10px 25px -5px rgba(27, 165, 175, 0.4)' }}
                whileTap={{ scale: 0.98 }}
              >
                Connect With Our Advisors
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Animation keyframes */}
      <style jsx>{`
        @keyframes animate-heartbeat {
          0% {
            stroke-dashoffset: 400;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
        .animate-heartbeat {
          animation: animate-heartbeat 3s linear infinite;
        }
      `}</style>
      {showCoursePopup && (
        <CoursePopup
          isOpen={showCoursePopup}
          onClose={() => setShowCoursePopup(false)}
          courseTitle="Start Your Medical Journey"
          overrideCategory="mrcp-paces"
        />
      )}
    </div>
  );
};

export default Herosection;