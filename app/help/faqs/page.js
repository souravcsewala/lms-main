"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaChevronDown, FaChevronUp, FaQuestionCircle, FaSearch } from 'react-icons/fa';
import Link from 'next/link';

const FAQsPage = () => {
  const [activeCategory, setActiveCategory] = useState('general');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqs, setOpenFaqs] = useState({});

  // FAQ categories
  const categories = [
    { id: 'general', name: 'General Questions' },
    { id: 'courses', name: 'Courses & Curriculum' },
    { id: 'enrollment', name: 'Enrollment & Registration' },
    { id: 'payment', name: 'Payment & Fees' },
    { id: 'technical', name: 'Technical Support' },
  ];

  // FAQ data
  const faqData = {
    general: [
      {
        question: 'What is Farz Academy?',
        answer: 'Farz Academy is a premier medical education platform dedicated to helping healthcare professionals advance their careers through high-quality courses, particularly focused on MRCP and EDIC exam preparation. We offer comprehensive learning resources, expert faculty, and personalized guidance to ensure your success in medical examinations and career progression.'
      },
      {
        question: 'Who are the instructors at Farz Academy?',
        answer: 'Our instructors are experienced medical professionals, including consultants, specialists, and educators with extensive clinical and teaching experience. Many of our faculty members are MRCP and EDIC certified and have years of experience in preparing candidates for these examinations. You can learn more about our faculty on our Faculty page.'
      },
      {
        question: 'How can I contact Farz Academy for support?',
        answer: 'You can reach our support team through multiple channels: email us at info@farzacademy.com, call us at +91 7596036799, use the contact form on our website, or connect with us via WhatsApp. Our support team is available to assist you with any queries related to courses, enrollment, technical issues, or general information.'
      },
      {
        question: 'Does Farz Academy offer any free resources?',
        answer: 'Yes, Farz Academy provides several free resources including sample lectures, study guides, and practice questions. We also regularly host free webinars and Q&A sessions with our faculty. Subscribe to our newsletter or follow us on social media to stay updated on our free offerings.'
      }
    ],
    courses: [
      {
        question: 'What courses does Farz Academy offer?',
        answer: 'Farz Academy specializes in MRCP (Membership of the Royal Colleges of Physicians) and EDIC (European Diploma in Intensive Care) exam preparation courses. We offer comprehensive programs for MRCP Part 1, MRCP Part 2, MRCP PACES, and EDIC examinations. Each course is designed to cover the entire curriculum with in-depth lectures, practice questions, and clinical case discussions.'
      },
      {
        question: 'How are the courses structured?',
        answer: 'Our courses are structured in a modular format, allowing for systematic learning. Each module covers specific topics with video lectures, reading materials, practice questions, and assessments. The courses include both theoretical knowledge and practical clinical applications. You can access the course content at your own pace, and most courses include live sessions with instructors for interactive learning.'
      },
      {
        question: 'What is the duration of each course?',
        answer: 'Course durations vary depending on the program. MRCP Part 1 and Part 2 courses typically span 3-6 months, while PACES preparation may require 2-4 months of dedicated study. EDIC courses are usually 3-4 months long. However, you will have extended access to the course materials (typically 12 months) to allow for revision and self-paced learning.'
      },
      {
        question: 'Are the courses updated regularly?',
        answer: 'Yes, all our courses are regularly updated to reflect the latest examination patterns, guidelines, and medical knowledge. Our academic team continuously reviews and enhances the course content to ensure it remains current and relevant to the examinations.'
      }
    ],
    enrollment: [
      {
        question: 'How do I enroll in a course?',
        answer: "Enrolling in a Farz Academy course is simple. Browse our course catalog, select the course you're interested in, and click on the \"Enroll Now\" button. You'll be guided through the registration process, which includes creating an account (if you don't already have one) and completing the payment. Once enrolled, you'll receive immediate access to the course materials."
      },
      {
        question: 'Is there an enrollment deadline?',
        answer: 'Most of our courses have flexible enrollment, allowing you to join at any time. However, some cohort-based programs with live sessions have specific enrollment periods. Check the individual course pages for enrollment deadlines or contact our support team for the latest information.'
      },
      {
        question: 'Can I switch between courses after enrollment?',
        answer: "If you wish to switch to a different course after enrollment, please contact our support team within 7 days of your purchase. We'll assist you with the transfer, though there may be a small administrative fee depending on the courses involved. Transfers after 7 days are considered on a case-by-case basis."
      },
      {
        question: 'What are the prerequisites for enrolling in advanced courses?',
        answer: "For most advanced courses, such as MRCP Part 2 or PACES, we recommend having completed the previous levels or having equivalent knowledge. However, there are no strict prerequisites, and you can enroll based on your current knowledge level and preparation needs. If you're unsure about which course is right for you, our academic advisors can provide guidance."
      }
    ],
    payment: [
      {
        question: 'What payment methods are accepted?',
        answer: 'We accept various payment methods including credit/debit cards (Visa, MasterCard, American Express), net banking, UPI (for Indian students), and international wire transfers. All payments are processed through secure payment gateways to ensure the safety of your financial information.'
      },
      {
        question: 'Are there any installment options available?',
        answer: 'Yes, for selected courses, we offer installment payment plans that allow you to spread the cost over multiple payments. The availability of installment options varies by course and region. Please check the course details page or contact our support team to learn about installment options for your chosen course.'
      },
      {
        question: 'What is the refund policy?',
        answer: "We offer a 7-day money-back guarantee for most of our courses. If you're not satisfied with the course content, you can request a refund within 7 days of purchase, provided you haven't completed more than 20% of the course. Refund requests should be submitted through our support portal with a valid reason for the refund."
      },
      {
        question: 'Are there any discounts or scholarships available?',
        answer: 'We offer periodic discounts during special promotions and for early bird registrations. We also have group enrollment discounts for institutions or groups of students enrolling together. Limited scholarships are available for deserving candidates based on merit and need. Contact our support team for current discount offers or scholarship opportunities.'
      }
    ],
    technical: [
      {
        question: 'What are the technical requirements for accessing the courses?',
        answer: 'Our courses are accessible on most modern devices with an internet connection. We recommend using an updated browser (Chrome, Firefox, Safari, or Edge) and having a stable internet connection with a minimum speed of 2 Mbps. For the best experience, a desktop or laptop computer is recommended, though our platform is also mobile-responsive for learning on the go.'
      },
      {
        question: 'Can I download the course materials for offline study?',
        answer: 'Yes, most of our course materials, including lecture notes, study guides, and practice questions, can be downloaded for offline study. However, video lectures are generally only available for online streaming due to copyright protections. Some courses offer mobile app access with limited offline viewing capabilities.'
      },
      {
        question: 'What should I do if I encounter technical issues?',
        answer: 'If you encounter any technical issues, first try refreshing your browser or clearing your cache. If the problem persists, please contact our technical support team through the help section in your account dashboard or email support@farzacademy.com. Include details of the issue, screenshots if possible, and information about your device and browser for faster resolution.'
      },
      {
        question: 'Is my personal information secure?',
        answer: 'Yes, we take data security very seriously. All personal information is encrypted and stored securely in compliance with data protection regulations. We do not share your information with third parties without your consent. You can review our detailed privacy policy on our website for more information about how we handle your data.'
      }
    ]
  };

  // Toggle FAQ open/closed state
  const toggleFaq = (categoryId, index) => {
    setOpenFaqs(prev => ({
      ...prev,
      [`${categoryId}-${index}`]: !prev[`${categoryId}-${index}`]
    }));
  };

  // Filter FAQs based on search query
  const getFilteredFaqs = () => {
    if (!searchQuery.trim()) {
      return faqData;
    }

    const query = searchQuery.toLowerCase();
    const filtered = {};

    Object.keys(faqData).forEach(category => {
      filtered[category] = faqData[category].filter(
        faq => 
          faq.question.toLowerCase().includes(query) || 
          faq.answer.toLowerCase().includes(query)
      );
    });

    return filtered;
  };

  const filteredFaqs = getFilteredFaqs();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1 
      } 
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#022C53] to-[#034380] z-0"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#1ba5af]/20 rounded-full filter blur-3xl z-0"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#022C53]/30 rounded-full filter blur-3xl z-0"></div>
        
        {/* Decorative circles */}
        <div className="absolute top-20 left-10 w-20 h-20 border-4 border-white/10 rounded-full z-0"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 border-4 border-white/10 rounded-full z-0"></div>
        <div className="absolute top-40 right-1/4 w-12 h-12 bg-[#1ba5af]/20 rounded-full z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block mb-4 px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
            >
              <span className="text-white/90 font-medium">Find answers to your questions</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
            >
              Frequently Asked Questions
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-white/90 max-w-3xl mx-auto mb-10"
            >
              Find answers to common questions about Farz Academy, our courses, and medical exam preparation.
            </motion.p>
            
            {/* Search Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="max-w-2xl mx-auto mt-10"
            >
              <div className="relative flex">
                <input
                  type="text"
                  placeholder="Search for questions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-5 py-4 pr-12 rounded-l-lg border-2 border-white/30 bg-white/90 shadow-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-white outline-none text-gray-800 placeholder-gray-500 font-medium"
                  onKeyDown={(e) => e.key === 'Enter' && setSearchQuery(e.target.value)}
                />
                <button 
                  onClick={() => document.activeElement.blur()}
                  className="bg-[#1ba5af] hover:bg-[#1ba5af]/80 text-white px-6 rounded-r-lg flex items-center justify-center transition-colors duration-300 shadow-lg border-2 border-[#1ba5af]"
                  aria-label="Search"
                >
                  <FaSearch size={20} />
                  <span className="ml-2 font-medium hidden sm:inline">Search</span>
                </button>
              </div>
              
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <button 
                  onClick={() => setActiveCategory('general')}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/20 text-sm transition-colors duration-300"
                >
                  General Questions
                </button>
                <button 
                  onClick={() => setActiveCategory('courses')}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/20 text-sm transition-colors duration-300"
                >
                  Courses
                </button>
                <button 
                  onClick={() => setActiveCategory('enrollment')}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/20 text-sm transition-colors duration-300"
                >
                  Enrollment
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Content Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Category Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
                <h2 className="text-xl font-bold text-[#022C53] mb-6">Categories</h2>
                <nav className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                        activeCategory === category.id
                          ? 'bg-[#1ba5af]/10 text-[#1ba5af] font-medium'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </nav>
                
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h3 className="text-lg font-medium text-[#022C53] mb-4">Need More Help?</h3>
                  <p className="text-gray-600 mb-4">
                    Can&apos;t find what you&apos;re looking for? Contact our support team for assistance.
                  </p>
                  <Link 
                    href="/help/contact" 
                    className="inline-flex items-center justify-center w-full px-4 py-2 bg-[#022C53] text-white rounded-lg hover:bg-[#022C53]/90 transition-colors"
                  >
                    Contact Support
                  </Link>
                </div>
              </div>
            </div>
            
            {/* FAQ Content */}
            <div className="lg:col-span-3">
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="bg-white rounded-xl shadow-md p-6 md:p-8"
              >
                <h2 className="text-2xl font-bold text-[#022C53] mb-2">
                  {categories.find(cat => cat.id === activeCategory)?.name}
                </h2>
                <div className="w-20 h-1 bg-[#1ba5af] mb-8"></div>
                
                {filteredFaqs[activeCategory]?.length > 0 ? (
                  <div className="space-y-6">
                    {filteredFaqs[activeCategory].map((faq, index) => (
                      <motion.div 
                        key={index}
                        variants={itemVariants}
                        className="border border-gray-200 rounded-lg overflow-hidden"
                      >
                        <button
                          onClick={() => toggleFaq(activeCategory, index)}
                          className={`w-full flex justify-between items-center p-5 text-left transition-colors ${
                            openFaqs[`${activeCategory}-${index}`] 
                              ? 'bg-[#022C53] text-white' 
                              : 'bg-white text-gray-800 hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center">
                            <FaQuestionCircle className={`mr-3 ${openFaqs[`${activeCategory}-${index}`] ? 'text-[#1ba5af]' : 'text-[#1ba5af]'}`} />
                            <span className="font-medium">{faq.question}</span>
                          </div>
                          {openFaqs[`${activeCategory}-${index}`] ? <FaChevronUp /> : <FaChevronDown />}
                        </button>
                        
                        {openFaqs[`${activeCategory}-${index}`] && (
                          <div className="p-5 bg-gray-50 border-t border-gray-200">
                            <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-10">
                    <FaQuestionCircle className="mx-auto text-4xl text-gray-300 mb-4" />
                    <h3 className="text-xl font-medium text-gray-700 mb-2">No FAQs Found</h3>
                    <p className="text-gray-500">
                      {searchQuery 
                        ? `No results matching "${searchQuery}". Try a different search term.` 
                        : 'No FAQs available in this category at the moment.'}
                    </p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#022C53] to-[#1ba5af]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Still Have Questions?</h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Our support team is here to help you with any questions or concerns you may have about our courses or services.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              href="/help/contact" 
              className="px-8 py-3 bg-white text-[#022C53] font-medium rounded-lg hover:bg-gray-100 transition-colors"
            >
              Contact Us
            </Link>
            <Link 
              href="/courses" 
              className="px-8 py-3 bg-[#022C53]/30 text-white font-medium rounded-lg border border-white/30 hover:bg-[#022C53]/50 transition-colors"
            >
              Explore Courses
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FAQsPage; 