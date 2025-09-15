"use client";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaGraduationCap, FaBuilding, FaGlobeAmericas } from "react-icons/fa";

// Updated logos with more structured data
const logos = [
  { src: "/apollo.png", alt: "Apollo Hospitals", category: "Hospital" },
  { src: "/columbia.png", alt: "Columbia Asia", category: "Hospital" },
  { src: "/amri.png", alt: "AMRI Hospitals", category: "Hospital" },
  { src: "/fortis.jpg", alt: "Fortis Hospital", category: "Hospital" },
  { src: "/aiims.jpg", alt: "AIIMS", category: "Institute" },
];

const Alumni = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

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

  return (
    <section 
      ref={sectionRef}
      className="mb-10 py-16 px-4 lg:px-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-80 h-80 bg-blue-50 rounded-full opacity-40"></div>
        <div className="absolute -bottom-40 right-20 w-96 h-96 bg-teal-50 rounded-full opacity-30"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-3">
            <span className="inline-flex items-center bg-[#1ba5af]/10 text-[#1ba5af] font-bold text-sm tracking-wider px-4 py-1 rounded-full">
              <FaGraduationCap className="mr-2" />
              OUR ALUMNI NETWORK
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#022C53] mb-6">
            Prestigious Medical Institutes <span className="text-[#1ba5af]">Worldwide</span>
          </h2>
          <div className="w-24 h-1 bg-[#1ba5af] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our graduates have secured positions at leading medical institutions around the globe, 
            demonstrating the quality and recognition of our educational programs.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-b-4 border-[#1ba5af]">
            <div className="flex items-center mb-4">
              <div className="bg-[#1ba5af]/10 p-3 rounded-full mr-4">
                <FaGraduationCap className="text-[#1ba5af] text-2xl" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-[#022C53]">500+</h3>
                <p className="text-gray-600">Successful Alumni</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm">
              Our graduates have achieved remarkable success in their medical careers worldwide.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-b-4 border-[#022C53]">
            <div className="flex items-center mb-4">
              <div className="bg-[#022C53]/10 p-3 rounded-full mr-4">
                <FaBuilding className="text-[#022C53] text-2xl" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-[#022C53]">120+</h3>
                <p className="text-gray-600">Partner Hospitals</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm">
              We collaborate with leading hospitals to provide exceptional training opportunities.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-b-4 border-[#1ba5af]">
            <div className="flex items-center mb-4">
              <div className="bg-[#1ba5af]/10 p-3 rounded-full mr-4">
                <FaGlobeAmericas className="text-[#1ba5af] text-2xl" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-[#022C53]">35+</h3>
                <p className="text-gray-600">Countries Represented</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm">
              Our alumni network spans across continents, creating a truly global community.
            </p>
          </div>
        </motion.div>

        {/* Logo Showcase */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-10"
        >
          <h3 className="text-2xl font-bold text-center text-[#022C53] mb-8">
            Our Alumni Work At
          </h3>

          {/* Carousel Container */}
          <div className="relative w-full overflow-hidden py-6">
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10"></div>
            
            <motion.div
              className="flex items-center gap-16 min-w-max" 
              animate={{ x: ["0%", "-50%"] }} 
              transition={{
                repeat: Infinity,
                duration: 30, 
                ease: "linear",
              }}
            >
              {/* Generate logos infinitely by mapping over an extended array */}
              {[...Array(3)].flatMap(() => logos).map((logo, index) => (
                <div 
                  key={index} 
                  className="w-48 h-24 flex-shrink-0 bg-white rounded-lg p-4 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow duration-300" 
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={160}
                    height={80}
                    className="object-contain max-h-full"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Alumni;
