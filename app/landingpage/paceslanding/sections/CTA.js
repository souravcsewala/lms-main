'use client';

import { motion } from 'framer-motion';

const CTA = () => {
  const handleScrollToForm = () => {
    const form = document.getElementById('leadform-section');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section className="bg-blue-800 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Ready to Fast-Track Your MRCP Success?
          </motion.h2>

          <motion.p
            className="text-lg text-gray-300 mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Join thousands of successful doctors who’ve transformed their career with FarzAcademy’s specialized MRCP courses
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 justify-center max-w-3xl mx-auto">
            <button
              onClick={handleScrollToForm}
              className="bg-orange-500 text-white font-semibold py-3 rounded-md hover:bg-orange-600 transition text-center"
            >
              🚀 Grab Early Bird Offer
            </button>
            <a
              href="tel:+917596036792"
              className="bg-white text-black font-semibold py-3 rounded-md hover:bg-gray-100 transition text-center"
            >
              📞 Call Us
            </a>
            <a
              href="/courses"
              className="bg-white text-black font-semibold py-3 rounded-md hover:bg-gray-100 transition text-center"
            >
              📚 View Courses
            </a>
            <a
              href="mailto:info@farzacademy.com"
              className="bg-white text-black font-semibold py-3 rounded-md hover:bg-gray-100 transition text-center"
            >
              📧 Write Us
            </a>
            <a
              href="https://wa.me/917596036792"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black font-semibold py-3 rounded-md hover:bg-gray-100 transition text-center"
            >
              💬 Chat with Us
            </a>
            <button
              onClick={handleScrollToForm}
              className="bg-orange-500 text-white font-semibold py-3 rounded-md hover:bg-orange-600 transition text-center"
            >
              🚀 Start Your PACES Journey
            </button>
          </div>
        </div>
      </section>

      {/* Contact Now Section (based on image) */}
      {/* Contact Now Section (Updated) */}
<section className="py-8 text-center bg-white">
  <div className="max-w-6xl mx-auto px-4">
    <hr className="border-t-2 border-blue-900 w-1/2 mx-auto mb-4" />
    <h3 className="text-orange-600 font-bold text-2xl mb-4">Contact now</h3>
    <p className="text-lg font-semibold text-black space-x-2">
      <a href="tel:+917596036792" className="hover:underline">+91 75960 36792</a> |{' '}
      <a href="tel:+917596036799" className="hover:underline">+91 75960 36799</a> |{' '}
      <a href="mailto:info@farzacademy.com" className="hover:underline">info@farzacademy.com</a>
    </p>
  </div>
</section>

    </>
  );
};

export default CTA;
