"use client";

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { FaUserMd, FaClock, FaCheckCircle, FaBook, FaGraduationCap, FaAward, FaGlobe } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Link from 'next/link';

// Animated Counter component (like milestones.jsx)
const AnimatedCounter = ({ to, suffix = '', duration = 1.2, trigger = false }) => {
  const [value, setValue] = useState(0);
  const rafRef = useRef();

  useEffect(() => {
    if (!trigger) return; // Only animate when triggered
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setValue(Math.floor(progress * to));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setValue(to);
      }
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [to, duration, trigger]);

  useEffect(() => {
    if (!trigger) setValue(0); // Reset if not triggered
  }, [trigger]);

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
};

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const [statsInView, setStatsInView] = useState(false);
  const statsRef = useRef(null);

  const scrollToQuestionForm = () => {
    const questionForm = document.getElementById('questionform-section');
    if (questionForm) {
      questionForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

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

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Observer for stats section (like milestones.jsx)
  useEffect(() => {
    if (!statsRef.current) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-12 sm:py-16 md:py-20 mb-10 overflow-hidden bg-gradient-to-b from-white to-gray-50">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-[#1ba5af]/5 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-[#022C53]/5 rounded-full transform -translate-x-1/2 translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12 md:mb-16 flex flex-col items-center"
        >
          <span className="inline-block text-[#1ba5af] font-bold text-xs sm:text-sm tracking-wider w-40 sm:w-52 mb-3 sm:mb-4 bg-[#1ba5af]/10 px-3 sm:px-4 py-1 rounded-full">ABOUT FARZ ACADEMY</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#022C53] relative inline-block">
            Excellence in Medical Education
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-[#1ba5af] mx-auto mt-3 sm:mt-4"></div>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
          {/* Image Section with animation and decorative elements */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 w-20 h-20 sm:w-32 sm:h-32 border-t-2 border-l-2 border-[#1ba5af]/30 rounded-tl-3xl z-0"></div>
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 w-20 h-20 sm:w-32 sm:h-32 border-b-2 border-r-2 border-[#022C53]/30 rounded-br-3xl z-0"></div>
            
            <div className="relative z-10 overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="dr-asif-iqbal.webp"
                alt="Doctor"
                width={700}
                height={700}
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
              
              {/* Floating badge */}
              <div className="absolute top-2 right-2 sm:right-6 bg-[#1ba5af] text-white px-2 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-bold shadow-lg">
                Director, Farz Academy
              </div>
            </div>
          </motion.div>
          
          {/* Content Section with staggered animations */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <span className="inline-block text-[#1ba5af] font-bold text-xs sm:text-sm tracking-wider bg-[#1ba5af]/10 px-3 sm:px-4 py-1 rounded-full mb-3">ESTABLISHED EXCELLENCE</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#022C53] mb-4 sm:mb-6">FARZ ACADEMY</h2>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <p className="text-gray-700 mb-4 text-base sm:text-lg leading-relaxed">
                Farz Academy is a premier medical training institute founded by 
                <strong className="text-[#022C53]"> Dr. Asif Iqbal</strong>. He is a Senior Consultant, Critical Care & ECMO Services at 
                <strong className="text-[#022C53]"> Apollo Multispeciality Hospital</strong> in Kolkata.
              </p>
              <p className="text-gray-700 mb-6 sm:mb-8 text-base sm:text-lg leading-relaxed">
                We empower healthcare professionals with cutting-edge knowledge through accredited courses, including 
                <strong className="text-[#022C53]"> EDIC</strong> (European Diploma in Intensive Care) and 
                <strong className="text-[#022C53]"> MRCP</strong> (Membership of the Royal Colleges of Physicians). Our experienced faculty and state-of-the-art facilities provide an optimal learning environment, ensuring top-quality education.
              </p>
            </motion.div>

            {/* Features Grid with improved styling */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-10"
            >
              <div className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 flex items-start space-x-4 border-l-4 border-[#1ba5af]">
                <div className="bg-[#1ba5af]/10 p-3 rounded-full">
                  <FaUserMd className="text-[#1ba5af] text-2xl" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Accredited Courses</h4>
                  <p className="text-gray-600 text-sm">Internationally recognized medical certifications</p>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 flex items-start space-x-4 border-l-4 border-[#022C53]">
                <div className="bg-[#022C53]/10 p-3 rounded-full">
                  <FaBook className="text-[#022C53] text-2xl" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Comprehensive Tests</h4>
                  <p className="text-gray-600 text-sm">Rigorous assessment and practice exams</p>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 flex items-start space-x-4 border-l-4 border-[#022C53]">
                <div className="bg-[#022C53]/10 p-3 rounded-full">
                  <FaCheckCircle className="text-[#022C53] text-2xl" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Expert Faculty</h4>
                  <p className="text-gray-600 text-sm">Learn from experienced medical professionals</p>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 flex items-start space-x-4 border-l-4 border-[#1ba5af]">
                <div className="bg-[#1ba5af]/10 p-3 rounded-full">
                  <FaGlobe className="text-[#1ba5af] text-2xl" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Global Impact</h4>
                  <p className="text-gray-600 text-sm">Advance your medical career worldwide</p>
                </div>
              </div>
            </motion.div>

            {/* CTA Button with animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="flex flex-wrap gap-4">
                <motion.button
                  onClick={scrollToQuestionForm}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer bg-gradient-to-r from-[#022C53] to-[#1ba5af] text-white px-8 py-3 rounded-lg font-medium hover:shadow-lg transition-shadow"
                >
                  Get Free Consultations →
                </motion.button>
                
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Section with improved cards and animations */}
        <motion.div 
          ref={statsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-24"
        >
          <div className="text-center mb-12">
            <span className="inline-block text-[#022C53] font-bold text-sm tracking-wider bg-[#022C53]/10 px-4 py-1 rounded-full mb-3">OUR ACHIEVEMENTS</span>
            <h2 className="text-3xl font-bold text-[#022C53]">The Numbers Speak for Themselves</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div 
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-white p-6 rounded-2xl shadow-lg border-b-4 border-red-400 transform hover:shadow-xl transition-all duration-300"
            >
              <div className="bg-red-50 w-8 h-8 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUserMd className="text-2xl md:text-5xl text-red-400" />
              </div>
              <h3 className="text-2xl md:text-4xl font-bold text-red-400 text-center">
                <AnimatedCounter to={150} suffix="+" duration={1.2} trigger={statsInView} />
              </h3>
              <p className="text-gray-700 text-center font-medium mt-2">Trained Doctors</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-white p-6 rounded-2xl shadow-lg border-b-4 border-[#88c092] transform hover:shadow-xl transition-all duration-300"
            >
              <div className="bg-green-50 w-8 h-8 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaClock className="text-2xl md:text-5xl text-[#88c092]" />
              </div>
              <h3 className="text-2xl md:text-4xl font-bold text-[#88c092] text-center">
                <AnimatedCounter to={20} suffix="+" duration={1.2} trigger={statsInView} />
              </h3>
              <p className="text-gray-700 text-center font-medium mt-2">Years Experience</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-white p-6 rounded-2xl shadow-lg border-b-4 border-[#75b2cf] transform hover:shadow-xl transition-all duration-300"
            >
              <div className="bg-blue-50 w-8 h-8 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCheckCircle className="text-2xl md:text-5xl text-[#75b2cf]" />
              </div>
              <h3 className="text-2xl md:text-4xl font-bold text-[#75b2cf] text-center">
                <AnimatedCounter to={98} suffix="%" duration={1.2} trigger={statsInView} />
              </h3>
              <p className="text-gray-700 text-center font-medium mt-2">Success Rate</p>
            </motion.div>
            
            {/* 4th card unchanged */}
            <motion.div 
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-white p-6 rounded-2xl shadow-lg border-b-4 border-[#eec15b] transform hover:shadow-xl transition-all duration-300"
            >
              <div className="bg-yellow-50 w-8 h-8 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaBook className="text-2xl md:text-5xl text-[#eec15b]" />
              </div>
              <h3 className="text-2xl md:text-4xl font-bold text-[#eec15b] text-center">24/7</h3>
              <p className="text-gray-700 text-center font-medium mt-2">Mentor Support</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
