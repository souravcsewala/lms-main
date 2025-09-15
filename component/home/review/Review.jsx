"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { FaStar, FaQuoteLeft, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import {prodServerUrl} from "../../../app/global/server"

const Review = () => {
  const [currentReview, setCurrentReview] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [direction, setDirection] = useState(0);
  const [reviews, setReviews] = useState([]);

    const sectionRef = useRef(null);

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

  
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await axios.get(`${prodServerUrl}/get/testinominal`);
          console.log(response)
        setReviews(response.data.testimonials
); 
      } catch (error) {
        console.error('Error fetching testimonials:', error);
      }
    };
    fetchTestimonials();
  }, []);

  // Auto-scroll functionality
  useEffect(() => {
    const interval = setInterval(() => {
      nextReview();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentReview, reviews.length]);

  const nextReview = () => {
    setDirection(1);
    setCurrentReview((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const prevReview = () => {
    setDirection(-1);
    setCurrentReview((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  // Animation variants
  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  };

  // Render stars based on rating
  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <FaStar key={i} className={`${i < rating ? 'text-yellow-400' : 'text-gray-300'} text-xl`} />
    ));
  };

  return (
    <section className="bg-white mb-10 py-10 px-2 sm:px-4 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#022C53] mb-4">What Our Students Say</h2>
          <div className="w-24 h-1 bg-[#1ba5af] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from our successful students who have transformed their medical careers with our courses.
            Their experiences speak volumes about our commitment to excellence.
          </p>
        </div>

        {/* Reviews Carousel */}
        <div className="relative bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-4 sm:p-8 md:p-12 shadow-lg overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-blue-100 rounded-full opacity-50 transform translate-x-20 -translate-y-20"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-teal-100 rounded-full opacity-50 transform -translate-x-20 translate-y-20"></div>
          
          {/* Quote Icon */}
          <div className="absolute top-4 left-4 sm:top-8 sm:left-8 text-blue-200">
            <FaQuoteLeft size={40} className="sm:hidden" />
            <FaQuoteLeft size={60} className="hidden sm:block" />
          </div>

          {/* Fixed height container */}
          <div className="relative z-10 min-h-[340px] sm:min-h-[300px] md:min-h-[250px] flex flex-col">
            {reviews.length > 0 ? (
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={currentReview}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ 
                    type: "spring", 
                    stiffness: 300, 
                    damping: 30,
                    duration: 0.3
                  }}
                  className="flex flex-col md:flex-row items-center gap-6 sm:gap-8 md:gap-12 w-full" // removed absolute
                >
                  {/* Reviewer Image */}
                  <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white shadow-lg flex-shrink-0">
                    {reviews[currentReview].profileimage?.url ? (
                      <Image
                        src={reviews[currentReview].profileimage.url}
                        alt={reviews[currentReview].fullName}
                        width={200}
                        height={200}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#022C53] text-white text-2xl font-bold">
                        {reviews[currentReview].fullName.charAt(0)}
                      </div>
                    )}
                  </div>

                  {/* Review Content */}
                  <div className="flex-1">
                    <div className="flex mb-3">
                      {renderStars(reviews[currentReview].ratings)}
                    </div>
                    <p className="text-gray-700 text-lg md:text-xl neum-xl italic mb-6">
                      "{reviews[currentReview].comment}"
                    </p>
                    <div>
                      <h4 className="text-[#022C53] text-xl font-bold">{reviews[currentReview].fullName}</h4>
                      <p className="text-[#1ba5af] font-medium">{reviews[currentReview].profession}</p>
                      <p className="text-gray-500 text-sm">Posted on {new Date(reviews[currentReview].createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            ) : (
              <p className="text-center text-gray-600">Loading testimonials...</p>
            )}

            {/* Navigation Buttons (desktop only) */}
            <div className="flex justify-end mt-0">
              <div className="flex flex-row absolute bottom-8 right-8 space-x-4">
                <button 
                  onClick={prevReview}
                  className="bg-white p-3 rounded-full shadow-md hover:bg-[#022C53] hover:text-white transition-colors duration-300"
                  aria-label="Previous review"
                >
                  <FaArrowLeft />
                </button>
                <button 
                  onClick={nextReview}
                  className="bg-white p-3 rounded-full shadow-md hover:bg-[#022C53] hover:text-white transition-colors duration-300"
                  aria-label="Next review"
                >
                  <FaArrowRight />
                </button>
              </div>
            </div>

            {/* Indicators (always under the review card) */}
            <div className="flex justify-center mt-4 space-x-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentReview ? 1 : -1);
                    setCurrentReview(index);
                  }}
                  className={`w-3 h-3 rounded-full ${
                    index === currentReview ? 'bg-[#1ba5af]' : 'bg-gray-300'
                  } transition-colors duration-300`}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <p className="text-gray-700 mb-6 text-lg">
            Join thousands of successful medical professionals who have advanced their careers with Farz Academy.
          </p>
          <button      onClick={scrollToQuestionForm}  className="bg-[#1ba5af] text-white px-8 py-3 cursor-pointer rounded-lg hover:bg-[#022C53] transition-colors duration-300 font-medium">
            Start Your Journey Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default Review;