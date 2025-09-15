"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaLinkedinIn, FaTwitter, FaQuoteLeft, FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import axios from "axios";
import { prodServerUrl } from "../../../app/global/server";

const CARDS_TO_SHOW = 3;

export default function Teachers() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTeacher, setActiveTeacher] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [error, setError] = useState(null);
  const router = useRouter();

  // Responsive cards per page
  const [cardsPerPageState, setCardsPerPageState] = useState(CARDS_TO_SHOW);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 640) {
        setCardsPerPageState(1);
      } else {
        setCardsPerPageState(CARDS_TO_SHOW);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const response = await axios.get(`${prodServerUrl}/get-faculty`);
        if (response.data.success) {
          const formattedTeachers = response.data.data.map((faculty, index) => ({
            id: index + 1,
            name: faculty.name,
            title: faculty.designation,
            institution: faculty.organization,
            image: faculty.profileimage.url,
            qualifications: faculty.qualifications.join(", "),
            expertise: faculty.specialty,
            quote: faculty.bio,
          }));
          setTeachers(formattedTeachers);
          setError(null);
        } else {
          setError("Error fetching data");
        }
      } catch (error) {
        setError("Error fetching data");
        console.error("Error fetching faculty data:", error);
      }
    };

    fetchTeachers();
  }, []);

  // Carousel logic (like featured course)
  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(0, teachers.length - cardsPerPageState) : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev + cardsPerPageState >= teachers.length
        ? 0
        : Math.min(prev + 1, teachers.length - cardsPerPageState)
    );
  };

  // Get the visible teachers for the carousel
  const visibleTeachers = teachers.slice(currentIndex, currentIndex + cardsPerPageState);

  // If not enough teachers to fill the view, wrap around
  while (visibleTeachers.length < cardsPerPageState && teachers.length > 0) {
    visibleTeachers.push(
      ...teachers.slice(0, cardsPerPageState - visibleTeachers.length)
    );
  }

  // Animation for section reveal
  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    const section = document.getElementById("teachers-section");
    if (section) observer.observe(section);
    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  // Auto-slide functionality (looping)
  useEffect(() => {
    if (teachers.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev + cardsPerPageState >= teachers.length
          ? 0
          : Math.min(prev + 1, teachers.length - cardsPerPageState)
      );
    }, 2500); // slower interval for smoother feel
    return () => clearInterval(interval);
  }, [teachers.length, cardsPerPageState]);

  return (
    <section id="teachers-section" className="mb-10 py-16 px-4 lg:px-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {error && (
          <div className="text-center text-red-600 font-semibold mb-8">
            {error}
          </div>
        )}
        {!error && teachers.length === 0 && (
          <div className="text-center text-gray-500 font-medium mb-8">
            No data found
          </div>
        )}
        <div className="text-center md:text-left mb-16">
          <span className="inline-block text-[#1ba5af] font-bold text-sm md:text-base tracking-wider bg-[#1ba5af]/10 px-4 py-1 rounded-full mb-3">
            TEACHERS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#022C53] relative">
            Meet our Teachers
            <span className="absolute -bottom-3 left-0 md:w-24 w-16 h-1 bg-[#1ba5af] hidden md:block"></span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.7 }}
              className="text-left"
            >
              <p className="text-gray-600 mb-6">
                At our esteemed medical institute, we take pride in presenting a team of distinguished educators who bring a wealth of experience and expertise to our courses. Our faculty members are not just teachers but pioneers in their respective fields, dedicated to shaping the future of medicine through both education and innovation.
              </p>
              <p className="text-gray-600">
                Our faculty is committed to providing a dynamic and supportive learning environment. They not only impart knowledge but also mentor and guide students, helping them navigate the challenges of medical education. With their extensive experience and dedication, our teachers are here to ensure that you receive the best possible preparation for your future medical career.
              </p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mt-8"
              >
                <button  onClick={() => router.push('/faculty')} className="group relative overflow-hidden bg-[#1ba5af] hover:bg-[#022C53] text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 flex items-center">
                  <span className="absolute right-full w-12 h-full bg-white/20 skew-x-12 transition-all duration-700 group-hover:right-0"></span>
                  <span className="relative z-10">Learn from Top Medical Instructors</span>
                </button>
              </motion.div>
            </motion.div>
            {/* Quote Display */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="bg-white p-8 rounded-2xl shadow-lg relative"
            >
              <div className="absolute px-2 -top-4 -left-4 text-[#1ba5af]/20">
                <FaQuoteLeft size={40} />
              </div>
              <p className="text-gray-600 italic text-lg relative z-10 mt-6">
                {activeTeacher ? teachers.find((t) => t.id === activeTeacher)?.quote :
                  "Our distinguished faculty brings decades of clinical and academic experience to provide you with world-class medical education. Hover over our faculty profiles to learn more about their expertise and teaching philosophy."}
              </p>
              <div className="mt-6 flex justify-end">
                <div className="h-1 w-16 bg-[#1ba5af]"></div>
              </div>
            </motion.div>
          </div>
        </div>
        {/* Teacher Cards Carousel (like featured course carousel) */}
        <div className="flex flex-col items-center justify-center relative w-full">
          <div className="flex w-full items-center justify-center">
            {/* Prev Arrow */}
            <button
              onClick={handlePrev}
              className="z-10 bg-white rounded-full shadow p-1.5 sm:p-3 hover:bg-[#022C53] hover:text-white transition-colors mr-1 sm:mr-4"
              aria-label="Previous Teacher"
              disabled={teachers.length === 0}
              style={{ alignSelf: 'center' }}
            >
              <FaChevronLeft className="w-4 h-4 sm:w-[22px] sm:h-[22px]" />
            </button>
            {/* Teacher Cards */}
            <div
              className="flex w-full justify-center gap-1 sm:gap-8 transition-transform duration-700 ease-in-out"
            >
              {visibleTeachers.map((teacher, idx) => (
                <div
                  key={teacher.id}
                  className={`bg-white rounded-xl overflow-hidden shadow-lg flex flex-col w-full 
                    max-w-full sm:max-w-xl mx-0 sm:mx-2 transition-transform duration-300
                    ${hoveredIdx === idx ? "shadow-2xl scale-105" : ""}
                    hover:shadow-2xl hover:scale-105 cursor-pointer
                    ${idx > 0 ? "hidden" : ""} sm:block`}
                  style={{ minHeight: 620 }} // increased card height
                  onMouseEnter={() => { setHoveredIdx(idx); setActiveTeacher(teacher.id); }}
                  onMouseLeave={() => { setHoveredIdx(null); setActiveTeacher(null); }}
                >
                  {/* Teacher Image */}
                  <div className="relative" style={{ height: "256px", width: "100%" }}>
                    <Image
                      src={teacher.image}
                      alt={teacher.name}
                      width={400}
                      height={150}
                      className="w-full h-full object-cover transition-transform duration-500"
                    />
                    {/* Social Icons Badge (show on hover) */}
                    <div
                      className={`absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                        ${hoveredIdx === idx ? "opacity-100" : ""}`}
                    >
                      <a href="#" className="bg-white/90 hover:bg-[#1ba5af] hover:text-white p-2 rounded-full text-[#1ba5af] transition-colors duration-300 shadow">
                        <FaLinkedinIn />
                      </a>
                      <a href="#" className="bg-white/90 hover:bg-[#1ba5af] hover:text-white p-2 rounded-full text-[#1ba5af] transition-colors duration-300 shadow">
                        <FaTwitter />
                      </a>
                    </div>
                  </div>
                  {/* Teacher Content */}
                  <div className="p-4 sm:p-6 flex flex-col flex-1 justify-between">
                    <div>
                      {/* Name */}
                      <h3
                        className="font-bold text-[#022C53] mb-1 overflow-hidden text-base sm:text-xl"
                        style={{ minHeight: "2.2rem", maxHeight: "3rem", display: "flex", alignItems: "center" }}
                      >
                        {teacher.name}
                      </h3>
                      {/* Title under name */}
                      <div className="text-[#1ba5af] font-semibold text-[11px] sm:text-sm mb-2">{teacher.title}</div>
                      <div className="text-gray-500 text-[11px] sm:text-sm mb-2">{teacher.institution}</div>
                      <div className="flex items-center mb-2">
                        <div className="h-1 w-8 bg-[#1ba5af] mr-2"></div>
                        <p className="text-gray-600 text-[11px] sm:text-sm">{teacher.qualifications}</p>
                      </div>
                      <div className="text-gray-600 mt-3 text-xs sm:text-sm italic break-words whitespace-pre-line">
                        {teacher.quote}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Next Arrow */}
            <button
              onClick={handleNext}
              className="z-10 bg-white rounded-full shadow p-1.5 sm:p-3 hover:bg-[#022C53] hover:text-white transition-colors ml-1 sm:ml-4"
              aria-label="Next Teacher"
              disabled={teachers.length === 0}
              style={{ alignSelf: 'center' }}
            >
              <FaChevronRight className="w-4 h-4 sm:w-[22px] sm:h-[22px]" />
            </button>
          </div>
          {/* Carousel Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: Math.max(1, teachers.length - cardsPerPageState + 1) }).map((_, idx) => (
              <button
                key={idx}
                className={`w-3 h-3 rounded-full ${idx === currentIndex ? 'bg-[#1ba5af]' : 'bg-gray-300'} transition-colors`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to teacher set ${idx + 1}`}
              />
            ))}
          </div>
        </div>
        {/* View All Button 
        <div className="text-center mt-12">
          <button
            onClick={() => router.push('/faculty')}
            className="group relative overflow-hidden px-8 py-4 rounded-xl bg-gradient-to-r from-[#022C53] to-[#1ba5af] text-white font-medium shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <span className="relative z-10 flex items-center">
              <span className="mr-2">View All Faculty Members</span>
              <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <span className="absolute inset-0 h-full w-full bg-white/20 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500"></span>
          </button>
        </div>*/}
      </div>
    </section>
  );
}