"use client";
import { useEffect, useState, useRef } from "react";
import CountUp from "react-countup";
import { FaChalkboardTeacher } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { TbFileCertificate } from "react-icons/tb";
import { GiGraduateCap } from "react-icons/gi";
import { motion } from "framer-motion";

const milestones = [
  { count: 234, label: "Eminent Faculties", icon: <FaUsers className="text-5xl" />, color: "text-red-500", bgColor: "bg-red-50", borderColor: "border-red-200" },
  { count: 1237, label: "International MRCP Student", icon: <FaChalkboardTeacher className="text-5xl" />, color: "text-green-500", bgColor: "bg-green-50", borderColor: "border-green-200" },
  { count: 876, label: "EDIC Student", icon: <GiGraduateCap className="text-5xl" />, color: "text-blue-500", bgColor: "bg-blue-50", borderColor: "border-blue-200" },
  { count: 1823, label: "National MRCP Student", icon: <TbFileCertificate className="text-5xl" />, color: "text-yellow-500", bgColor: "bg-yellow-50", borderColor: "border-yellow-200" },
  { count: 543, label: "International EDIC Student", color: "text-red-400", bgColor: "bg-red-50" },
  { count: 617, label: "MRCP National/ International", color: "text-green-400", bgColor: "bg-green-50" },
  { count: 25517, label: "EDIC National/ International", color: "text-purple-500", bgColor: "bg-purple-50" },
  { count: 51, label: "Exam Preparatory Module", color: "text-yellow-400", bgColor: "bg-yellow-50" },
];

export default function Milestones() {
  const [isVisible, setIsVisible] = useState(false);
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section ref={sectionRef} className="mb-10 py-16 px-4 lg:px-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center md:text-left mb-12">
          <span className="inline-block text-[#1ba5af] font-bold text-sm md:text-base tracking-wider bg-[#1ba5af]/10 px-4 py-1 rounded-full mb-3">OUR MILESTONES</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#022C53] relative">
            What We Achieved
            <span className="absolute -bottom-3 left-0 md:w-24 w-16 h-1 bg-[#1ba5af] hidden md:block"></span>
          </h2>
        </div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {milestones.slice(0, 4).map((item, index) => (
            <motion.div 
              key={index} 
              className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-b-4 ${item.borderColor} transform hover:-translate-y-2`}
              variants={itemVariants}
            >
              <div className="flex flex-col items-center justify-center">
                <div className={`${item.bgColor} p-4 rounded-full mb-4 `}>
                  <div className={`${item.color}`}>{item.icon}</div>
                </div>
              </div>
              <h3 className={`text-4xl font-bold ${item.color} flex justify-center items-baseline`}>
                {isVisible && <CountUp end={item.count} duration={2.5} separator="," />}
                <span className="ml-1 text-3xl">+</span>
              </h3>
              <p className="text-gray-600 font-medium text-center mt-2">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div 
            className="flex flex-col"
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#022C53] mb-6">
              Everything starts with Farz Academy
            </h2>
            <p className="text-gray-600 text-lg">
              We prioritize and embrace the power of knowledge and innovation to shape the future of healthcare.
            </p>
            <div className="mt-8">
              <button   onClick={scrollToQuestionForm} className="bg-[#1ba5af] hover:bg-[#022C53] text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 flex items-center">
                Step Into the Future of Medicine
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
          >
            {milestones.slice(4).map((item, index) => (
              <motion.div 
                key={index} 
                className={`${item.bgColor} rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}
                variants={itemVariants}
              >
                <h3 className={`text-xl md:text-2xl font-bold ${item.color}`}>
                  {isVisible && <CountUp end={item.count} duration={2.5} separator="," />}+
                </h3>
                <p className="text-gray-600 mt-2 font-medium">{item.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
