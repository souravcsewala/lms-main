"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaStar, FaUsers, FaClock, FaChalkboardTeacher, FaSearch, FaBook } from "react-icons/fa";
import axios from "axios";
import { prodServerUrl } from "../global/server";
import CustomHead from '@/utils/CustomHead';
import Questionform from '@/component/home/Questionsform/Questionform';
import CoursePopup from '@/component/popup/CoursePopup';
import LeadPopup from '@/component/popup/LeadPopup';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function PopularCoursesPage() {
  const [filterCategory, setFilterCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [sortOption, setSortOption] = useState("featured");
  const [courses, setCourses] = useState([]);
  const [totalCourses, setTotalCourses] = useState(0);
  const [categoryCounts, setCategoryCounts] = useState({
    "All Categories": 0,
    "MRCP PACES": 0,
    "MRCP Part-1": 0,
    "MRCP Part-2": 0,
    "Critical Care (EDIC, IDCCM) Preparatory": 0,
  });
  const [error, setError] = useState(null);
  
  // Add state for CoursePopup
  const [showCoursePopup, setShowCoursePopup] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Add state for LeadPopup
  const [showLeadPopup, setShowLeadPopup] = useState(false);

  // pagination removed: show all results

  const scrollToQuestionForm = () => {
    const questionForm = document.getElementById('questionform-section');
    if (questionForm) {
      questionForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToCoursesSection = () => {
    const coursesSection = document.getElementById('courses-section');
    if (coursesSection) {
      window.scrollTo({
        top: coursesSection.offsetTop - 100,
        behavior: 'smooth',
      });
    }
  };

  const fetchCourses = useCallback(async () => {
  setIsLoaded(false);
  setError(null);
  try {
    const response = await axios.get(`${prodServerUrl}/course-list`, {
      params: {
        page: 1,
        limit: 9999,
        category: Array.isArray(filterCategory) ? filterCategory.join(",") : filterCategory,
        filter: sortOption,
        search: searchQuery,
      },
    });
    const { courses, pagination, categoryCounts } = response.data.data;
    setCourses(courses);
    setTotalCourses(pagination.totalCourses);
    setCategoryCounts(categoryCounts);
    setIsLoaded(true);
  } catch (error) {
    console.error("Error fetching courses:", error);
    setError("Failed to load courses. Please try again later.");
    setIsLoaded(true);
  }
}, [filterCategory, sortOption, searchQuery]);
 

  useEffect(() => {
    fetchCourses();
  }, [filterCategory, sortOption, searchQuery, fetchCourses]);

  // Show LeadPopup 10 seconds after page load
  useEffect(() => {
    const timerId = setTimeout(() => setShowLeadPopup(true), 10000);
    return () => clearTimeout(timerId);
  }, []);

  const handleCategoryChange = (value) => {
  if (Array.isArray(value)) {
    setFilterCategory(value);
  } else {
    setFilterCategory((prev) => (prev === value ? "all" : value));
  }
  // pagination removed: no page reset
  scrollToCoursesSection();
};

  // pagination controls removed

  return (
    <div className="min-h-screen bg-gray-50">
      <CustomHead 
        title="Medical Courses | MRCP & EDIC Training | Farz Academy"
        description="Explore our comprehensive medical courses for MRCP and EDIC preparation. Expert-led training with high success rates. Join Farz Academy for quality medical education."
        keywords="MRCP courses, EDIC preparation, medical education, online medical courses, MRCP PACES, MRCP Part-1, MRCP Part-2, Critical Care training"
      />
      <section className="relative bg-gradient-to-r from-[#022C53] via-[#034380] to-[#1ba5af] py-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-[#1ba5af]/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
          <svg className="absolute top-20 left-10 text-white/10 w-20 h-20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm0 15l-5-5h3V9h4v4h3l-5 5z" />
          </svg>
          <svg className="absolute bottom-20 right-10 text-white/10 w-24 h-24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10.5 13H8v-3h2.5V7.5h3V10H16v3h-2.5v2.5h-3V13zM12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
          </svg>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <motion.div
              className="text-center lg:text-left lg:max-w-2xl mb-10 lg:mb-0"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Advance Your <span className="text-yellow-300">Medical Career</span> With Our Expert-Led Courses
              </h1>
              <p className="text-lg text-white/90 mb-8 max-w-xl mx-auto lg:mx-0">
                Explore our comprehensive range of medical courses designed to help you excel in your career.
                From MRCP to EDIC, we offer specialized training for various medical examinations.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => handleCategoryChange(["mrcp-part-1", "mrcp-part-2"])}
                
                className="bg-white text-[#022C53] px-6 py-3 rounded-lg font-medium hover:bg-yellow-300 transition-colors duration-300 shadow-lg flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                  </svg>
                  Explore MRCP Courses
                </button>
                {/* <button
                  onClick={() => setShowLeadPopup(true)}
                  className="bg-yellow-300 text-[#022C53] px-6 py-3 rounded-lg font-medium hover:bg-white transition-colors duration-300 shadow-lg flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  Enquire Now
                </button> */}
              </div>
            </motion.div>

            <motion.div
              className="lg:w-2/5"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 shadow-xl">
                <h3 className="text-xl font-bold text-white mb-4">Find Your Perfect Course</h3>
                <div className="relative mb-4">
                  <input
                    type="text"
                    placeholder="Search for courses..."
                    className="w-full px-5 py-4 rounded-lg shadow-inner focus:outline-none focus:ring-2 focus:ring-[#1ba5af] text-gray-700 pl-12"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                </div>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <button
                    onClick={() => handleCategoryChange("mrcp-part-1")}
                    className="bg-white/20 hover:bg-white/30 text-white py-2 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center"
                  >
                    <span className="mr-2">MRCP-PART-1</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleCategoryChange("mrcp-part-2")}
                    className="bg-white/20 hover:bg-white/30 text-white py-2 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center"
                  >
                    <span className="mr-2">MRCP-PART-2</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleCategoryChange("critical-care")}
                    className="bg-white/20 hover:bg-white/30 text-white py-2 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center"
                  >
                    <span className="mr-2">EDIC</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-white/10 p-3 rounded-lg">
                    <div className="text-2xl font-bold text-white">{totalCourses}+</div>
                    <div className="text-xs text-white/80">Courses</div>
                  </div>
                  <div className="bg-white/10 p-3 rounded-lg">
                    <div className="text-2xl font-bold text-white">15+</div>
                    <div className="text-xs text-white/80">Instructors</div>
                  </div>
                  <div className="bg-white/10 p-3 rounded-lg">
                    <div className="text-2xl font-bold text-white">5K+</div>
                    <div className="text-xs text-white/80">Students</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4" id="courses-section">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/4">
              <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
                <h3 className="text-xl font-bold text-gray-800 mb-6 pb-4 border-b">Filter Sidebar</h3>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-700 mb-3">Categories</h4>
                  <div className="space-y-2">
                    {[
                      { label: "All Categories", value: "all", count: categoryCounts["All Categories"] },
                      { label: "MRCP PACES", value: "mrcp-paces", count: categoryCounts["MRCP PACES"] },
                      { label: "MRCP Part-1", value: "mrcp-part-1", count: categoryCounts["MRCP Part-1"] },
                      { label: "MRCP Part-2", value: "mrcp-part-2", count: categoryCounts["MRCP Part-2"] },
                      {
                        label: "Critical Care (EDIC, IDCCM) Preparatory",
                        value: "critical-care",
                        count: categoryCounts["Critical Care (EDIC, IDCCM) Preparatory"],
                      },
                    ].map(({ label, value, count }) => (
                      <label key={value} className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          value={value}
                           checked={Array.isArray(filterCategory) ? filterCategory.includes(value) : filterCategory === value}
                          onChange={() => handleCategoryChange(value)}
                          className="form-radio appearance-none rounded-full border border-gray-300 checked:border-[#1ba5af] checked:bg-[#1ba5af] h-4 w-4"
                        />
                        <span className="ml-2 text-gray-700">{label}</span>
                        {count !== null && (
                          <span className="ml-auto text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">
                            {count}
                          </span>
                        )}
                      </label>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => {
                    setFilterCategory("all");
                    setSearchQuery("");
                    setSortOption("featured");
                  }}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors duration-300"
                >
                  Reset Filters
                </button>
              </div>
            </div>

            <div className="lg:w-3/4">
              <div className="bg-white p-4 rounded-xl shadow-sm mb-6 flex flex-wrap items-center justify-between">
                <div className="flex items-center mb-2 sm:mb-0">
                  <span className="text-gray-600 mr-2">{totalCourses} courses found</span>
                </div>
                <div className="relative w-full sm:w-auto mb-2 sm:mb-0">
                  <input
                    type="text"
                    placeholder="Search courses..."
                    className="w-full sm:w-64 px-4 py-2 rounded-lg shadow-inner focus:outline-none focus:ring-2 focus:ring-[#1ba5af] text-gray-700 pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-md transition-colors duration-300 ${
                      viewMode === "grid" ? "bg-[#022C53] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                    aria-label="Grid view"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-md transition-colors duration-300 ${
                      viewMode === "list" ? "bg-[#022C53] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                    aria-label="List view"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                  <select
                    className="bg-gray-100 text-gray-700 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1ba5af]"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                  >
                    <option value="featured">Featured</option>
                    <option value="free_course">Free Courses</option>
                    <option value="all">ALL</option>
                  </select>
                </div>
              </div>

              {error ? (
                <div className="text-center py-16 bg-white rounded-xl shadow-sm">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="text-6xl mb-6">⚠️</div>
                    <h3 className="text-2xl font-bold text-gray-700 mb-2">Error Loading Courses</h3>
                    <p className="text-gray-500 mb-6">{error}</p>
                    <button
                      onClick={fetchCourses}
                      className="bg-[#022C53] text-white px-6 py-3 rounded-md hover:bg-[#034380] transition-colors duration-300"
                    >
                      Retry
                    </button>
                  </motion.div>
                </div>
              ) : !isLoaded ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[...Array(6)].map((_, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
                      <div className="h-48 bg-gray-300"></div>
                      <div className="p-6">
                        <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>
                        <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
                        <div className="h-4 bg-gray-300 rounded w-5/6 mb-6"></div>
                        <div className="flex justify-between items-center">
                          <div className="h-8 bg-gray-300 rounded w-1/3"></div>
                          <div className="h-8 bg-gray-300 rounded w-1/3"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : courses.length > 0 ? (
                <motion.div
                  className={`${viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 gap-8" : "space-y-6"}`}
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                >
                  {courses.map((course) => (
                    <motion.div
                      key={course._id}
                      className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 ${
                        viewMode === "list" ? "flex flex-col md:flex-row" : ""
                      }`}
                      variants={fadeIn}
                    >
                      <div className={`relative ${viewMode === "list" ? "md:w-2/3" : "md:h-60 h-56"} overflow-hidden`}>
                        <Link href={`/courses/${course.courseSlug}`}>
                        <Image
                          src={course.thubline || "https://placehold.co/600x400/022C53/FFFFFF?text=No+Image"}
                          alt={course.title || "Untitled Course"}
                          width={400}
                          height={300}
                          className="w-full h-full object-fill transition-transform duration-500 hover:scale-110"
                          placeholder="blur"
                          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN88P/BfwAJhAPYe0YQ1AAAAABJRU5ErkJggg=="
                        /> </Link>
                        {course.preference === "high" && (
                          <div className="absolute md:top-2 top-2 md:left-6 left-4 bg-white text-[#022C53] text-xs md:font-bold font-normal px-3  py-1 rounded-full shadow-md">
                            Featured
                          </div>
                        )}
                        <div className="absolute bottom-4 right-4 bg-[#022C53] text-white text-lg font-bold px-3 py-1 rounded-lg shadow-md">
{course.isFREE ? (
  "Free"
) : course.category === "mrcp-paces" ? (
  <>
    <span style={{ textDecoration: "line-through", color: "#bbb" }}>₹80000</span>
    &nbsp;₹60000
  </>
) : (
  <>
    <span style={{ textDecoration: "line-through", color: "#bbb" }}>
      ₹{course.ActualPrice}
    </span>
    &nbsp;₹{course.price || 0}
  </>
)}                        </div>
                      </div>
                      <div className={`p-6 ${viewMode === "list" ? "md:w-2/3" : ""}`}>
                        <div className="flex items-center mb-2">
                          <div className="flex items-center text-yellow-400 mr-2">
                            <FaStar />
                            <span className="ml-1 text-sm font-medium text-gray-700">{course.rating || "4.8"}</span>
                          </div>
                          <div className="flex items-center text-gray-500 text-sm">
                            <FaUsers className="mr-1 text-[#1ba5af]" />
                            {171 + (course.enrolledStudents?.length || 0)}+ Students
                          </div>
                          
                          
                       
                        </div> 
                                  <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 hover:text-[#1ba5af] transition-colors duration-300">
                          <Link href={`/courses/${course.courseSlug}`}>
                            {course.title || "Untitled Course"}
                          </Link>
                        </h3>
                        <div
                          className="text-gray-600 mb-4 text-sm line-clamp-2"
                          dangerouslySetInnerHTML={{ __html: course.description || 'No description available' }}
                        />
                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                          <div className="flex items-center">
                            <FaClock className="mr-2 text-[#1ba5af]" />
                            <span>{course.duration || "N/A"}</span>
                            <span className="ml-2">{course.durationType || "N/A"}</span>
                          </div>
                          <div className="flex items-center text-gray-500">
                                                <FaBook className="mr-2 text-[#1ba5af]" />
                                                <span>{course.totalLessons} Lessons</span>
                                              </div>
                        </div>
                       <div className="flex flex-col sm:flex-row gap-3 justify-center">
  <Link
    href={`/courses/${course.courseSlug}`}
    className="w-full sm:w-auto px-12 py-3 bg-gradient-to-r from-[#022C53] to-[#1ba5af] text-white rounded-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 text-sm font-medium text-center"
  >
    View Course Details
  </Link>

  <button
    onClick={() => {
      setSelectedCourse(course);
      setShowCoursePopup(true);
    }}
    className="px-3 py-3 bg-[#022C53] text-white rounded-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 text-sm font-normal text-center cursor-pointer"
  >
    Download Brochure
  </button>
</div>


                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <div className="text-center py-16 bg-white rounded-xl shadow-sm">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="text-6xl mb-6">🔍</div>
                    <h3 className="text-2xl font-bold text-gray-700 mb-2">No courses found</h3>
                    <p className="text-gray-500 mb-6">
                      We couldn&apos;t find any courses matching your search criteria.
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setFilterCategory("all");
                        setSortOption("featured");
                      }}
                      className="bg-[#022C53] text-white px-6 py-3 rounded-md hover:bg-[#034380] transition-colors duration-300"
                    >
                      Clear Filters
                    </button>
                  </motion.div>
                </div>
              )}

              {/* pagination removed */}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#022C53] to-[#1ba5af] py-16 px-4">
        <div className="container mx-auto">
          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Advance Your Medical Career?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of medical professionals who have transformed their careers with our expert-led courses.
              Get started today and take the first step towards your success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/login"
                className="bg-white text-[#022C53] px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors duration-300 shadow-lg"
              >
                Sign Up Now
              </Link>
              <Link
                href="/contact"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors duration-300"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CoursePopup */}
      {showCoursePopup && (
        <CoursePopup
          isOpen={showCoursePopup}
          onClose={() => {
            setShowCoursePopup(false);
            setSelectedCourse(null);
          }}
          courseTitle={selectedCourse?.title}
          coursePrice={selectedCourse?.price}
          courseId={selectedCourse?._id}
        />
      )}

      {showLeadPopup && <LeadPopup />}

      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find answers to common questions about our courses, enrollment process, and more.
            </p>
          </div>
          <div className="space-y-6">
            {[
              {
                question: "How do I enroll in a course?",
                answer:
                  "To enroll in a course, simply create an account, browse our course catalog, select the course you're interested in, and click on the 'Enroll Now' button. Follow the payment instructions to complete your enrollment.",
              },
              {
                question: "Are the courses self-paced or scheduled?",
                answer:
                  "Most of our courses are self-paced, allowing you to learn at your own convenience. However, some courses may include live sessions or scheduled assessments. The course details page provides specific information about the format.",
              },
              {
                question: "What payment methods do you accept?",
                answer:
                  "We accept various payment methods including credit/debit cards, PayPal, and bank transfers. For certain regions, we also offer additional local payment options.",
              },
              {
                question: "Can I access the course materials after completion?",
                answer:
                  "Yes, once enrolled, you will have lifetime access to the course materials, allowing you to revisit the content whenever needed for refreshing your knowledge.",
              },
              {
                question: "Do you offer any discounts or scholarships?",
                answer:
                  "We regularly offer promotional discounts on our courses. Additionally, we have scholarship programs for deserving candidates. Contact our support team for more information about current offers and scholarship opportunities.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl shadow-sm overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <details className="group">
                  <summary className="flex items-center justify-between cursor-pointer p-6">
                    <h3 className="text-lg font-semibold text-gray-800">{faq.question}</h3>
                    <span className="relative ml-4 flex-shrink-0 h-5 w-5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="absolute inset-0 opacity-100 group-open:opacity-0 transition-opacity duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="absolute inset-0 opacity-0 group-open:opacity-100 transition-opacity duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M18 12H6" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                </details>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

