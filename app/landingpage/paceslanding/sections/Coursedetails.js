"use client";

import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function Coursedetails() {
  const router = useRouter();

  const handleScrollToLeadForm = () => {
    const section = document.getElementById("leadform-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="bg-white px-4 py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-4xl mx-auto mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#11225d] mb-4">
          Specialized Medical Courses for MRCP Success
        </h2>
        <p className="text-gray-600">
          Our courses are meticulously designed by medical professionals who have
          excelled in these examinations, ensuring you receive the most relevant
          and effective preparation.
        </p>
      </motion.div>

      {/* Course Cards */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
        {/* Card 1 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-xl shadow-lg overflow-hidden bg-white border"
        >
          <div className="bg-[#e6efff] px-6 py-5">
            <h3 className="text-lg font-bold text-[#11225d] mb-2">
              MRCP Part 1 & 2 Written Exam Preparation
            </h3>
            <p className="text-sm text-gray-700">
              Comprehensive training for the Membership of the Royal College of
              Physicians written examinations with high-yield content and
              strategic preparation.
            </p>
          </div>
          <div className="bg-white px-6 py-6">
            <ul className="space-y-3 text-sm text-gray-800 mb-6">
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-green-500 mt-1" />
                Structured curriculum covering all 5 MRCP domains
              </li>
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-green-500 mt-1" />
                4000+ practice questions with detailed explanations
              </li>
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-green-500 mt-1" />
                Weekly live sessions with experienced faculty
              </li>
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-green-500 mt-1" />
                Performance tracking and personalized feedback
              </li>
            </ul>
            <button
              onClick={handleScrollToLeadForm}
              className="w-full bg-[#2e3ccf] hover:bg-[#1f2ab3] text-white font-semibold py-3 rounded-md"
            >
              Start MRCP Written Preparation
            </button>
          </div>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-xl shadow-lg overflow-hidden bg-white border"
        >
          <div className="bg-[#e6efff] px-6 py-5">
            <h3 className="text-lg font-bold text-[#11225d] mb-2">
              MRCP PACES Intensive Training
            </h3>
            <p className="text-sm text-gray-700">
              Specialized preparation for the Practical Assessment of Clinical
              Examination Skills with real patient scenarios and structured feedback.
            </p>
          </div>
          <div className="bg-white px-6 py-6">
            <ul className="space-y-3 text-sm text-gray-800 mb-6">
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-green-500 mt-1" />
                Station-by-station approach with detailed frameworks
              </li>
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-green-500 mt-1" />
                Live practice with simulated patients
              </li>
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-green-500 mt-1" />
                Video demonstrations of ideal patient interactions
              </li>
              <li className="flex items-start gap-2">
                <FaCheckCircle className="text-green-500 mt-1" />
                Communication skills enhancement workshops
              </li>
            </ul>
            <button
              onClick={handleScrollToLeadForm}
              className="w-full bg-[#2e3ccf] hover:bg-[#1f2ab3] text-white font-semibold py-3 rounded-md"
            >
              Join PACES Training
            </button>
          </div>
        </motion.div>
      </div>

      
    </section>
  );
}
