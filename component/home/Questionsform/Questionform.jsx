
"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaChevronDown, FaSearch } from "react-icons/fa";
import axios from "axios";
import { prodServerUrl } from "../../../app/global/server";
import { useRouter } from 'next/navigation';

const Questionform = () => {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    WpNumber: "",
    subject: "General Inquiry",
    message: "",
  });
  const [selectedCountry, setSelectedCountry] = useState({
    code: "+91",
    flag: "in",
    name: "India",
  });

  // Sample list of countries with codes and flags
  const countries = [
    { code: "+1", flag: "us", name: "United States" },
    { code: "+44", flag: "gb", name: "United Kingdom" },
    { code: "+91", flag: "in", name: "India" },
    { code: "+61", flag: "au", name: "Australia" },
    { code: "+86", flag: "cn", name: "China" },
    { code: "+49", flag: "de", name: "Germany" },
    { code: "+33", flag: "fr", name: "France" },
    { code: "+81", flag: "jp", name: "Japan" },
    { code: "+7", flag: "ru", name: "Russia" },
    { code: "+55", flag: "br", name: "Brazil" },
    { code: "+39", flag: "it", name: "Italy" },
    { code: "+34", flag: "es", name: "Spain" },
    { code: "+82", flag: "kr", name: "South Korea" },
    { code: "+1", flag: "ca", name: "Canada" },
    { code: "+52", flag: "mx", name: "Mexico" },
    { code: "+31", flag: "nl", name: "Netherlands" },
    { code: "+90", flag: "tr", name: "Turkey" },
    { code: "+966", flag: "sa", name: "Saudi Arabia" },
    { code: "+971", flag: "ae", name: "United Arab Emirates" },
    { code: "+65", flag: "sg", name: "Singapore" },
    { code: "+27", flag: "za", name: "South Africa" },
    { code: "+60", flag: "my", name: "Malaysia" },
    { code: "+66", flag: "th", name: "Thailand" },
    { code: "+62", flag: "id", name: "Indonesia" },
    { code: "+63", flag: "ph", name: "Philippines" },
    { code: "+64", flag: "nz", name: "New Zealand" },
    { code: "+92", flag: "pk", name: "Pakistan" },
    { code: "+880", flag: "bd", name: "Bangladesh" },
    { code: "+94", flag: "lk", name: "Sri Lanka" },
    { code: "+977", flag: "np", name: "Nepal" },
    { code: "+84", flag: "vn", name: "Vietnam" },
    { code: "+20", flag: "eg", name: "Egypt" },
    { code: "+234", flag: "ng", name: "Nigeria" },
    { code: "+254", flag: "ke", name: "Kenya" },
    { code: "+972", flag: "il", name: "Israel" },
    { code: "+36", flag: "hu", name: "Hungary" },
    { code: "+46", flag: "se", name: "Sweden" },
    { code: "+47", flag: "no", name: "Norway" },
    { code: "+45", flag: "dk", name: "Denmark" },
    { code: "+358", flag: "fi", name: "Finland" },
    { code: "+48", flag: "pl", name: "Poland" },
    { code: "+43", flag: "at", name: "Austria" },
    { code: "+41", flag: "ch", name: "Switzerland" },
    { code: "+32", flag: "be", name: "Belgium" },
    { code: "+351", flag: "pt", name: "Portugal" },
    { code: "+30", flag: "gr", name: "Greece" },
    { code: "+420", flag: "cz", name: "Czech Republic" },
    { code: "+353", flag: "ie", name: "Ireland" },
    { code: "+40", flag: "ro", name: "Romania" },
  ];

  // Filter countries based on search query
  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    country.code.includes(searchQuery)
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    // Close dropdown when clicking outside
    const handleClickOutside = (event) => {
      if (showCountryDropdown && !event.target.closest(".country-selector")) {
        setShowCountryDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showCountryDropdown]);

  // Handle hash navigation
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#questionform-section") {
      setTimeout(() => {
        const questionFormSection = document.getElementById("questionform-section");
        if (questionFormSection) {
          window.scrollTo({
            top: questionFormSection.offsetTop,
            behavior: "smooth",
          });
        }
      }, 500);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setShowCountryDropdown(false);
    setSearchQuery("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${prodServerUrl}/add/query`,
        {
          name: formData.name,
          email: formData.email,
          WpNumber: `${selectedCountry.code}${formData.WpNumber}`,
          subject: formData.subject,
          message: formData.message,
        }
      );
      console.log("Form submitted successfully:", response.data);
      setFormData({
        name: "",
        email: "",
        WpNumber: "",
        subject: "General Inquiry",
        message: "",
      });
      router.push(`/thank-you?type=popup&name=${encodeURIComponent(formData.name)}`);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("There was an error submitting your enquiry. Please try again.");
    }
  };

  return (
    <section
      ref={sectionRef}
      id="questionform-section"
      className="relative py-20 mb-10"
      style={{
        backgroundImage: "url('/doctors.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70 z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Reach Out with Your Questions to Farz Academy
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Got questions or need more information? Feel free to submit your query here, and our team will get back to you promptly. We're here to help you on your journey to medical excellence!
          </p>
        </motion.div>

        {/* Form with enhanced background */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-4xl mx-auto relative"
        >
          {/* Decorative elements */}
          <div className="absolute -top-4 -left-4 w-20 h-20 border-t-2 border-l-2 border-yellow-400/30 rounded-tl-lg"></div>
          <div className="absolute -bottom-4 -right-4 w-20 h-20 border-b-2 border-r-2 border-yellow-400/30 rounded-br-lg"></div>

          {/* Form background with gradient */}
          <div className="bg-gradient-to-br from-[#022C53]/80 via-[#034380]/85 to-[#022C53]/80 backdrop-blur-sm p-8 md:p-10 rounded-xl border border-blue-400/20 shadow-[0_0_25px_rgba(0,0,0,0.3)] relative overflow-hidden">
            {/* Subtle light effect */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-400/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-yellow-400/10 rounded-full blur-2xl"></div>

            <form onSubmit={handleSubmit} className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Name Field */}
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Full Name"
                    required
                    className="w-full bg-transparent border border-yellow-400/30 focus:border-yellow-400 text-white py-3 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400/30 placeholder:text-gray-300"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Valid Email Id"
                    required
                    className="w-full bg-transparent border border-yellow-400/30 focus:border-yellow-400 text-white py-3 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400/30 placeholder:text-gray-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* WhatsApp Field with Country Selector */}
                <div className="relative">
                  <div className="flex">
                    {/* Country Code Selector */}
                    <div className="relative country-selector">
                      <button
                        type="button"
                        onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                        className="flex items-center justify-between bg-transparent border border-yellow-400/30 border-r-0 text-white py-3 px-3 rounded-l-md focus:outline-none focus:ring-2 focus:ring-yellow-400/30 min-w-[90px]"
                      >
                        <span className="flex items-center">
                          <span className={`fi fi-${selectedCountry.flag} mr-2`}></span>
                          {selectedCountry.code}
                        </span>
                        <FaChevronDown className="ml-1 text-xs" />
                      </button>

                      {/* Country Dropdown */}
                      {showCountryDropdown && (
                        <div className="absolute top-full left-0 mt-1 w-64 max-h-60 overflow-y-auto bg-gray-800 border border-yellow-400/30 rounded-md shadow-lg z-50">
                          <div className="p-2 sticky top-0 bg-gray-800 border-b border-gray-700">
                            <div className="relative">
                              <input
                                type="text"
                                placeholder="Search countries..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-gray-700 border border-gray-600 text-white py-2 pl-8 pr-3 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400/30 placeholder:text-gray-400 text-sm"
                                onClick={(e) => e.stopPropagation()}
                              />
                              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs" />
                            </div>
                          </div>
                          <ul className="py-1">
                            {filteredCountries.length > 0 ? (
                              filteredCountries.map((country) => (
                                <li key={`${country.flag}-${country.code}`}>
                                  <button
                                    type="button"
                                    onClick={() => handleCountrySelect(country)}
                                    className="flex items-center w-full px-4 py-2 text-left text-white hover:bg-gray-700"
                                  >
                                    <span className={`fi fi-${country.flag} mr-2`}></span>
                                    <span className="mr-2">{country.code}</span>
                                    <span className="text-gray-400 text-sm truncate">{country.name}</span>
                                  </button>
                                </li>
                              ))
                            ) : (
                              <li className="px-4 py-3 text-center text-gray-400">No countries found</li>
                            )}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* WhatsApp Number Input */}
                    <input
                      type="tel"
                      name="WpNumber"
                      value={formData.WpNumber}
                      onChange={handleChange}
                      placeholder="WhatsApp Number"
                      required
                      className="flex-1 bg-transparent border border-yellow-400/30 text-white py-3 px-4 rounded-r-md focus:outline-none focus:ring-2 focus:ring-yellow-400/30 placeholder:text-gray-300"
                    />
                  </div>
                </div>

                {/* Subject Field */}
                <div>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-transparent border border-yellow-400/30 focus:border-yellow-400 text-white py-3 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400/30 placeholder:text-gray-300"
                  >
                    <option className="text-black" value="Know More about Free Courses">Know More about Free Courses</option>
                    <option className="text-black" value="General Inquiry">General Inquiry</option>
                    <option className="text-black" value="Admission Process">Admission Process</option>
                    <option className="text-black" value="Course Details">Course Details</option>
                    <option className="text-black" value="Others">Others</option>
                  </select>
                </div>
              </div>

              {/* Message Field */}
              <div className="mb-6">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows="4"
                  className="w-full bg-transparent border border-yellow-400/30 focus:border-yellow-400 text-white py-3 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400/30 placeholder:text-gray-300"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="text-center mt-8">
                <button
                  type="submit"
                  className="group relative overflow-hidden px-10 py-4 rounded-md bg-[#1ba5af] hover:bg-[#17969f] text-white font-medium shadow-lg transition-all duration-300"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    Submit Enquiry
                  </span>
                  <span className="absolute inset-0 h-full w-full bg-white/10 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500"></span>
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Questionform;
