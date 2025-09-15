'use client'
// Course.js
import React, { useState } from 'react';

const countries = [
      { code: '+91', flag: 'in', name: 'India' },
  { code: '+1', flag: 'us', name: 'United States' },
    { code: '+44', flag: 'gb', name: 'United Kingdom' },
    { code: '+61', flag: 'au', name: 'Australia' },
    { code: '+971', flag: 'ae', name: 'UAE' },
    { code: '+880', flag: 'bd', name: 'Bangladesh' },
    { code: '+94', flag: 'lk', name: 'Sri Lanka' },
    { code: '+977', flag: 'np', name: 'Nepal' },
    { code: '+92', flag: 'pk', name: 'Pakistan' },
];

const Course = () => {
  const [country, setCountry] = useState("");
  const [countryCode, setCountryCode] = useState(countries[0].code);

  return (
    <div className="min-h-screen bg-blue-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-blue-900 mb-2">MRCP PACES Course</h1>
          <p className="text-orange-500 text-lg">Back by demand, bigger in command</p>
          <p className="text-gray-700 mt-4">PACES returns this October at KPC Medical College & Hospital, Kolkata (INDIA)</p>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column: Course Details */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-blue-800 mb-4">MRCP PACES 4-Day Course</h2>
            <p className="text-gray-700 mb-2">
              <span className="font-medium">23rd - 26th October, 2025</span>
            </p>
            <p className="text-gray-700 mb-4">
              <span className="font-medium">K.P.C. Medical College & Hospital, Kolkata (INDIA)</span>
              <br />
              In Association with KPC Medical College & Farz Auxiliar Academy
            </p>

            <div className="bg-blue-200 text-blue-800 px-4 py-2 rounded-md inline-block mb-6">
              Key Highlights
            </div>

            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>1:3 Practice Ratio</li>
              <li>Practice under new PACES format</li>
              <li>70+ Real Cases Discussion with experts</li>
              <li>1:1 Mock Exam</li>
              <li>Full Day Mock Exam (New PACES format)</li>
              <li>Post-Course Mentorship Support</li>
              <li>100% Expert Guidance</li>
              <li>Individual Mock Assessment Feedback</li>
            </ul>

            <div className="mt-8 text-left">
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full transition duration-300">
                Start Your Paces Journey Now →

              </button>
            </div>
          </div>

          {/* Right Column: Get in Touch Form */}
          <div id="leadform2-section" className="bg-blue-900 text-white rounded-lg shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-center mb-2">Get in Touch</h2>
            <p className="text-center text-blue-200 mb-8">We&apos;re Here to Address Your Queries</p>

            <form className="space-y-6">
              <div>
                <label htmlFor="fullName" className="sr-only">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Full Name"
                  className="w-full px-4 py-3 rounded-md bg-white bg-opacity-10 border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-blue-200 text-white"
                />
              </div>

              <div>
                <label htmlFor="emailId" className="sr-only">Valid Email ID</label>
                <input
                  type="email"
                  id="emailId"
                  name="emailId"
                  placeholder="Valid Email ID"
                  className="w-full px-4 py-3 rounded-md bg-white bg-opacity-10 border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-blue-200 text-white"
                />
              </div>

              <div>
                <label htmlFor="country" className="sr-only">Choose Your Country</label>
                <select
                  id="country"
                  name="country"
                  value={country}
                  onChange={e => {
                    setCountry(e.target.value);
                    const selected = countries.find(c => c.name === e.target.value);
                    if (selected) setCountryCode(selected.code);
                  }}
                  className="w-full px-4 py-3 rounded-md bg-white bg-opacity-10 border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-blue-200 appearance-none"
                >
                  <option value="" disabled>Choose Your Country</option>
                  {countries.map((c) => (
                    <option key={c.code} value={c.name} className="text-gray-900">
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex">
                <span className="inline-flex items-center px-4 py-3 rounded-l-md bg-white bg-opacity-10 border border-blue-700 border-r-0 text-blue-200 font-semibold select-none">
                  {countryCode}
                </span>
                <input
                  type="text"
                  id="whatsappNumber"
                  name="whatsappNumber"
                  placeholder="Your WhatsApp Number"
                  className="w-full px-4 py-3 rounded-r-md bg-white bg-opacity-10 border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-blue-200 text-white border-l-0"
                />
              </div>

              <div>
                <label htmlFor="attendedMRCP" className="sr-only">Have you attended the MRCP PACES exam before?</label>
                <select
                  id="attendedMRCP"
                  name="attendedMRCP"
                  className="w-full px-4 py-3 rounded-md bg-blue-800 bg-opacity-10 border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-blue-200"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Have you attended the MRCP PACES exam before?
                  </option>
                  <option value="Yes" className="bg-blue-800">Yes</option>
                  <option value="No" className="bg-blue-800">No</option>
                </select>
              </div>

              <div className="pt-4 text-center">
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-12 rounded-full transition duration-300"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Course;