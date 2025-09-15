"use client";

import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaTimes, FaUser, FaEnvelope, FaWhatsapp, FaGraduationCap, FaChevronDown, FaSearch } from 'react-icons/fa';
import Image from 'next/image';
import axios from 'axios';
import { prodServerUrl } from '@/app/global/server';

import { useRouter } from 'next/navigation';

const countryCodes = [
  { code: '+91', country: 'India', flag: '/india-flag.svg' },
  { code: '+1', country: 'United States', flag: 'https://flagcdn.com/w20/us.png' },
  { code: '+44', country: 'United Kingdom', flag: 'https://flagcdn.com/w20/gb.png' },
  { code: '+61', country: 'Australia', flag: 'https://flagcdn.com/w20/au.png' },
  { code: '+971', country: 'UAE', flag: 'https://flagcdn.com/w20/ae.png' },
  { code: '+966', country: 'Saudi Arabia', flag: 'https://flagcdn.com/w20/sa.png' },
  { code: '+65', country: 'Singapore', flag: 'https://flagcdn.com/w20/sg.png' },
  { code: '+60', country: 'Malaysia', flag: 'https://flagcdn.com/w20/my.png' },
  { code: '+49', country: 'Germany', flag: 'https://flagcdn.com/w20/de.png' },
  { code: '+33', country: 'France', flag: 'https://flagcdn.com/w20/fr.png' },
  { code: '+81', country: 'Japan', flag: 'https://flagcdn.com/w20/jp.png' },
  { code: '+86', country: 'China', flag: 'https://flagcdn.com/w20/cn.png' },
  { code: '+7', country: 'Russia', flag: 'https://flagcdn.com/w20/ru.png' },
  { code: '+27', country: 'South Africa', flag: 'https://flagcdn.com/w20/za.png' },
  { code: '+234', country: 'Nigeria', flag: 'https://flagcdn.com/w20/ng.png' },
  { code: '+20', country: 'Egypt', flag: 'https://flagcdn.com/w20/eg.png' },
  { code: '+55', country: 'Brazil', flag: 'https://flagcdn.com/w20/br.png' },
  { code: '+52', country: 'Mexico', flag: 'https://flagcdn.com/w20/mx.png' },
  { code: '+39', country: 'Italy', flag: 'https://flagcdn.com/w20/it.png' },
  { code: '+34', country: 'Spain', flag: 'https://flagcdn.com/w20/es.png' },
];

function LeadPopup() {
  const [isOpen, setIsOpen] = useState(true);
  const [formData, setFormData] = useState({ fullName: '', email: '', WpNumber: '', interest_mock_test: '' });
  const [formStatus, setFormStatus] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(countryCodes[0]);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const countryDropdownRef = useRef(null);

  const handleClose = () => setIsOpen(false);
 const router = useRouter();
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
      country.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.code.includes(searchQuery)
  );

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setShowCountryDropdown(false);
    setSearchQuery('');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus(null);
    if (!formData.fullName || !formData.email || !formData.WpNumber || !formData.interest_mock_test) {
      setFormStatus({ type: 'error', message: 'Please fill all required fields.' });
      return;
    }
    const fullPhoneNumber = `${selectedCountry.code}${formData.WpNumber}`;
    try {
      await axios.post(`${prodServerUrl}/create-lead-form-mock`, {
        fullName: formData.fullName,
        email: formData.email,
        WpNumber: fullPhoneNumber,
        interest_mock_test: formData.interest_mock_test,
      });
      setFormStatus({ type: 'success', message: 'Form submitted successfully!' });
      setFormData({ fullName: '', email: '', WpNumber: '', interest_mock_test: '' });
      setSelectedCountry(countryCodes[0]);
     router.push(`/thank-you?type=popup&name=${encodeURIComponent(formData.fullName)}`);

    } catch (err) {
      console.error(err);
      setFormStatus({ type: 'error', message: 'Failed to submit form. Please try again.' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
          onClick={(e) => e.target === e.currentTarget && handleClose()}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-gradient-to-b from-[#e6f7f8] to-[#f0f9fa] rounded-xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 z-10 bg-white/80 p-2 rounded-full text-gray-600 hover:text-[#022C53]"
            >
              <FaTimes />
            </button>

            <div className="bg-gradient-to-r from-[#022C53] to-[#1ba5af] p-6 text-white">
              <h2 className="text-2xl font-bold mb-1">Get Expert Guidance</h2>
              <p className="text-xs md:text-sm">Up to 40% Off – Join Farz Academy’s Medical Courses</p>
            </div>

            <div className="p-6">
              <form onSubmit={handleSubmit}>
                {formStatus && (
                  <p
                    className={`text-center mb-4 ${
                      formStatus.type === 'success' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {formStatus.message}
                  </p>
                )}
                <div className="space-y-4">
                  <div>
                    <label className="flex items-center text-gray-700 text-sm font-medium mb-1">
                      <FaUser className="mr-2 text-[#1ba5af]" />
                      Name <span className="text-red-500 ml-1">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent"
                      placeholder="e.g. John Doe"
                      required
                    />
                  </div>

                  <div>
                    <label className="flex items-center text-gray-700 text-sm font-medium mb-1">
                      <FaEnvelope className="mr-2 text-[#1ba5af]" />
                      Email <span className="text-red-500 ml-1">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent"
                      placeholder="e.g. john123@gmail.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="flex items-center text-gray-700 text-sm font-medium mb-1">
                      <FaWhatsapp className="mr-2 text-[#1ba5af]" />
                      WhatsApp Number <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="flex relative" ref={countryDropdownRef}>
                      <button
                        type="button"
                        className="flex items-center bg-gray-100 border border-gray-300 rounded-l-md px-2 py-2 focus:outline-none focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent"
                        onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                      >
                        {selectedCountry.flag.startsWith('/') ? (
                          <Image
                            src={selectedCountry.flag}
                            alt={selectedCountry.country}
                            width={20}
                            height={15}
                            className="mr-1"
                          />
                        ) : (
                          <img
                            src={selectedCountry.flag}
                            alt={selectedCountry.country}
                            className="w-5 h-auto mr-1"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = '/placeholder-flag.png';
                            }}
                          />
                        )}
                        <span className="text-gray-600 text-sm whitespace-nowrap">{selectedCountry.code}</span>
                        <FaChevronDown className="ml-1 text-gray-400 text-xs" />
                      </button>
                      {showCountryDropdown && (
                        <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-200 rounded-md shadow-lg z-10 max-h-60 overflow-y-auto">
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
                                  className="flex items-center w-full px-4 py-2 text-left hover:bg-gray-100"
                                  onClick={() => handleCountrySelect(country)}
                                >
                                  {country.flag.startsWith('/') ? (
                                    <Image
                                      src={country.flag}
                                      alt={country.country}
                                      width={20}
                                      height={15}
                                      className="mr-2"
                                    />
                                  ) : (
                                    <img
                                      src={country.flag}
                                      alt={country.country}
                                      className="w-5 h-auto mr-2"
                                      onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = '/placeholder-flag.png';
                                      }}
                                    />
                                  )}
                                  <span className="text-gray-700 text-sm">{country.code}</span>
                                  <span className="text-gray-500 text-xs ml-2">{country.country}</span>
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
                      <input
                        type="tel"
                        name="WpNumber"
                        value={formData.WpNumber}
                        onChange={handleChange}
                        className="flex-1 px-4 py-2 border-y border-r border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent"
                        placeholder="Phone number"
                        required
                        pattern="[0-9]*"
                        inputMode="numeric"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center text-gray-700 text-sm font-medium mb-1">
                      <FaGraduationCap className="mr-2 text-[#1ba5af]" />
                      Interested In <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="relative">
                      <select
                        name="interest_mock_test"
                        value={formData.interest_mock_test}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent appearance-none bg-white pr-10"
                        required
                      >
                        <option value="" disabled>
                          Select Course
                        </option>
                        <option value="edic">EDIC</option>
                        <option value="mrcp">MRCP</option>
                           <option value="mrcp-paces">MRCP PACES</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                        <FaChevronDown className="text-gray-400" />
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#022C53] to-[#1ba5af] text-white font-medium py-2 px-4 rounded-md mt-4"
                >
                   Connect With Our Advisors

                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LeadPopup;