'use client';

import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaChevronDown, FaSearch, FaUser, FaEnvelope, FaWhatsapp, FaGlobe, FaClipboardList } from 'react-icons/fa';

const Leadform = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    WpNumber: '',
    message: '',
    attended: '',
  });
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState({
    code: '+91',
    flag: 'in',
    name: 'India',
  });

  const countries = [
    { code: '+1', flag: 'us', name: 'United States' },
    { code: '+44', flag: 'gb', name: 'United Kingdom' },
    { code: '+91', flag: 'in', name: 'India' },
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

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalData = {
      ...formData,
      WpNumber: `${selectedCountry.code}${formData.WpNumber}`,
    };
    console.log('Submitted:', finalData);
    alert('Form submitted!');
    setFormData({
      name: '',
      email: '',
      WpNumber: '',
      message: '',
      attended: '',
    });
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setShowDropdown(false);
    setSearchQuery('');
  };

  return (
    <section id="leadform-section" 
      ref={sectionRef}
      className="relative py-20 bg-gradient-to-br from-[#f1f7ff] via-[#eaf5ff] to-[#f6fbff] overflow-hidden"
    >
      {/* Decorative Background Circles */}
      <div className="absolute -top-32 -left-20 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-40 z-0"></div>
      <div className="absolute -bottom-32 -right-20 w-72 h-72 bg-orange-100 rounded-full blur-3xl opacity-40 z-0"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-block px-4 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full mb-4 shadow-sm">
            <FaClipboardList className="inline mr-2" /> Limited Seats Available
          </div>
          <h2 className="text-4xl font-extrabold text-gray-800 mb-3 leading-tight">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">
              Join MRCP PACES Course
            </span>
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-lg">
            Hands-on Training · Clinical Simulations · UK-Trained Faculty
          </p>
        </motion.div>

        <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={isVisible ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.7, delay: 0.2 }}
  className="bg-[#002d62] text-white p-8 md:p-10 rounded-xl border border-blue-300 shadow-xl"
>
  <form onSubmit={handleSubmit} className="space-y-6">
    {/* Name and Email */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="relative">
        <FaUser className="absolute top-1/2 left-4 -translate-y-1/2 text-white/60" />
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full pl-10 bg-transparent border border-white/40 text-white py-3 px-4 rounded-md placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-400/30"
        />
      </div>
      <div className="relative">
        <FaEnvelope className="absolute top-1/2 left-4 -translate-y-1/2 text-white/60" />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full pl-10 bg-transparent border border-white/40 text-white py-3 px-4 rounded-md placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-400/30"
        />
      </div>
    </div>

    {/* WhatsApp Number */}
    <div className="flex">
      <div className="relative country-selector">
        <button
          type="button"
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center justify-between bg-transparent border border-white/40 border-r-0 text-white py-3 px-3 rounded-l-md min-w-[90px]"
        >
          <span className="flex items-center">
            <span className={`fi fi-${selectedCountry.flag} mr-2`}></span>
            {selectedCountry.code}
          </span>
          <FaChevronDown className="ml-1 text-xs" />
        </button>

        {showDropdown && (
          <div className="absolute top-full left-0 mt-1 w-64 max-h-60 overflow-y-auto bg-[#003b84] border border-white/40 rounded-md z-50">
            <div className="p-2 sticky top-0 bg-[#003b84] border-b border-white/20">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search countries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#004a9f] border text-white py-2 pl-8 pr-3 rounded-md placeholder:text-white/60 text-sm"
                />
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 text-xs" />
              </div>
            </div>
            <ul className="py-1">
              {filteredCountries.map((country) => (
                <li key={country.code}>
                  <button
                    type="button"
                    onClick={() => handleCountrySelect(country)}
                    className="flex items-center w-full px-4 py-2 text-left text-white hover:bg-blue-600/30 text-sm"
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
      <div className="relative flex-1">
        <FaWhatsapp className="absolute top-1/2 left-4 -translate-y-1/2 text-green-400" />
        <input
          type="tel"
          name="WpNumber"
          value={formData.WpNumber}
          onChange={handleChange}
          placeholder="WhatsApp Number"
          required
          className="w-full pl-10 bg-transparent border border-white/40 text-white py-3 px-4 rounded-r-md placeholder:text-white/60"
        />
      </div>
    </div>

    {/* Message */}
    <textarea
      name="message"
      placeholder="Your Message"
      value={formData.message}
      onChange={handleChange}
      rows="4"
      className="w-full bg-transparent border border-white/40 text-white py-3 px-4 rounded-md placeholder:text-white/60"
    />

    {/* Attended Dropdown */}
    <select
      name="attended"
      value={formData.attended}
      onChange={handleChange}
      required
      className="w-full bg-blue-200 border border-white/40 text-black py-3 px-4 rounded-md placeholder:text-white/60"
    >
      <option value="" disabled>
        Have you attended the MRCP PACES exam before?
      </option>
      <option value="Yes">Yes</option>
      <option value="No">No</option>
    </select>

    {/* Submit Button */}
    <div className="text-center">
      <button
        type="submit"
        className="group relative overflow-hidden px-10 py-4 rounded-md bg-orange-500 text-white font-semibold shadow-md hover:scale-105 transition-all duration-300"
      >
        <span className="relative z-10">Get Your Brochure Now</span>
        <span className="absolute inset-0 bg-white/10 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></span>
      </button>
    </div>
  </form>
</motion.div>

      </div>
    </section>
  );
};

export default Leadform;
