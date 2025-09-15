"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaUsers,
  FaClock,
  FaBook,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaCheck,
  FaPlay,
  FaUser,
  FaSearch
} from 'react-icons/fa';
import axios from 'axios';
import Link from 'next/link';
import { prodServerUrl } from "../../../app/global/server";
import { motion, AnimatePresence } from 'framer-motion';

const CARDS_TO_SHOW = 3;

const Featuredcourse = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [courses, setCourses] = useState([]);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [direction, setDirection] = useState(1); // 1 for next, -1 for prev
  const [touchStartX, setTouchStartX] = useState(null); // for swipe

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get(`${prodServerUrl}/course-list-fetures`, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        console.log("fetures course response", response);
        setCourses(response.data.highPrefCourses);
      } catch (error) {
        console.error('Error fetching courses:', error);
      }
    };

    fetchCourses();
  }, []);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`star-${i}`} className="text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half-star" className="text-yellow-400" />);
    }

    const remainingStars = 5 - stars.length;
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<FaRegStar key={`empty-star-${i}`} className="text-yellow-400" />);
    }

    return stars;
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(0, courses.length - CARDS_TO_SHOW) : prev - 1
    );
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) =>
      prev + CARDS_TO_SHOW >= courses.length
        ? 0
        : Math.min(prev + 1, courses.length - CARDS_TO_SHOW)
    );
  };

  const visibleCourses = courses.slice(currentIndex, currentIndex + CARDS_TO_SHOW);

  while (visibleCourses.length < CARDS_TO_SHOW && courses.length > 0) {
    visibleCourses.push(
      ...courses.slice(0, CARDS_TO_SHOW - visibleCourses.length)
    );
  }

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  // Price display helpers
  const getDisplayPrice = (course) => {
    const isPaces = course?.category === 'mrcp-paces';
    const value = isPaces ? 60000 : Number(course?.price ?? 0);
    return `₹${value}`;
  };
  
  const getDisplayActualPrice = (course) => {
    const isPaces = course?.category === 'mrcp-paces';
    const raw = isPaces ? 80000 : Number(course?.ActualPrice ?? 0);
    if (!raw) return null;
    return `₹${raw}`;
  };
  

  // Swipe handlers
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartX - touchEndX;

    if (Math.abs(diffX) > 50) { // swipe threshold
      if (diffX > 0) {
        handleNext(); // swipe left → next
      } else {
        handlePrev(); // swipe right → prev
      }
    }
    setTouchStartX(null);
  };

  return (
    <section className="bg-gray-50 mb-10 py-12 sm:py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl  mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block text-[#1ba5af] font-bold text-xs sm:text-sm tracking-wider bg-[#1ba5af]/10 px-3 sm:px-4 py-1 rounded-full mb-3 sm:mb-4">FEATURED COURSES</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#022C53] mb-3 sm:mb-4">All Courses</h2>
          <div className="w-20 sm:w-24 h-1 bg-[#1ba5af] mx-auto mb-4 sm:mb-6"></div>
        </div>

        <div className="flex flex-col items-center justify-center relative w-full">
          <div className="flex w-full items-center justify-center">
            <button
              onClick={handlePrev}
              className="z-10 bg-white rounded-full shadow p-2 sm:p-3 hover:bg-[#022C53] hover:text-white transition-colors mr-2 sm:mr-4"
              aria-label="Previous Course"
              disabled={courses.length === 0}
              style={{ alignSelf: 'center' }}
            >
              <FaChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 lg:w-[22px] lg:h-[22px]" />
            </button>

            <div
              className="relative w-full min-h-[400px] sm:min-h-[450px] md:min-h-[480px] overflow-hidden"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.35 }}
                  className="absolute top-0 left-0 w-full flex justify-center gap-2 sm:gap-4 md:gap-6 lg:gap-8"
                >
                  {visibleCourses.map((course, idx) => (
                    <div
                      key={course._id}
                      className={`bg-white rounded-xl overflow-hidden shadow-lg flex flex-col w-full 
                        max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl mx-0 sm:mx-1 md:mx-2 transition-transform duration-300
                        ${hoveredIdx === idx ? "shadow-2xl scale-105" : ""}
                        hover:shadow-2xl hover:scale-105 cursor-pointer
                        ${idx > 0 ? "hidden" : ""} sm:block`}
                      style={{ minHeight: "400px", maxHeight: "500px" }}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                    >
                      <Link href={`/courses/${course.courseSlug}`}>
                        <div className="relative md:h-48  bg-black overflow-hidden">
                          <Image
                            src={course.thubline}
                            alt={course.title}
                            width={400}
                            height={200}
                            className="w-full md:h-full h-[170px] md:object-fill object-fill transition-transform duration-500"
                          />
                        </div>
                      </Link>
                      <div className="p-3 sm:p-4 md:p-6 flex flex-col flex-1   justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-2 sm:mb-3">
                            <div className="flex items-center">
                              {renderStars(course.rating)}
                              <span className="text-gray-600 ml-2 text-sm sm:text-base">{course.rating}</span>
                            </div>
                            {course.preference && (
                              <span className="bg-red-500 text-white text-[10px] sm:text-xs font-bold py-1 px-2 sm:px-3 rounded-full">
                                Featured
                              </span>
                            )}
                          </div>
                          <Link href={`/courses/${course.courseSlug}`}>
                            <h3
                              className="font-bold text-[#022C53] mb-2 text-base sm:text-xl hover:text-[#1ba5af] transition-colors"
                              style={{ minHeight: "2.2rem", maxHeight: "3rem", display: "flex", alignItems: "center" }}
                            >
                              {course.title}
                            </h3>
                          </Link>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2 mb-3 sm:mb-4 mt-3 sm:mt-4">
                            <div className="flex items-center text-gray-500 text-xs sm:text-base">
                              <FaUsers className="mr-2 text-[#1ba5af]" />
                              <span>
                                {171 + (course.enrolledStudents?.length || 0)}+ Students
                              </span>
                            </div>
                            <div className="flex items-center text-gray-500 text-xs sm:text-base">
                              <FaClock className="mr-2 text-[#1ba5af]" />
                              <span>{course.duration} {course.durationType}</span>
                            </div>
                            <div className="flex items-center text-gray-500 text-xs sm:text-base">
                              <FaBook className="mr-2 text-[#1ba5af]" />
                              <span>{course.totalLessons} Lessons</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <div className="flex items-baseline space-x-2 sm:space-x-3 mt-2">
                            {getDisplayActualPrice(course) && (
                              <span className="text-[#93979a] font-semibold text-sm sm:text-lg line-through">
                                {getDisplayActualPrice(course)}
                              </span>
                            )}
                            <span className="text-[#022C53] font-bold text-base sm:text-xl">
                              {getDisplayPrice(course)}
                            </span>
                          </div>
                          <div className="flex justify-end -mt-8 md:mt-1  mb-4">
                            <Link
                              href={`/courses/${course.courseSlug}`}
                              className="bg-[#1ba5af] text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg flex items-center transition-all duration-300 hover:bg-[#022C53] group text-sm sm:text-base"
                            >
                              Explore
                              <FaArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300 w-4 h-4 sm:w-5 sm:h-5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              onClick={handleNext}
              className="z-10 bg-white rounded-full shadow p-1.5 sm:p-3 hover:bg-[#022C53] hover:text-white transition-colors ml-1 sm:ml-4"
              aria-label="Next Course"
              disabled={courses.length === 0}
              style={{ alignSelf: 'center' }}
            >
              <FaChevronRight className="w-4 h-4 sm:w-[22px] sm:h-[22px]" />
            </button>
          </div>

          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: Math.max(1, courses.length - CARDS_TO_SHOW + 1) }).map((_, idx) => (
              <button
                key={idx}
                className={`w-3 h-3 rounded-full ${idx === currentIndex ? 'bg-[#1ba5af]' : 'bg-gray-300'} transition-colors`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to course set ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Link
            href="/courses"
            className="cursor-pointer relative inline-flex items-center justify-center px-8 py-4 overflow-hidden font-bold text-white rounded-lg group transition-transform duration-300 hover:scale-105"
          >
            <span className="absolute w-full h-full bg-gradient-to-br from-[#1ba5af] to-[#022C53] group-hover:from-[#022C53] group-hover:to-[#1ba5af] transition-all duration-500"></span>
            <span className="relative flex items-center">
              Browse All
              <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </Link>
        </div>
      </div>

            {/* MRCP PACES Course Promotion Section - Premium */}
      <section className="mt-10 bg-gradient-to-br from-[#022C53] via-[#034380] to-[#1ba5af] py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-20 relative overflow-hidden">
        {/* Premium background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-white/5 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 sm:w-60 sm:h-60 md:w-80 md:h-80 bg-[#1ba5af]/10 rounded-full transform -translate-x-1/2 translate-y-1/2"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-white/5 rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16 shadow-2xl border border-white/20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">

              {/* Left Section - Premium Content */}
              <div className="space-y-6 sm:space-y-8">
                <div>
                  <div className="inline-flex items-center bg-gradient-to-r from-[#1ba5af]/20 to-[#022C53]/20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4">
                    <span className="text-[#1ba5af] font-bold text-xs sm:text-sm tracking-wider">PREMIUM COURSE</span>
                  </div>
                  <p className="text-[#022C53] font-semibold text-xs sm:text-sm mb-2 sm:mb-3">Start Preparation With</p>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#022C53] leading-tight mb-2">
                    MRCP PACES<br />
                    <span className="bg-gradient-to-r from-[#1ba5af] to-[#022C53] bg-clip-text text-transparent">ONLINE COURSE</span>
                  </h2>
                  <div className="w-24 sm:w-28 md:w-32 h-1 bg-gradient-to-r from-[#1ba5af] to-[#022C53] rounded-full"></div>
                </div>

                <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                  <span className="font-bold text-[#022C53]">First Time in the World!</span> The Top-Rated and Most Effective PACES Course.
                  An Easy, Effective & Complete Guidelines what to do and what not to do.
                </p>

                {/* Premium Features List */}
                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-lg sm:text-xl font-bold text-[#022C53] mb-3 sm:mb-4">Features</h3>
                  {[
                    "All 5 Stations with various clinical scenarios",
                    "A comprehensive practice session with 70+ cases across different specialties",
                    "A Mock Exam on the final day simulating the PACES Exam as per the 2023 format",
                    "Expert Guidance",
                    "Interactive Q & A sessions"
                                      ].map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3 sm:space-x-4 group">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-[#1ba5af] to-[#022C53] rounded-full flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                          <FaCheck className="text-white text-xs sm:text-sm font-bold" />
                        </div>
                        <span className="text-gray-800 font-semibold text-sm sm:text-base leading-relaxed">{feature}</span>
                      </div>
                    ))}
                </div>

                {/* Premium CTA Button */}
                <div className="pt-4 sm:pt-6">
                  <Link href="/courses/mrcp-uk-paces-course">
                    <button className="w-full sm:w-auto bg-gradient-to-r from-[#1ba5af] via-[#022C53] to-[#1ba5af] hover:from-[#022C53] hover:via-[#1ba5af] hover:to-[#022C53] text-white font-bold py-3 sm:py-4 md:py-5 px-4 sm:px-5 rounded-xl transition-all duration-500 transform hover:scale-105 shadow-2xl flex items-center justify-center space-x-3 sm:space-x-4 text-sm sm:text-base md:text-lg">
                      <FaPlay className="text-lg sm:text-xl" />
                      <span>Explore MRCP PACES</span>
                      <FaArrowRight className="text-lg sm:text-xl group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </Link>
                </div>
              </div>
              {/* Right Section - Video/Image */}
              <div className="relative">
                <div className="bg-gradient-to-br from-[#022C53] to-[#034380] rounded-xl p-6 relative overflow-hidden">
                  {/* Doctor image */}
                  <div className="relative z-10 flex items-center justify-center">
                    <div className="w-64 h-64 bg-white/20 rounded-full flex items-center justify-center overflow-hidden">
                      <Image
                        src="/about.webp"
                        alt="Doctor"
                        width={256}
                        height={256}
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                  </div>

                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer">
                      <FaPlay className="text-[#1ba5af] text-2xl ml-1" />
                    </div>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute top-4 left-4 w-16 h-16 bg-[#1ba5af]/20 rounded-full"></div>
                  <div className="absolute bottom-8 left-8 w-12 h-12 bg-white/10 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* MRCP Part - 1 Course Promotion Section */}
      <section className="bg-white py-16 px-4 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 lg:p-12 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

              {/* Left Section - Video/Image */}
              <div className="relative">
                <div className="bg-gradient-to-br from-[#022C53] to-[#034380] rounded-xl p-6 relative overflow-hidden">
                  {/* Doctor image */}
                  <div className="relative z-10 flex items-center justify-center">
                    <div className="w-64 h-64 bg-white/20 rounded-full flex items-center justify-center overflow-hidden">
                      <Image
                        src="/about.webp"
                        alt="Doctor"
                        width={256}
                        height={256}
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                  </div>

                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer">
                      <FaPlay className="text-[#1ba5af] text-2xl ml-1" />
                    </div>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute top-4 left-4 w-16 h-16 bg-[#1ba5af]/20 rounded-full"></div>
                  <div className="absolute bottom-8 left-8 w-12 h-12 bg-white/10 rounded-full"></div>
                </div>
              </div>

              {/* Right Section - Content */}
              <div className="space-y-6">
                <div>
                  <p className="text-[#022C53] font-medium text-sm mb-2">Start Preparation With</p>
                  <h2 className="text-3xl lg:text-4xl font-bold text-[#022C53] leading-tight">
                    MRCP PART - 1<br />
                    <span className="text-[#1ba5af]">ONLINE COURSE</span>
                  </h2>
                </div>

                <p className="text-gray-600 leading-relaxed">
                  The Best Course for you to pass MRCP Part - 1 Exam at your 1st attempt.
                  You can start the course any time anywhere you want.
                </p>

                {/* Features List */}
                <div className="space-y-3">
                  {[
                    "38 Live Classes",
                    "6 Mega Mock Tests",
                    "1200 Questions For Practice",
                    "Two Times Revision - Total Syllabus",
                    "Individual Report Card",
                    "3754 min Topic Wise Pre-Recorded Video Lectures"
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-[#1ba5af]/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <FaCheck className="text-[#1ba5af] text-sm" />
                      </div>
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <div className="pt-4">
                  <Link
                    href={'/courses'}
                  >
                    <button className="bg-gradient-to-r from-[#1ba5af] to-[#022C53] hover:from-[#022C53] hover:to-[#1ba5af] text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-3">
                      <FaPlay className="text-lg" />
                      <span>Explore Course</span>
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MRCP PART - 2 Course Promotion Section */}
      <section className="bg-white py-16 px-4 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 lg:p-12 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

              {/* Left Section - Content */}
              <div className="space-y-6">
                <div>
                  <p className="text-[#022C53] font-medium text-sm mb-2">Start Preparation With</p>
                  <h2 className="text-3xl lg:text-4xl font-bold text-[#022C53] leading-tight">
                    MRCP PART - 2<br />
                    <span className="text-[#1ba5af]">ONLINE COURSE</span>
                  </h2>
                </div>

                <p className="text-gray-600 leading-relaxed">
                  Join our flexible MRCP Part 2 exam preparation course with
                  <span className="font-bold text-[#022C53]"> Farz Academy </span>
                  as your academic mentor, and pass the exam on your first attempt.
                  Start anytime, anywhere. Start preparing today and take your career to the next level!
                </p>

                {/* Features List */}
                <div className="space-y-3">
                  {[
                    "19 Live Interactive Session",
                    "Live Mega Mock Tests",
                    "1500 Plus Practice Questions",
                    "One Time Revision – Total Syllabus",
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-[#1ba5af]/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <FaCheck className="text-[#1ba5af] text-sm" />
                      </div>
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <div className="pt-4">
                  <Link href="/courses">
                    <button className="bg-gradient-to-r from-[#1ba5af] to-[#022C53] hover:from-[#022C53] hover:to-[#1ba5af] text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-3">
                      <FaPlay className="text-lg" />
                      <span>Explore Course</span>
                    </button>
                  </Link>
                </div>
              </div>

              {/* Right Section - Video/Image */}
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-6 relative overflow-hidden">
                  {/* Doctor image */}
                  <div className="relative z-10 flex items-center justify-center">
                    <div className="w-64 h-64 bg-white/30 rounded-full flex items-center justify-center overflow-hidden">
                      <Image
                        src="/about.webp"
                        alt="Doctor"
                        width={256}
                        height={256}
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                  </div>

                  {/* Pen mockup */}
                  <div className="absolute top-8 right-8 w-8 h-16 bg-blue-500 rounded-full shadow-lg transform rotate-12"></div>

                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer">
                      <FaPlay className="text-[#1ba5af] text-2xl ml-1" />
                    </div>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute top-4 left-4 w-16 h-16 bg-[#1ba5af]/20 rounded-full"></div>
                  <div className="absolute bottom-8 left-8 w-12 h-12 bg-white/20 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


    </section>
  );
};

export default Featuredcourse;
