"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import {prodServerUrl} from "../global/server"
import CustomHead from '@/utils/CustomHead';

const ContactPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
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
    
    try {
     
      await axios.post(`${prodServerUrl}/post-messages`, formData);
      
      
      router.push(`/thank-you?type=contact&name=${encodeURIComponent(formData.name)}`);
    } catch (error) {
      setFormStatus({ 
        isSubmitting: false, 
        error: error.response?.data?.message || 'Something went wrong. Please try again.' 
      });
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <>
      <CustomHead 
        title="Contact Us | Farz Academy"
        description="Get in touch with Farz Academy for inquiries about our medical courses, student support, or any questions about MRCP and EDIC preparation. We're here to help you succeed."
        keywords="contact Farz Academy, medical education support, MRCP inquiries, EDIC inquiries, student support"
      />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 overflow-hidden">
          {/* Background with gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#022C53]/90 to-[#034380]/80 z-0"></div>
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#1ba5af]/20 rounded-full filter blur-3xl z-0"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#022C53]/30 rounded-full filter blur-3xl z-0"></div>
          
          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Contact Us
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-24 h-1 bg-[#1ba5af] mx-auto mb-8"
            ></motion.div>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl text-gray-100 max-w-3xl mx-auto"
            >
              Have questions about our courses or need assistance? We&apos;re here to help. 
              Reach out to us and our team will get back to you as soon as possible.
            </motion.p>
          </div>
        </section>

        {/* Contact Information and Form Section */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="bg-gradient-to-r from-[#022C53] to-[#034380] p-8 text-white">
                  <h2 className="text-2xl md:text-3xl font-bold mb-6">Get In Touch</h2>
                  <p className="text-gray-200 mb-8">
                    We&apos;d love to hear from you. Please fill out the form or contact us directly using the information below.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="bg-white/10 p-3 rounded-full mr-4">
                        <FaMapMarkerAlt className="text-[#1ba5af]" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Our Location</h3>
                        <p className="text-gray-200">
                          Farz Auxiliar Academy Private Limited<br />
                          19A, Dr Suresh Sarkar Road, Ground Floor,<br />
                          Entally Post Office, Kolkata, West Bengal, India
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-white/10 p-3 rounded-full mr-4">
                        <FaPhoneAlt className="text-[#1ba5af]" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Phone Number</h3>
                        <p className="text-gray-200">
                          +91 7596036799 / +91 7596036792
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-white/10 p-3 rounded-full mr-4">
                        <FaEnvelope className="text-[#1ba5af]" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">Email Address</h3>
                        <p className="text-gray-200">
                          info@farzacademy.com
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-10">
                    <h3 className="font-bold text-lg mb-4">Follow Us</h3>
                    <div className="flex space-x-4">
                      <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-[#1ba5af] transition-colors duration-300">
                        <FaFacebookF className="text-white" />
                      </a>
                      <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-[#1ba5af] transition-colors duration-300">
                        <FaTwitter className="text-white" />
                      </a>
                      <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-[#1ba5af] transition-colors duration-300">
                        <FaInstagram className="text-white" />
                      </a>
                      <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-[#1ba5af] transition-colors duration-300">
                        <FaLinkedinIn className="text-white" />
                      </a>
                      <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-[#1ba5af] transition-colors duration-300">
                        <FaYoutube className="text-white" />
                      </a>
                    </div>
                  </div>
                </div>
                
                {/* Map */}
                <div className="h-[300px] relative">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.3880403430365!2d88.36962!3d22.5644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02765f8232e695%3A0xb7c95eaae42bbd9!2sDr%20Suresh%20Sarkar%20Rd%2C%20Entally%2C%20Kolkata%2C%20West%20Bengal%20700014!5e0!3m2!1sen!2sin!4v1656594807340!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                  ></iframe>
                </div>
              </motion.div>
              
              {/* Contact Form */}
              <motion.div 
              id="contact-form"
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                className="bg-white rounded-xl shadow-lg p-8 md:p-10"
              >
                <h2 className="text-2xl md:text-3xl font-bold text-[#022C53] mb-6">Send Us a Message</h2>
                <p className="text-gray-600 mb-8">
                  Fill out the form below and we&apos;ll get back to you as soon as possible.
                </p>
                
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
                      rows="5"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent transition-all duration-300"
                      placeholder="Enter your message"
                    ></textarea>
                  </div>
                  
                  {formStatus.error && (
                    <div className="bg-red-50 text-red-700 p-4 rounded-lg">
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
                        'Send Message'
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-[#022C53] mb-4"
              >
                Frequently Asked Questions
              </motion.h2>
              <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="w-24 h-1 bg-[#1ba5af] mx-auto mb-8"
              ></motion.div>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Find answers to commonly asked questions about our courses, enrollment process, and more.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {[
                {
                  question: "How do I enroll in a course?",
                  answer: "To enroll in a course, simply navigate to our 'Popular Courses' section, select the course you're interested in, and click on the 'Enroll Now' button. Follow the instructions to complete your registration and payment."
                },
                {
                  question: "What payment methods do you accept?",
                  answer: "We accept various payment methods including credit/debit cards, net banking, UPI, and PayPal. All transactions are secure and encrypted for your safety."
                },
                {
                  question: "Can I access the course materials after completion?",
                  answer: "Yes, once enrolled, you will have lifetime access to the course materials, allowing you to revisit the content whenever needed for refresher purposes."
                },
                {
                  question: "Do you offer any scholarships or discounts?",
                  answer: "We occasionally offer scholarships and discounts for our courses. Please contact our support team or subscribe to our newsletter to stay updated on any promotional offers."
                },
                {
                  question: "How can I get help if I have questions during the course?",
                  answer: "We provide comprehensive support throughout your learning journey. You can ask questions in the course forum, participate in live doubt-clearing sessions, or contact our support team directly."
                },
                {
                  question: "Are the courses self-paced or scheduled?",
                  answer: "Most of our courses are self-paced, allowing you to learn at your convenience. However, some courses include scheduled live sessions and assessments to enhance your learning experience."
                }
              ].map((faq, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
                >
                  <h3 className="text-xl font-bold text-[#022C53] mb-3">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
            
            {/*<div className="text-center mt-12">
              <p className="text-gray-600 mb-6">
                Still have questions? Feel free to reach out to us directly.
              </p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#022C53] hover:bg-[#01203d] text-white px-8 py-3 rounded-lg font-medium transition-colors duration-300"
              >
                Contact Support
              </motion.button>
            </div>*/}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-gradient-to-r from-[#022C53] to-[#034380] rounded-2xl overflow-hidden shadow-xl">
              <div className="relative p-12 md:p-16">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#1ba5af]/20 rounded-full filter blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full filter blur-3xl"></div>
                
                <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-6"
                  >
                    Ready to Start Your Medical Journey?
                  </motion.h2>
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-gray-200 mb-8 text-lg"
                  >
                    Join Farz Academy today and take the first step towards achieving your professional goals. 
                    Our expert faculty and comprehensive courses will prepare you for success in MRCP and EDIC examinations.
                  </motion.p>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-4"
                  >
                    <Link href="/courses">
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="bg-[#1ba5af] hover:bg-[#17969f] text-white px-8 py-3 rounded-lg font-medium transition-colors duration-300"
  >
    Explore Our Courses
  </motion.button>
</Link><motion.button 
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
  className="bg-white text-[#022C53] px-8 py-3 rounded-lg font-medium transition-colors duration-300"
>
  Request a Callback
</motion.button>

                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ContactPage;