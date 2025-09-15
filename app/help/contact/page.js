"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaWhatsapp, FaQuestionCircle, FaHeadset, FaBook, FaGraduationCap, FaUserShield } from 'react-icons/fa';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const HelpContactPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    helpType: 'general'
  });
  
  const [formStatus, setFormStatus] = useState({
    isSubmitting: false,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ isSubmitting: true, error: null });
    
    // Simulate form submission
    try {
      // In a real application, you would send the form data to your backend here
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Redirect to thank you page
      router.push(`/thank-you?type=contact&name=${encodeURIComponent(formData.name)}`);
    } catch (error) {
      setFormStatus({ isSubmitting: false, error: 'Something went wrong. Please try again.' });
    }
  };

  // Help categories with icons
  const helpCategories = [
    { id: 'general', name: 'General Inquiry', icon: <FaQuestionCircle /> },
    { id: 'technical', name: 'Technical Support', icon: <FaHeadset /> },
    { id: 'courses', name: 'Course Information', icon: <FaBook /> },
    { id: 'enrollment', name: 'Enrollment Help', icon: <FaGraduationCap /> },
    { id: 'account', name: 'Account Issues', icon: <FaUserShield /> }
  ];

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#022C53]/90 to-[#034380]/80 z-0"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#1ba5af]/20 rounded-full filter blur-3xl z-0"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#022C53]/30 rounded-full filter blur-3xl z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
            >
              Help & Support
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-white/80 max-w-3xl mx-auto"
            >
              We&apos;re here to help you with any questions or issues you may have about our courses and services.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Support Options Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-[#022C53] mb-4">How Can We Help You?</h2>
            <div className="w-24 h-1 bg-[#1ba5af] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Choose the support option that works best for you. Our team is ready to assist you with any questions or concerns.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Contact Card - Phone */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-[#022C53]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPhoneAlt className="text-2xl text-[#022C53]" />
              </div>
              <h3 className="text-xl font-bold text-[#022C53] mb-2">Call Us</h3>
              <p className="text-gray-600 mb-4">
                Speak directly with our support team during business hours.
              </p>
              <a 
                href="tel:+917596036799" 
                className="text-[#1ba5af] font-medium hover:text-[#022C53] transition-colors"
              >
                +91 7596036799
              </a>
              <p className="text-sm text-gray-500 mt-2">
                Mon-Fri: 9:00 AM - 6:00 PM IST
              </p>
            </motion.div>

            {/* Contact Card - Email */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-[#022C53]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaEnvelope className="text-2xl text-[#022C53]" />
              </div>
              <h3 className="text-xl font-bold text-[#022C53] mb-2">Email Us</h3>
              <p className="text-gray-600 mb-4">
                Send us an email and we&apos;ll respond within 24 hours.
              </p>
              <a 
                href="mailto:info@farzacademy.com" 
                className="text-[#1ba5af] font-medium hover:text-[#022C53] transition-colors"
              >
                info@farzacademy.com
              </a>
              <p className="text-sm text-gray-500 mt-2">
                For general inquiries and support
              </p>
            </motion.div>

            {/* Contact Card - WhatsApp */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-[#022C53]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaWhatsapp className="text-2xl text-[#022C53]" />
              </div>
              <h3 className="text-xl font-bold text-[#022C53] mb-2">WhatsApp</h3>
              <p className="text-gray-600 mb-4">
                Chat with us on WhatsApp for quick assistance.
              </p>
              <a 
                href="https://wa.me/917596036799" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#1ba5af] font-medium hover:text-[#022C53] transition-colors"
              >
                Message Us
              </a>
              <p className="text-sm text-gray-500 mt-2">
                Available for quick responses
              </p>
            </motion.div>

            {/* Contact Card - FAQs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-[#022C53]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaQuestionCircle className="text-2xl text-[#022C53]" />
              </div>
              <h3 className="text-xl font-bold text-[#022C53] mb-2">FAQs</h3>
              <p className="text-gray-600 mb-4">
                Find answers to commonly asked questions.
              </p>
              <Link 
                href="/help/faqs" 
                className="text-[#1ba5af] font-medium hover:text-[#022C53] transition-colors"
              >
                View FAQs
              </Link>
              <p className="text-sm text-gray-500 mt-2">
                Quick answers to common questions
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Help Request Form Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Help Topics */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h2 className="text-3xl font-bold text-[#022C53] mb-6">Help Topics</h2>
              <div className="w-20 h-1 bg-[#1ba5af] mb-8"></div>
              
              <div className="bg-white rounded-xl shadow-md p-8">
                <h3 className="text-xl font-bold text-[#022C53] mb-6">Common Help Categories</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#022C53]/10 rounded-full flex items-center justify-center mr-4">
                      <FaBook className="text-[#022C53]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">Course Information</h4>
                      <p className="text-gray-600">
                        Get help with course content, materials, and curriculum details.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#022C53]/10 rounded-full flex items-center justify-center mr-4">
                      <FaGraduationCap className="text-[#022C53]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">Enrollment Assistance</h4>
                      <p className="text-gray-600">
                        Help with registration, course enrollment, and account setup.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#022C53]/10 rounded-full flex items-center justify-center mr-4">
                      <FaHeadset className="text-[#022C53]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">Technical Support</h4>
                      <p className="text-gray-600">
                        Assistance with platform access, video playback, and technical issues.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#022C53]/10 rounded-full flex items-center justify-center mr-4">
                      <FaUserShield className="text-[#022C53]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">Account & Billing</h4>
                      <p className="text-gray-600">
                        Help with payments, refunds, and account management.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <p className="text-gray-600 mb-4">
                    Can&apos;t find what you&apos;re looking for? Check our comprehensive FAQ section.
                  </p>
                  <Link 
                    href="/help/faqs" 
                    className="inline-flex items-center text-[#1ba5af] font-medium hover:text-[#022C53] transition-colors"
                  >
                    <FaQuestionCircle className="mr-2" />
                    Browse Frequently Asked Questions
                  </Link>
                </div>
              </div>
            </motion.div>
            
            {/* Contact Form */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h2 className="text-3xl font-bold text-[#022C53] mb-6">Send Us a Message</h2>
              <div className="w-20 h-1 bg-[#1ba5af] mb-8"></div>
              
              <div className="bg-white rounded-xl shadow-md p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent transition-all duration-300"
                        placeholder="Enter your name"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent transition-all duration-300"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent transition-all duration-300"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="helpType" className="block text-gray-700 font-medium mb-2">
                        Help Category <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="helpType"
                        name="helpType"
                        value={formData.helpType}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent transition-all duration-300"
                      >
                        {helpCategories.map(category => (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-gray-700 font-medium mb-2">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent transition-all duration-300"
                      placeholder="Enter subject"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                      Your Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent transition-all duration-300"
                      placeholder="Please describe your issue or question in detail"
                    ></textarea>
                  </div>
                  
                  {formStatus.error && (
                    <div className="p-4 bg-red-50 text-red-600 rounded-lg">
                      {formStatus.error}
                    </div>
                  )}
                  
                  <div>
                    <button
                      type="submit"
                      disabled={formStatus.isSubmitting}
                      className={`w-full bg-gradient-to-r from-[#022C53] to-[#1ba5af] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 ${
                        formStatus.isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-lg hover:-translate-y-1'
                      }`}
                    >
                      {formStatus.isSubmitting ? (
                        <span className="flex items-center justify-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        'Submit Request'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Location & Hours Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-[#022C53] mb-4">Our Location & Hours</h2>
            <div className="w-24 h-1 bg-[#1ba5af] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Visit our office or contact us during business hours for in-person assistance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Map */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md overflow-hidden h-[400px]"
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.3880403430365!2d88.36962!3d22.5644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02765f8232e695%3A0xb7c95eaae42bbd9!2sDr%20Suresh%20Sarkar%20Rd%2C%20Entally%2C%20Kolkata%2C%20West%20Bengal%20700014!5e0!3m2!1sen!2sin!4v1656594807340!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>
            </motion.div>
            
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md p-8"
            >
              <h3 className="text-2xl font-bold text-[#022C53] mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#022C53]/10 rounded-full flex items-center justify-center mr-4">
                    <FaMapMarkerAlt className="text-[#022C53]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Address</h4>
                    <p className="text-gray-600">
                      Dr. Suresh Sarkar Road, Entally<br />
                      Kolkata, West Bengal 700014<br />
                      India
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#022C53]/10 rounded-full flex items-center justify-center mr-4">
                    <FaPhoneAlt className="text-[#022C53]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Phone</h4>
                    <p className="text-gray-600">
                      <a href="tel:+917596036799" className="hover:text-[#1ba5af] transition-colors">
                        +91 7596036799
                      </a>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#022C53]/10 rounded-full flex items-center justify-center mr-4">
                    <FaEnvelope className="text-[#022C53]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Email</h4>
                    <p className="text-gray-600">
                      <a href="mailto:info@farzacademy.com" className="hover:text-[#1ba5af] transition-colors">
                        info@farzacademy.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-bold text-gray-800 mb-4">Business Hours</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday - Friday:</span>
                    <span className="font-medium">9:00 AM - 6:00 PM IST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Saturday:</span>
                    <span className="font-medium">10:00 AM - 4:00 PM IST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sunday:</span>
                    <span className="font-medium">Closed</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HelpContactPage; 