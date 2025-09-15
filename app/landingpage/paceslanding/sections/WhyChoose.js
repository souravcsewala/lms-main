'use client';

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { FaUserMd, FaCheckCircle, FaChalkboardTeacher, FaHospitalUser } from 'react-icons/fa';
import { MdVerified } from 'react-icons/md';
import { GiDiscussion } from 'react-icons/gi';

const features = [
  {
    icon: <FaUserMd className="text-3xl text-blue-700" />,
    title: 'Expert Faculty',
    desc: 'Learn directly from experienced MRCP UK examiners and top faculty.',
  },
  {
    icon: <FaChalkboardTeacher className="text-3xl text-blue-700" />,
    title: 'Hands-on PACES Practice',
    desc: 'Real-case clinical stations to simulate the real PACES exam environment.',
  },
  {
    icon: <MdVerified className="text-3xl text-blue-700" />,
    title: 'MRCP-Verified Curriculum',
    desc: 'Content curated specifically around PACES 2025 expectations.',
  },
  {
    icon: <FaHospitalUser className="text-3xl text-blue-700" />,
    title: 'Hospital-Based Setup',
    desc: 'Conducted in clinical setting with real patients for practical exposure.',
  },
  {
    icon: <GiDiscussion className="text-3xl text-blue-700" />,
    title: 'Individual Mock Feedback',
    desc: 'Each participant receives personalized assessment & improvement tips.',
  },
  {
    icon: <FaCheckCircle className="text-3xl text-blue-700" />,
    title: 'High Success Rate',
    desc: 'Proven track record of helping students succeed in PACES exams.',
  },
];

export default function WhyChooseUs() {
  const router = useRouter();

  const handleScrollToLeadForm = () => {
    const section = document.getElementById("leadform-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Why Choose Us</h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          We are committed to your success in the PACES examination with top-quality training and support.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-all border border-gray-100 text-left"
            >
              <div className="mb-4">{item.icon}</div>
              <h4 className="text-lg font-semibold text-blue-800 mb-2">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-center mt-16 bg-gradient-to-r from-blue-700 to-indigo-900 text-white py-10 px-6 rounded-xl max-w-4xl mx-auto shadow-lg"
            >
              <h4 className="text-2xl font-bold mb-3">Ready to Start Your MRCP Journey?</h4>
              <p className="mb-6 text-sm text-white/90">
                Enroll now and take the next step toward MRCP success with Farz Academy’s world-class training.
              </p>
              <button
                onClick={handleScrollToLeadForm}
                className="bg-orange-500 text-white font-semibold px-8 py-3 rounded-md hover:bg-orange-300"
              >
                Get Brochure & Join Now
              </button>
            </motion.div>
    </section>
  );
}
