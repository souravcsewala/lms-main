"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { FaChevronDown, FaSearch, FaPhone, FaUser, FaEnvelope, FaGraduationCap, FaWhatsapp } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { prodServerUrl } from "@/app/global/server";
import 'flag-icons/css/flag-icons.min.css'; // for flag icons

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

const EnquiryForm = () => {
  const router = useRouter();
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [interestMockTest, setInterestMockTest] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [formStatus, setFormStatus] = useState(null);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [focusedField, setFocusedField] = useState(null);
  const countryDropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target)) {
        setShowCountryDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCountries = countryCodes.filter(
    (country) =>
      country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.code.includes(searchQuery)
  );

  const handleCountrySelect = (code) => {
    setCountryCode(code);
    setShowCountryDropdown(false);
    setSearchQuery('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ type: 'loading', message: 'Submitting...' });
    if (!fullName || !email || !phoneNumber || !interestMockTest) {
      setFormStatus({ type: 'error', message: 'Please fill all required fields.' });
      return;
    }
    const fullPhoneNumber = `${countryCode}${phoneNumber}`;
    try {
      await axios.post(`${prodServerUrl}/create-lead-form-mock`, {
        fullName,
        email,
        WpNumber: fullPhoneNumber,
        interest_mock_test: interestMockTest,
      });
      setFormStatus({ type: 'success', message: 'Form submitted successfully!' });
      setFullName('');
      setEmail('');
      setPhoneNumber('');
      setInterestMockTest('');
      setCountryCode('+91');
      router.push(`/thank-you?type=popup&name=${encodeURIComponent(fullName)}`);
    } catch (err) {
      console.error(err);
      setFormStatus({ type: 'error', message: 'Failed to submit form. Please try again.' });
    }
  };

  const inputClasses = (fieldName) => `
    w-full pl-12 pr-4 py-3 border-2 rounded-lg text-gray-700
    ${focusedField === fieldName 
      ? 'border-[#1ba5af] bg-white shadow-sm' 
      : 'border-gray-200 bg-gray-50'
    }
    focus:outline-none focus:border-[#1ba5af] focus:ring-0
    transition-all duration-300
    placeholder:text-gray-400 placeholder:text-base
  `;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden"
    >
      <div className="bg-gradient-to-r from-[#022C53] to-[#1ba5af] p-4">
        <h3 className="text-lg font-bold text-white flex items-center justify-between">
          <span>Still Not Sure Which Course is Right for You?</span>
        </h3>
        <p className="text-white/80 text-sm mt-1">Let’s talk and find the perfect fit for your goals.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        <AnimatePresence>
          {formStatus && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`p-3 rounded-lg ${
                formStatus.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' :
                formStatus.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' :
                'bg-blue-50 text-blue-700 border border-blue-200'
              }`}
            >
              {formStatus.message}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label htmlFor="fullName" className="text-[#1ba5af] font-medium mb-2 block">
              Name
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                <FaUser className="w-4 h-4" />
              </div>
              <input
                type="text"
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                onFocus={() => setFocusedField('fullName')}
                onBlur={() => setFocusedField(null)}
                required
                className={inputClasses('fullName')}
                placeholder="e.g. John Doe"
              />
            </div>
          </div>

          <div className="flex-1">
            <label htmlFor="email" className="text-[#1ba5af] font-medium mb-2 block">
              Email
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                <FaEnvelope className="w-4 h-4" />
              </div>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                required
                className={inputClasses('email')}
                placeholder="e.g. john123@gmail.com"
              />
            </div>
          </div>
        </div>

        <div className="flex-1">
          <label htmlFor="phone" className="text-[#1ba5af] font-medium mb-2 block">
            WhatsApp Number
          </label>
          <div className="flex">
            <div className="relative" ref={countryDropdownRef}>
              <button
                type="button"
                onClick={() => setShowCountryDropdown((p) => !p)}
                className="flex items-center justify-between w-[90px] px-3 py-3 border border-gray-200 rounded-l-lg bg-gray-50 text-gray-700 hover:bg-gray-100"
              >
                <span
                  className={`fi fi-${
                    countryCodes.find((c) => c.code === countryCode)?.flag || 'in'
                  } mr-2`}
                ></span>
                <span>{countryCode}</span>
                <FaChevronDown className="ml-1 text-sm" />
              </button>
              {showCountryDropdown && (
                <div className="absolute z-50 mt-1 w-64 bg-white rounded-md shadow-lg border border-gray-200 max-h-60 overflow-y-auto">
                  <div className="sticky top-0 z-10 p-2 bg-white border-b border-gray-300">
                    <div className="relative">
                      <FaSearch className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search countries..."
                        className="w-full pl-8 pr-1 py-1 bg-white border border-gray-300 text-gray-700 rounded-md focus:ring-2 focus:ring-[#1ba5af] text-sm focus:border-[#1ba5af]"
                      />
                    </div>
                  </div>
                  <div>
                    {filteredCountries.length > 0 ? (
                      filteredCountries.map((country) => (
                        <button
                          key={country.code}
                          type="button"
                          onClick={() => handleCountrySelect(country.code)}
                          className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <span className={`fi fi-${country.flag} mr-2`}></span>
                          <span className="font-medium">{country.code}</span>
                          <span className="ml-2 text-gray-500 truncate">{country.name}</span>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-2 text-gray-500 text-sm text-center">
                        No countries found
                      </div>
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
                onFocus={() => setFocusedField('phone')}
                onBlur={() => setFocusedField(null)}
                required
                pattern="[0-9]*"
                inputMode="numeric"
                className={`${inputClasses('phone')} pl-12 border-l-0 rounded-r-lg h-[50px]`}
                placeholder="Your phone number"
              />
            </div>
          </div>
        </div>

        <div className="flex-1">
          <label htmlFor="interest_mock_test" className="text-[#1ba5af] font-medium mb-2 block">
            Course You’re Interested In
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
              <FaGraduationCap className="w-4 h-4" />
            </div>
            <select
              id="interest_mock_test"
              value={interestMockTest}
              onChange={(e) => setInterestMockTest(e.target.value)}
              onFocus={() => setFocusedField('interest_mock_test')}
              onBlur={() => setFocusedField(null)}
              required
              className={`${inputClasses('interest_mock_test')} appearance-none cursor-pointer pl-12`}
            >
              <option value="" disabled>
                Select Course
              </option>
              <option value="edic">EDIC</option>
              <option value="mrcp">MRCP</option>
              <option value="mrcp-paces">MRCP PACES</option>
            </select>
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        <motion.button
          type="submit"
          disabled={formStatus?.type === 'loading'}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`
            w-full bg-gradient-to-r from-[#022C53] to-[#1ba5af] 
            text-white py-3 px-6 rounded-lg font-medium
            shadow-md hover:shadow-lg 
            transition-all duration-300 
            flex items-center justify-center space-x-2
            ${formStatus?.type === 'loading' ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer'}
          `}
        >
          <FaWhatsapp className="text-xl" />
          <span>Speak with an Advisor</span>
          {formStatus?.type === 'loading' && (
            <svg className="animate-spin ml-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
};

export default EnquiryForm;