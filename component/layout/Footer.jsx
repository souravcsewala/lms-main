"use client";

import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin, FaPinterest, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaRobot } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import CustomChatButton from "../CustomChatButton";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-gradient-to-b from-[#13181C] to-[#0A0D10] text-white relative">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#022C53] via-[#1ba5af] to-[#022C53]"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#1ba5af]"></div>
        <div className="absolute bottom-40 -left-20 w-80 h-80 rounded-full bg-[#022C53]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 pb-12 px-6 relative z-10">
        {/* Logo and Description (Internal Link to Home) */}
        <div className="md:pr-8">
          <Link href="/" className="flex items-center space-x-2 cursor-pointer">
            <img src="/logo.webp" alt="Farz Academy Logo" className="h-25 w-auto" />
          </Link>
          <p className="text-gray-300 text-left pt-6 leading-relaxed">
            FARZ Academy is a renounced academy with active interest in spreading knowledge, 
            research, education and training in all allied fields of medicine.
          </p>
          
          {/* Social Media Icons (External Links) - Moved from contact section */}
          <div className="flex space-x-4 mt-8">
            <a href="https://www.facebook.com/farzacademy" target="_blank" rel="noopener noreferrer" className="bg-[#1E242C] p-2 rounded-full hover:bg-[#1ba5af] transition-colors duration-300">
              <FaFacebook className="text-xl text-white" />
            </a>
            <a href="https://www.youtube.com/@farzauxiliaracademy" target="_blank" rel="noopener noreferrer" className="bg-[#1E242C] p-2 rounded-full hover:bg-[#1ba5af] transition-colors duration-300">
              <FaYoutube className="text-xl text-white" />
            </a>
            {/* <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-[#1E242C] p-2 rounded-full hover:bg-[#1ba5af] transition-colors duration-300">
              <FaInstagram className="text-xl text-white" />
            </a> */}
            <a href="https://www.linkedin.com/company/farz-auxiliar-academy/" target="_blank" rel="noopener noreferrer" className="bg-[#1E242C] p-2 rounded-full hover:bg-[#1ba5af] transition-colors duration-300">
              <FaLinkedin className="text-xl text-white" />
            </a>
            <a href="https://pinterest.com/farzacademy/" target="_blank" rel="noopener noreferrer" className="bg-[#1E242C] p-2 rounded-full hover:bg-[#1ba5af] transition-colors duration-300">
              <FaPinterest className="text-xl text-white" />
            </a>
          </div>
        </div>

        {/* Company Links (Internal) */}
        <div>
          <h3 className="text-lg font-bold mb-6 text-white relative inline-block">
            Company
            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#1ba5af]"></span>
          </h3>
          <ul className="space-y-3">
            <li>
              <Link href="/about" className="text-gray-300 hover:text-[#1ba5af] transition-colors duration-300 flex items-center">
                <span className="mr-2">›</span>
                About Us
              </Link>
            </li>
            <li>
              <Link href="/help/faqs" className="text-gray-300 hover:text-[#1ba5af] transition-colors duration-300 flex items-center">
                <span className="mr-2">›</span>
                FAQs
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-gray-300 hover:text-[#1ba5af] transition-colors duration-300 flex items-center">
                <span className="mr-2">›</span>
                Blogs
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-gray-300 hover:text-[#1ba5af] transition-colors duration-300 flex items-center">
                <span className="mr-2">›</span>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Useful Links (External) */}
        {/* <div>
          <h3 className="text-lg font-bold mb-6 text-white relative inline-block">
            Useful Links
            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#1ba5af]"></span>
          </h3>
          <ul className="space-y-3">
            <li>
              <a href="/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#1ba5af] transition-colors duration-300 flex items-center">
                <span className="mr-2">›</span>
                MRCP UK
              </a>
            </li>
            <li>
              <a href="/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#1ba5af] transition-colors duration-300 flex items-center">
                <span className="mr-2">›</span>
                Pay with PayPal
              </a>
            </li>
            <li>
              <a href="/brochures/mrcp.pdf" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#1ba5af] transition-colors duration-300 flex items-center">
                <span className="mr-2">›</span>
                MRCP E-Brochure
              </a>
            </li>
            <li>
              <a href="/brochures/edic.pdf" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#1ba5af] transition-colors duration-300 flex items-center">
                <span className="mr-2">›</span>
                EDIC E-Brochure
              </a>
            </li>
          </ul>
        </div> */}

        {/* Contact Section (External Links) */}
        <div>
          <h3 className="text-lg font-bold mb-6 text-white relative inline-block">
            Contact Us
            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#1ba5af]"></span>
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-start">
              <FaMapMarkerAlt className="text-[#1ba5af] text-xl mt-1 mr-3 flex-shrink-0" />
              <p className="text-gray-300">
                Farz Auxiliar Academy Private Limited<br />
                19A, Dr Suresh Sarkar Road, Ground Floor, Entally Post Office, Kolkata, West Bengal, India
              </p>
            </div>
            
            <div className="flex items-center">
              <FaPhoneAlt className="text-[#1ba5af] text-lg mr-3 flex-shrink-0" />
              <p className="text-gray-300">
                <a href="tel:+917596036799" className="hover:text-[#1ba5af] transition-colors duration-300">+91 7596036799</a> / 
                <a href="tel:+917596036792" className="hover:text-[#1ba5af] transition-colors duration-300"> +91 7596036792</a>
              </p>
            </div>
            
            <div className="flex items-center">
              <FaEnvelope className="text-[#1ba5af] text-lg mr-3 flex-shrink-0" />
              <a href="mailto:info@farzacademy.com" className="text-gray-300 hover:text-[#1ba5af] transition-colors duration-300">
                info@farzacademy.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <div className="flex justify-center py-6">
        <button
          onClick={scrollToTop}
          className="bg-[#1ba5af] hover:bg-[#158f98] text-white p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
          aria-label="Back to top"
        >
          <IoIosArrowUp size={24} />
        </button>
      </div>

      {/* Copyright */}
      <div className="bg-[#0A0D10] border-t border-gray-800 text-center w-full text-gray-400 py-6 px-4">
        <div className="max-w-7xl mx-auto">
          &copy; {new Date().getFullYear()} FARZ AUXILIAR ACADEMY PRIVATE LIMITED. All Rights Reserved.
        </div>
      </div>

      {/* Sticky Buttons */}
      <div className="fixed bottom-5 right-5 flex flex-col gap-4 z-50">
        {/* Chatbot Button */}
        <CustomChatButton />
      </div>

      {/* WhatsApp Button - Keeping the existing one */}
      <div className="fixed bottom-5 left-5 z-50">
        <a 
          href="https://wa.me/917596036799" 
          target="_blank" 
          rel="noopener noreferrer"
          className="block relative"
        >
          <span className="absolute inset-0 rounded-full animate-ping bg-green-500 opacity-25"></span>
          <IoLogoWhatsapp className="text-5xl text-green-500 bg-white rounded-full p-2 shadow-lg hover:text-green-600 relative z-10 hover:scale-110 transition-transform duration-300" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
