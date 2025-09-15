'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";


export default function OfferPage() {
  const handleScrollToLeadForm = () => {
    const section = document.getElementById("leadform-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  const offerCardsData = [
    {
      title: 'Early Bird Offer',
      options: [
        { name: 'Full Course', price: 'INR 60,000' },
        { name: 'Only Practice (Day3)', price: 'INR 40,000' },
        { name: 'Only Practice (Final Day)', price: 'INR 30,000' },
        { name: 'Observer (Day - 3 & Final Day)', price: 'INR 10,000' },
      ],
    },
    {
      title: 'Mid Early Bird Offer',
      options: [
        { name: 'Full Course', price: 'INR 70,000' },
        { name: 'Only Practice (Day3)', price: 'INR 50,000' },
        { name: 'Only Practice (Final Day)', price: 'INR 40,000' },
        { name: 'Observer (Day - 3 & Final Day)', price: 'INR 15,000' },
      ],
    },
    {
      title: 'Regular Registration',
      options: [
        { name: 'Full Course', price: 'INR 80,000' },
        { name: 'Only Practice (Day3)', price: 'INR 60,000' },
        { name: 'Only Practice (Final Day)', price: 'INR 50,000' },
        { name: 'Observer (Day - 3 & Final Day)', price: 'INR 20,000' },
      ],
    },
    {
      title: 'Spot Registration',
      options: [
        { name: 'Full Course', price: 'INR 85,000' },
        { name: 'Only Practice (Day3)', price: 'INR 65,000' },
        { name: 'Only Practice (Final Day)', price: 'INR 55,000' },
        { name: 'Observer (Day - 3 & Final Day)', price: 'INR 25,000' },
      ],
    },
  ];

  const [expandedOptionIndex, setExpandedOptionIndex] = useState({});

  const handleOptionClick = (cardId, optionIndex) => {
    setExpandedOptionIndex((prevState) => ({
      ...prevState,
      [cardId]: prevState[cardId] === optionIndex ? null : optionIndex,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Association Section */}
      <section className="bg-[#E0F2FE] py-16 text-center">
        <p className="text-xl font-semibold text-gray-700 mb-4">In Association With</p>
        <div className="mb-8">
          <Image
            src="/kpc.webp"
            alt="KPC Medical College Logo"
            width={120}
            height={120}
            className="mx-auto"
            priority
          />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-800 mb-4">KPC Medical College</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto px-4">
          Benefit from our collaboration with leading medical institutions to
          provide you with the highest quality training.
        </p>
      </section>

      {/* Offer Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 text-center bg-white">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-blue-900 mb-4">
          PACES Registration Options
        </h2>
        <p className="text-xl text-red-600 font-semibold mb-12">Choose your plan and secure your spot!</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {offerCardsData.map((card, cardId) => (
            <div
              key={cardId}
              className="bg-blue-800 rounded-xl shadow-lg border border-gray-200 flex flex-col items-center p-6"
            >
              {/* Heading for each card */}
              <div className="flex items-center space-x-2 mb-4">
                <svg
                  className="w-6 h-6 text-orange-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-lg font-bold text-white">{card.title}</span>
              </div>

              <div className="w-full space-y-3 mb-6">
                {card.options.map((option, optionIndex) => (
                  <div key={optionIndex}>
                    <div
                      className={`bg-gray-100 border rounded-lg p-3 font-medium text-center cursor-pointer flex justify-between items-center transition-colors ${
                        expandedOptionIndex[cardId] === optionIndex
                          ? 'bg-blue-100 border-blue-400'
                          : 'hover:bg-gray-200'
                      }`}
                      onClick={() => handleOptionClick(cardId, optionIndex)}
                    >
                      <span>{option.name}</span>
                      <svg
                        className={`w-5 h-5 ml-2 transform transition-transform ${
                          expandedOptionIndex[cardId] === optionIndex ? 'rotate-180' : 'rotate-0'
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                    {expandedOptionIndex[cardId] === optionIndex && (
                      <div className="mt-2 p-3 bg-blue-50 text-blue-800 font-bold rounded-lg text-center text-xl animate-fade-in-down">
                        {option.price}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              
            </div>
          ))}
        </div>
        
      </section>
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
    </div>
  );
}
