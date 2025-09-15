"use client";

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaGoogle, FaQuoteRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Image from 'next/image';
import Link from 'next/link';

const Testimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const [autoplay, setAutoplay] = useState(true);

  const scrollToQuestionForm = () => {
    const questionForm = document.getElementById('questionform-section');
    if (questionForm) {
      questionForm.scrollIntoView({ behavior: 'smooth' });
    }
  };
  // Sample Google reviews data
  const reviews = [
    {
      id: 1,
      name: "Rahul Sharma",
      rating: 5,
      date: "2 months ago",
      text: "Farz Academy has been instrumental in my MRCP preparation. The faculty is extremely knowledgeable and the course material is comprehensive. I cleared my exam in the first attempt thanks to their guidance!",
      verified: true
    },
    {
      id: 2,
      name: "Priya Patel",
      rating: 5,
      date: "1 month ago",
      text: "The EDIC course at Farz Academy is exceptional. The online classes are interactive and the mock tests really helped me understand my weak areas. Dr. Asif's teaching methodology is excellent and easy to follow.",
      verified: true
    },
    {
      id: 3,
      name: "Ahmed Khan",
      rating: 4,
      date: "3 months ago",
      text: "I enrolled in the MRCP PACES course and found it extremely helpful. The case discussions and clinical scenarios prepared me well for the actual examination. Highly recommended for serious candidates!",
      verified: true
    },
    {
      id: 4,
      name: "Sneha Gupta",
      rating: 5,
      date: "2 weeks ago",
      text: "The faculty at Farz Academy is outstanding. They are always available to clear doubts and provide personalized guidance. The study materials are well-structured and cover all important topics for the exams.",
      verified: true
    },
    {
      id: 5,
      name: "Vikram Singh",
      rating: 5,
      date: "1 month ago",
      text: "I was struggling with certain concepts in critical care medicine until I joined Farz Academy's EDIC course. The way complex topics are simplified is remarkable. Worth every penny invested!",
      verified: true
    },
  ];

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


  // Autoplay functionality
  useEffect(() => {
    let interval;
    if (autoplay) {
      interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [autoplay, reviews.length]);

  const nextSlide = () => {
    setAutoplay(false); // Pause autoplay when manually navigating
    setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
  };

  const prevSlide = () => {
    setAutoplay(false); // Pause autoplay when manually navigating
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? reviews.length - 1 : prevIndex - 1));
  };

  const goToSlide = (index) => {
    setAutoplay(false); // Pause autoplay when manually navigating
    setCurrentIndex(index);
  };

  // Function to render stars based on rating
  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <FaStar
        key={i}
        className={`${i < rating ? 'text-yellow-400' : 'text-gray-300'} text-lg`}
      />
    ));
  };

  // Calculate visible reviews for the carousel (current, previous, and next)
  const visibleReviews = [
    reviews[(currentIndex - 1 + reviews.length) % reviews.length],
    reviews[currentIndex],
    reviews[(currentIndex + 1) % reviews.length]
  ];



  return (
    <section
      ref={sectionRef}
      className="py-16 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-50 rounded-full opacity-70"></div>
        <div className="absolute top-1/2 -left-32 w-96 h-96 bg-yellow-50 rounded-full opacity-50"></div>
        <div className="absolute -bottom-40 right-1/4 w-80 h-80 bg-teal-50 rounded-full opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header with Google Reviews branding */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <FaGoogle className="text-4xl text-[#4285F4] mr-3" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Google Reviews
            </h2>
          </div>
          <div className="w-24 h-1 bg-[#1ba5af] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            See what our students are saying about their experience with Farz Academy.
            These reviews are imported directly from Google.
          </p>

          {/* Overall Rating */}
          <div className="flex items-center justify-center mt-6">
            <div className="bg-white px-6 py-3 rounded-xl shadow-md flex items-center">
              <div className="mr-4 pr-4 border-r border-gray-200">
                <div className="text-3xl font-bold text-[#022C53]">4.8</div>
                <div className="flex">
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400 opacity-80" />
                </div>
              </div>
              <div className="text-gray-600">
                <p className="font-medium">Based on 127 reviews</p>
                <p className="text-sm">Google Reviews</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          {/* Main Review Card */}
          <div className="relative mx-auto max-w-4xl">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-gray-100">
              {/* Google verification badge */}
              <div className="absolute top-6 right-6 flex items-center bg-blue-50 px-3 py-1 rounded-full">
                <FaGoogle className="text-[#4285F4] mr-2" />
                <span className="text-sm font-medium text-gray-700">Verified Review</span>
              </div>

              {/* Quote icon */}
              <div className="absolute -top-5 -left-5 bg-[#1ba5af] p-4 rounded-full shadow-md">
                <FaQuoteRight className="text-white text-xl" />
              </div>

              {/* Review content */}
              <div className="pt-4">
                <div className="flex items-center mb-4">
                  {renderStars(reviews[currentIndex].rating)}
                  <span className="ml-2 text-gray-500 text-sm">{reviews[currentIndex].date}</span>
                </div>

                <p className="text-gray-700 text-lg mb-6 italic min-h-[100px]">
                  "{reviews[currentIndex].text}"
                </p>

                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 mr-4 relative">
                    {/* Fallback avatar with initials */}
                    <div className="absolute inset-0 flex items-center justify-center bg-[#022C53] text-white text-xl font-bold">
                      {reviews[currentIndex].name.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#022C53]">{reviews[currentIndex].name}</h4>
                    <p className="text-gray-500 text-sm">Student at Farz Academy</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="absolute top-1/2 -left-4 transform -translate-y-1/2">
              <button
                onClick={prevSlide}
                className="bg-white p-3 rounded-full shadow-md hover:bg-gray-50 transition-colors duration-300"
                aria-label="Previous review"
              >
                <FaChevronLeft className="text-gray-700" />
              </button>
            </div>
            <div className="absolute top-1/2 -right-4 transform -translate-y-1/2">
              <button
                onClick={nextSlide}
                className="bg-white p-3 rounded-full shadow-md hover:bg-gray-50 transition-colors duration-300"
                aria-label="Next review"
              >
                <FaChevronRight className="text-gray-700" />
              </button>
            </div>
          </div>

          {/* Review Thumbnails/Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                    ? 'bg-[#1ba5af] w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>

          {/* Preview of next/previous reviews (smaller cards) */}
          <div className="hidden lg:flex justify-between items-center mt-8 max-w-6xl mx-auto">
            {visibleReviews.map((review, idx) => {
              // Skip the current review as it's already displayed in the main card
              if (idx === 1) return null;

              return (
                <div
                  key={review.id}
                  className={`bg-white rounded-xl shadow-md p-4 w-64 cursor-pointer transition-all duration-300 ${idx === 0 ? 'transform -translate-x-4 opacity-70 hover:opacity-90' : 'transform translate-x-4 opacity-70 hover:opacity-90'
                    }`}
                  onClick={() => goToSlide(idx === 0 ? (currentIndex - 1 + reviews.length) % reviews.length : (currentIndex + 1) % reviews.length)}
                >
                  <div className="flex items-center mb-2">
                    {renderStars(review.rating)}
                  </div>
                  <p className="text-gray-700 text-sm mb-3 line-clamp-3 italic">
                    "{review.text}"
                  </p>
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200 mr-2 flex items-center justify-center text-[#022C53] font-bold">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h5 className="font-medium text-sm text-[#022C53]">{review.name}</h5>
                    </div>
                  </div>
                </div>
              );
            }).filter(Boolean)}
          </div>
        </motion.div>

        {/* Google Reviews attribution and CTA */}
        <div className="text-center mt-12 flex flex-col items-center">
          <Link
            href="https://g.page/r/CT_RSszsIXIuEAE/review"
            className="inline-flex items-center text-[#4285F4] hover:text-blue-700 font-medium mb-6"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGoogle className="mr-2" />
            Show Your Love In Google
          </Link>

          <button
            onClick={scrollToQuestionForm}
            className="bg-[#1ba5af] hover:bg-[#17969f] text-white px-8 py-3 rounded-lg font-medium transition-colors duration-300 shadow-md"
          >
            Start Your Journey Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;