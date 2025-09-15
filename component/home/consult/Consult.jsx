"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaCalendarCheck, FaArrowRight } from "react-icons/fa";

export default function Consult() {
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

  return (
    <section ref={sectionRef} className="mb-10 py-16 px-4 lg:px-20 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col"
          >
            <div className="mb-8">
              <span className="inline-block text-[#1ba5af] font-bold text-sm tracking-wider bg-[#1ba5af]/10 px-4 py-1 rounded-full mb-3">FREE CONSULTATION</span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#022C53] leading-tight">
                Reach out now to schedule your free consultations!
              </h2>
            </div>

            <p className="text-gray-600 text-lg mb-6">
              Explore our range of medical courses and get personalized guidance from our experts.
            </p>

            <p className="text-gray-600 mb-10">
              Book your free consultation today and start taking the first steps towards a rewarding and impactful career in medicine. Your future in healthcare begins here!
            </p>

            {/* Features Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-[#1ba5af]"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-[#1ba5af]/10 p-3 rounded-full">
                    <Image src="/consultpic1.png" alt="Document Icon" width={40} height={40} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-[#022C53] mb-3">Anywhere Anytime</h3>
                    <p className="text-gray-600">
                      We offer flexible, on-demand access to medical education, allowing students and professionals to study at their own pace and convenience.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-[#022C53]"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-[#022C53]/10 p-3 rounded-full">
                    <Image src="/consultpic2.png" alt="Online Class Icon" width={40} height={40} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-[#022C53] mb-3">100% Online Classes</h3>
                    <p className="text-gray-600">
                      100% online courses and mock tests, allowing students to learn and evaluate their progress, ensuring comprehensive and flexible education.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Call to Action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-10 flex items-center"
            >
              <button onClick={scrollToQuestionForm} className="flex items-center bg-[#022C53] hover:bg-[#1ba5af] text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300">
                <FaCalendarCheck className="mr-2" />
                Schedule Your Free Consultation
              </button>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col"
          >
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#1ba5af]/10 rounded-full z-0"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#022C53]/10 rounded-full z-0"></div>

              <div className="relative z-10 overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src="/doctors.webp"
                  alt="Group of doctors"
                  width={600}
                  height={450}
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />

                {/* Floating badge */}
                <div className="absolute top-6 right-6 bg-[#1ba5af] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  Expert Guidance
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-10 flex justify-center lg:justify-start"
            >
              <button onClick={scrollToQuestionForm} className="group relative overflow-hidden bg-[#1ba5af] hover:bg-[#022C53] text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 flex items-center">
                <span className="absolute right-full w-12 h-full bg-white/20 skew-x-12 transition-all duration-700 group-hover:right-0"></span>
                <span className="relative z-10">Get Certified in MRCP & EDIC</span>
                <FaArrowRight className="ml-3 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}