'use client';

import { useState } from 'react';
import { FaChevronDown, FaSearch } from 'react-icons/fa';

export default function Form() {
  const handleScrollToLeadForm = () => {
    const section = document.getElementById("leadform2-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    message: '',
    attended: '',
  });

  const [selectedCountry, setSelectedCountry] = useState({
    code: '+91',
    flag: 'in',
    name: 'India',
  });

  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const countries = [
    { code: '+1', flag: 'us', name: 'United States' },
    { code: '+44', flag: 'gb', name: 'United Kingdom' },
    { code: '+91', flag: 'in', name: 'India' },
    { code: '+61', flag: 'au', name: 'Australia' },
    { code: '+971', flag: 'ae', name: 'UAE' },
    { code: '+880', flag: 'bd', name: 'Bangladesh' },
    { code: '+94', flag: 'lk', name: 'Sri Lanka' },
    { code: '+977', flag: 'np', name: 'Nepal' },
    { code: '+92', flag: 'pk', name: 'Pakistan' },
  ];

  const filteredCountries = countries.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.includes(searchQuery)
  );

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted:', {
      ...formData,
      whatsapp: `${selectedCountry.code}${formData.whatsapp}`,
    });
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setShowDropdown(false);
    setSearchQuery('');
  };

  return (
    <section className="bg-[#e9fcff] px-4 py-12 overflow-x-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Left Column */}
        <div className="pl-6 pr-6">
          <h2 className="text-2xl md:text-3xl font-bold text-black leading-snug mb-4">
            Join the Premier <br />
            <span className="text-blue-700">MRCP PACES Course</span> <br />
            at KPC Medical College
          </h2>
          <p className="text-orange-600 font-semibold mb-2">
            23–26th October 2025 | Kolkata, INDIA
          </p>
          <p className="text-gray-800 mb-4">
            Specialized 4-day hands-on training with mock exams, clinical case walkthrough & success strategies by UK-trained faculty.
          </p>
          <ul className="text-gray-700 list-disc pl-5 mb-6 space-y-1">
            <li>2,500+ Doctors Trained</li>
            <li>Real-Patient Practice Sessions</li>
            <li>Full Mock Exam Simulation</li>
            <li>Prestigious KPC Medical College, Kolkata</li>
          </ul>
          <div className="flex gap-4 flex-wrap w-full">
            <button
              onClick={handleScrollToLeadForm}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md font-semibold"
            >
              Enroll Today
            </button>
            <a
              href="tel:+917596036799"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-semibold flex items-center"
            >
              Call now
            </a>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="bg-white p-6 rounded-xl shadow-md w-full">
          <h3 className="text-xl font-bold text-center text-blue-700 mb-2">
            Start Your MRCP PACES Journey with Us
          </h3>
          <p className="text-sm text-center text-gray-600 mb-4">
            Submit this form to receive personalized course information & any other questions you might have had
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded"
            />
            <input
              type="email"
              name="email"
              placeholder="Valid Email ID"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded"
            />
            {/* WhatsApp with country code */}
            <div className="flex flex-col sm:flex-row w-full">
              <div className="relative w-full sm:w-[110px] mb-2 sm:mb-0 sm:mr-2">
                <button
                  type="button"
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center justify-between border border-gray-300 px-3 py-3 rounded w-full bg-white"
                >
                  <span className="flex items-center">
                    <span className={`fi fi-${selectedCountry.flag} mr-2`}></span>
                    {selectedCountry.code}
                  </span>
                  <FaChevronDown className="ml-1 text-sm" />
                </button>
                {showDropdown && (
                  <div className="absolute z-10 bg-white border border-gray-300 rounded shadow w-full sm:w-64 mt-1 max-h-60 overflow-y-auto">
                    <div className="p-2 border-b">
                      <div className="relative">
                        <FaSearch className="absolute left-3 top-3 text-gray-400 text-sm" />
                        <input
                          type="text"
                          placeholder="Search..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-8 pr-2 py-2 w-full border rounded bg-gray-100 text-sm"
                        />
                      </div>
                    </div>
                    <ul className="py-1">
                      {filteredCountries.map((country) => (
                        <li key={country.code}>
                          <button
                            type="button"
                            onClick={() => handleCountrySelect(country)}
                            className="flex items-center px-4 py-2 w-full hover:bg-gray-100 text-sm"
                          >
                            <span className={`fi fi-${country.flag} mr-2`}></span>
                            {country.name} ({country.code})
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <input
                type="tel"
                name="whatsapp"
                placeholder="WhatsApp Number"
                value={formData.whatsapp}
                onChange={handleChange}
                required
                className="flex-1 p-3 border border-gray-300 rounded"
              />
            </div>

            {/* Message */}
            <textarea
              name="message"
              placeholder="Your Message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded"
            />

            {/* Attended Dropdown */}
            <select
              name="attended"
              value={formData.attended}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded text-gray-700"
            >
              <option value="" disabled>
                Have you attended the MRCP PACES exam before?
              </option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-800 text-white font-semibold py-3 rounded hover:opacity-90"
            >
              Download Brochure
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
