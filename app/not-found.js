"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaHome, FaSearch, FaArrowLeft, FaGraduationCap } from 'react-icons/fa';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-4xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-[#022C53] to-[#1ba5af] p-6 text-white text-center">
            <h1 className="text-4xl md:text-6xl font-bold">404</h1>
            <p className="text-xl mt-2">Page Not Found</p>
          </div>
          
          <div className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Left side - Image or Icon */}
              <div className="w-full md:w-1/2 flex justify-center">
                <motion.div
                  initial={{ rotate: -5 }}
                  animate={{ rotate: 5 }}
                  transition={{ 
                    repeat: Infinity, 
                    repeatType: "reverse", 
                    duration: 2 
                  }}
                  className="text-center"
                >
                  {/* Using a fallback to FaGraduationCap icon if image fails */}
                  <div className="relative">
                    <div className="text-[#1ba5af] text-9xl">
                      <FaGraduationCap />
                    </div>
                    <div className="mt-4 text-[#022C53] font-bold text-xl">
                      Farz Academy
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Right side - Content */}
              <div className="w-full md:w-1/2 text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold text-[#022C53] mb-4">
                  Oops! We can&apos;t find that page
                </h2>
                <p className="text-gray-600 mb-6">
                  The page you are looking for might have been removed, had its name changed, 
                  or is temporarily unavailable.
                </p>
                
                <div className="space-y-4">
                  <button 
                    onClick={() => window.history.back()} 
                    className="flex items-center justify-center md:justify-start text-[#1ba5af] hover:text-[#022C53] transition-colors"
                  >
                    <FaArrowLeft className="mr-2" />
                    <span>Go back to previous page</span>
                  </button>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link 
                      href="/" 
                      className="bg-[#022C53] hover:bg-[#034380] text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 flex items-center justify-center"
                    >
                      <FaHome className="mr-2" />
                      Back to Home
                    </Link>
                    
                    <Link 
                      href="/courses" 
                      className="bg-[#1ba5af] hover:bg-[#17969f] text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 flex items-center justify-center"
                    >
                      <FaSearch className="mr-2" />
                      Browse Courses
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Additional helpful links */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-[#022C53] mb-4 text-center">
                You might be looking for:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <Link 
                  href="/courses" 
                  className="bg-gray-50 hover:bg-gray-100 p-4 rounded-lg transition-colors"
                >
                  <span className="text-[#1ba5af] font-medium">Courses</span>
                </Link>
                <Link 
                  href="/faculty" 
                  className="bg-gray-50 hover:bg-gray-100 p-4 rounded-lg transition-colors"
                >
                  <span className="text-[#1ba5af] font-medium">Faculty</span>
                </Link>
                <Link 
                  href="/about" 
                  className="bg-gray-50 hover:bg-gray-100 p-4 rounded-lg transition-colors"
                >
                  <span className="text-[#1ba5af] font-medium">About Us</span>
                </Link>
                <Link 
                  href="/contact" 
                  className="bg-gray-50 hover:bg-gray-100 p-4 rounded-lg transition-colors"
                >
                  <span className="text-[#1ba5af] font-medium">Contact</span>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
} 