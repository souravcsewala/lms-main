"use client";

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaHome, FaArrowRight, FaCheckCircle, FaWhatsapp, FaEnvelope, FaPhone } from 'react-icons/fa';
import { useSearchParams } from 'next/navigation';
import CustomHead from '@/utils/CustomHead';
import { getBrochureLink } from '@/components/brochure/brochure';

// Loading component that will be shown while the main component is loading
const ThankYouLoading = () => (
  <div className="min-h-screen bg-gray-50 py-16 px-4 flex items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-[#1ba5af] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-gray-600">Loading...</p>
    </div>
  </div>
);

// Main component with search params
const ThankYouContent = () => {
  const searchParams = useSearchParams();
  const [formType, setFormType] = useState('');
  const [userName, setUserName] = useState('');
  const [hasDownloaded, setHasDownloaded] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);
  const [downloadFailed, setDownloadFailed] = useState(false);

  useEffect(() => {
    // Initialize hasDownloaded from sessionStorage only on the client
    if (typeof window !== 'undefined') {
      const downloaded = sessionStorage.getItem('brochureDownloaded') === 'true';
      setHasDownloaded(downloaded);
    }
  }, []);

  useEffect(() => {
    // Get form type and user name from URL parameters
    const type = searchParams.get('type') || 'contact';
    const name = searchParams.get('name') || '';

    setFormType(type);
    setUserName(name);

    // Scroll to top on page load
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [searchParams]);

  // Get appropriate message based on form type
  const getMessage = () => {
    switch (formType) {
      case 'brochure':
        if (downloadFailed) {
          return 'Failed to download brochure. Please try again or contact support.';
        }
        return downloadComplete 
          ? 'Your brochure has been downloaded!'
          : 'Your brochure is downloading...';
      case 'consultation':
        return 'Your consultation request has been received.';
      case 'course':
        return 'Your course inquiry has been submitted successfully.';
      case 'newsletter':
        return 'You have been subscribed to our newsletter.';
      case 'popup':
        return 'Your information has been submitted successfully.';
      default:
        return 'Your message has been sent successfully.';
    }
  };

  useEffect(() => {
    const type = searchParams.get('type');
    const course = searchParams.get('course');
    const category = searchParams.get('category');

    if (type === 'brochure' && !hasDownloaded && typeof window !== 'undefined') {
      // Trigger direct download
      console.log('📥 Initiating direct brochure download...');
      downloadBrochure(course, category);
      setHasDownloaded(true);
      sessionStorage.setItem('brochureDownloaded', 'true');
    }
  }, [searchParams, hasDownloaded]);

  const downloadBrochure = async (courseName, courseCategory) => {
    try {
      console.log('📥 Starting brochure download from thank you page...');
      console.log('📚 Course name:', courseName);
      console.log('🏷️ Course category:', courseCategory);
      
      // Use the category passed from CoursePopup if available
      let finalCategory = courseCategory || 'mrcp-part-1';
      
      // Validate the category
      const validCategories = ['mbbs', 'neetpg', 'mrcp-part-1', 'mrcp-part-2', 'mrcp-paces', 'critical-care'];
      if (!validCategories.includes(finalCategory)) {
        console.warn('⚠️ Invalid category, using default:', finalCategory);
        finalCategory = 'mrcp-part-1';
      }
      
      console.log('✅ Using category for brochure:', finalCategory);
      
      // Get brochure URL from brochure.js file
      const brochureUrl = getBrochureLink(finalCategory);
      console.log('🔗 Brochure URL:', brochureUrl);
      
      // Fetch the file as a blob
      const response = await fetch(brochureUrl);
      if (!response.ok) {
        throw new Error(`Failed to fetch brochure: ${response.statusText}`);
      }
      const blob = await response.blob();
      
      // Create a temporary URL for the blob
      const blobUrl = window.URL.createObjectURL(blob);
      
      // Create download link
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `${courseName || 'Course'}_Brochure.pdf`;
      document.body.appendChild(link);
      link.click();
      
      // Clean up
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
      
      console.log('✅ Brochure download initiated successfully!');
      
      // Update download status
      setDownloadComplete(true);
      
    } catch (error) {
      console.error('❌ Error downloading brochure:', error);
      setDownloadFailed(true);
    }
  };

  return (
    <>
      <CustomHead 
        title="Thank You | Farz Academy"
        description="Thank you for choosing Farz Academy. We appreciate your trust in us for your medical education journey."
        keywords="thank you, confirmation, medical education, Farz Academy"
      />
      <div className="min-h-screen bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#022C53] to-[#1ba5af] p-8 text-white text-center relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-10 right-10 w-32 h-32 bg-white/5 rounded-full"></div>
                <div className="absolute bottom-5 left-10 w-24 h-24 bg-white/5 rounded-full"></div>
              </div>

              <div className="relative">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="bg-white/10 backdrop-blur-sm w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <FaCheckCircle className="text-5xl text-white" />
                </motion.div>

                <h1 className="text-3xl md:text-4xl font-bold mb-4">Thank You{userName ? `, ${userName}` : ''}!</h1>
                <p className="text-xl text-white/90 max-w-2xl mx-auto">
                  {getMessage()}
                </p>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Left side - What happens next */}
                <div>
                  <h2 className="text-2xl font-bold text-[#022C53] mb-6">What Happens Next?</h2>

                  <div className="space-y-6">
                    <div className="flex">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#1ba5af]/10 flex items-center justify-center mr-4">
                        <span className="text-[#1ba5af] font-bold">1</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">Review</h3>
                        <p className="text-gray-600">
                          Our team will review your submission and prepare the information you need.
                        </p>
                      </div>
                    </div>

                    <div className="flex">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#1ba5af]/10 flex items-center justify-center mr-4">
                        <span className="text-[#1ba5af] font-bold">2</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">Contact</h3>
                        <p className="text-gray-600">
                          A member of our team will contact you within 24-48 hours to discuss your requirements.
                        </p>
                      </div>
                    </div>

                    <div className="flex">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#1ba5af]/10 flex items-center justify-center mr-4">
                        <span className="text-[#1ba5af] font-bold">3</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">Solution</h3>
                        <p className="text-gray-600">
                          We&apos;ll provide you with personalized guidance and solutions tailored to your needs.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <Link
                      href="/"
                      className="inline-flex items-center text-[#1ba5af] font-medium hover:text-[#022C53] transition-colors"
                    >
                      <FaHome className="mr-2" />
                      Return to Homepage
                    </Link>
                  </div>
                </div>

                {/* Right side - Additional information */}
                <div>
                  <h2 className="text-2xl font-bold text-[#022C53] mb-6">Explore More</h2>

                  <div className="space-y-6">
                    <Link href="/courses" className="block">
                      <div className="bg-gray-50 hover:bg-gray-100 p-6 rounded-lg transition-colors group">
                        <div className="flex justify-between items-center">
                          <h3 className="font-bold text-gray-800">Browse Our Courses</h3>
                          <FaArrowRight className="text-[#1ba5af] group-hover:translate-x-1 transition-transform" />
                        </div>
                        <p className="text-gray-600 mt-2">
                          Explore our range of medical courses designed to advance your career.
                        </p>
                      </div>
                    </Link>

                    <Link href="/faculty" className="block">
                      <div className="bg-gray-50 hover:bg-gray-100 p-6 rounded-lg transition-colors group">
                        <div className="flex justify-between items-center">
                          <h3 className="font-bold text-gray-800">Meet Our Faculty</h3>
                          <FaArrowRight className="text-[#1ba5af] group-hover:translate-x-1 transition-transform" />
                        </div>
                        <p className="text-gray-600 mt-2">
                          Learn from experienced medical professionals and specialists.
                        </p>
                      </div>
                    </Link>

                    <div className="bg-[#022C53]/5 p-6 rounded-lg">
                      <h3 className="font-bold text-gray-800 mb-4">Contact Us Directly</h3>
                      <div className="space-y-3">
                        <a href="tel:+917596036799" className="flex items-center text-gray-600 hover:text-[#1ba5af] transition-colors">
                          <FaPhone className="mr-3 text-[#1ba5af]" />
                          +91 7596036799
                        </a>
                        <a href="mailto:info@farzacademy.com" className="flex items-center text-gray-600 hover:text-[#1ba5af] transition-colors">
                          <FaEnvelope className="mr-3 text-[#1ba5af]" />
                          info@farzacademy.com
                        </a>
                        <a href="https://wa.me/917596036799" target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-[#1ba5af] transition-colors">
                          <FaWhatsapp className="mr-3 text-[#1ba5af]" />
                          WhatsApp Us
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

// Wrapped with Suspense
const ThankYouPage = () => {
  return (
    <>
      <CustomHead 
        title="Thank You | Farz Academy"
        description="Thank you for choosing Farz Academy. We appreciate your trust in us for your medical education journey."
        keywords="thank you, confirmation, medical education, Farz Academy"
      />
      <Suspense fallback={<ThankYouLoading />}>
        <ThankYouContent />
      </Suspense>
    </>
  );
};

export default ThankYouPage;