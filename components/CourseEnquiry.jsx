"use client";

import { useState, useEffect, useRef } from 'react';
import { FaChevronDown, FaSearch, FaPhone } from 'react-icons/fa';
import axios from 'axios';
import { prodServerUrl } from '../app/global/server'; // adjust path if needed
import 'flag-icons/css/flag-icons.min.css'; // for flag icons
import { useRouter } from 'next/navigation';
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

export default function CourseEnquiry() {
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [interestMockTest, setInterestMockTest] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [formStatus, setFormStatus] = useState(null);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const countryDropdownRef = useRef(null);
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
    setFormStatus(null);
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

  return (
    <div className="relative z-20 w-full max-w-6xl mx-auto px-4 mb-16">
      <div className="w-full bg-gradient-to-r from-[#022C53] to-[#034380] rounded-xl py-8 px-6 shadow-2xl border border-blue-400/20">
        <h2 className="text-white md:text-3xl text-2xl font-bold mb-3 text-center">
          Still Not Sure Which <span className="text-yellow-300">Course is Right</span> for You?
        </h2>
        <p className="text-gray-300 text-center mb-6 max-w-3xl mx-auto">
          Let’s talk and find the perfect fit for your goals.
        </p>
        {formStatus && (
          <p
            className={`text-center mb-4 ${
              formStatus.type === 'success' ? 'text-green-300' : 'text-red-300'
            }`}
          >
            {formStatus.message}
          </p>
        )}
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col md:flex-row items-center md:px-8 px-0 gap-6">
            <div className="flex flex-col flex-1 w-full">
              <label htmlFor="fullName" className="text-yellow-300 font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                id="fullName"
                placeholder="e.g. John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-blue-900/50 border border-blue-400/30 text-white py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300/50 placeholder:text-gray-400"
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
                className="w-full bg-blue-900/50 border border-blue-400/30 text-white py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300/50 placeholder:text-gray-400"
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
                    onClick={() => setShowCountryDropdown((p) => !p)}
                    className="flex items-center justify-between w-[90px] px-3 py-3 border border-blue-400/30 rounded-l-lg bg-blue-900/50 text-white hover:bg-blue-900/70"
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
                      <div>
                        {filteredCountries.length > 0 ? (
                          filteredCountries.map((country) => (
                            <button
                              key={country.code}
                              type="button"
                              onClick={() => handleCountrySelect(country.code)}
                              className="flex items-center w-full px-4 py-2 text-sm text-white hover:bg-gray-700"
                            >
                              <span className={`fi fi-${country.flag} mr-2`}></span>
                              <span className="font-medium">{country.code}</span>
                              <span className="ml-2 text-gray-400 truncate">{country.name}</span>
                            </button>
                          ))
                        ) : (
                          <div className="px-4 py-2 text-gray-400 text-sm text-center">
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
                    required
                    pattern="[0-9]*"
                    inputMode="numeric"
                    className="w-full pl-12 pr-4 py-2 h-[50px] bg-blue-900/50 border border-blue-400/30 text-white border-l-0 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-yellow-300/50 placeholder:text-gray-400"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col flex-1 w-full">
              <label htmlFor="interest_mock_test" className="text-yellow-300 font-medium mb-2">
                Course You’re Interested In
              </label>
              <select
                id="interest_mock_test"
                value={interestMockTest}
                onChange={(e) => setInterestMockTest(e.target.value)}
                className="w-full bg-blue-900 border border-blue-400/30 text-white py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300/50"
                required
              >
                <option value="" disabled>
                  Select Course
                </option>
                <option value="edic">EDIC</option>
                <option value="mrcp">MRCP</option>
                   <option value="mrcp-paces">MRCP PACES</option>
              </select>
            </div>
          </div>

          <div className="flex justify-center mt-6">
            <button
              type="submit"
              className="px-10 py-4 bg-gradient-to-r from-[#1ba5af] to-[#17969f] hover:from-[#1cbac5] hover:to-[#19a3ad] text-white rounded-lg font-bold text-lg shadow-lg border border-teal-400/20 cursor-pointer"
            >
              Speak with an Advisor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
