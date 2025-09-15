'use client';

import React, { useState } from 'react';
import { FaPlus, FaMinus } from 'react-icons/fa';

const faqData = [
  {
    question: 'What is the duration of the PACES 2025 course?',
    answer:
      'The course is spread over 4 days with structured teaching, clinical practice, and a final mock exam.',
  },
  {
    question: 'Will I receive individual feedback?',
    answer:
      'Yes, every participant receives personalized mock assessment feedback on their performance.',
  },
  {
    question: 'Do I need to bring anything for the sessions?',
    answer:
      'Just bring your stethoscope and MRCP registration ID. All clinical tools will be provided.',
  },
  {
    question: 'Will there be real patients involved?',
    answer:
      'Yes, the course includes hands-on examination practice with real patients in a clinical setting.',
  },
  {
    question: 'Can I attend only specific days?',
    answer:
      'Yes, you can register for full course, only Day 3 (Practice), only Mock Day, or Observer access.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Frequently Asked Questions</h2>
        <p className="text-gray-600 mb-10">Have questions? We’re here to help you get all the information you need.</p>

        <div className="text-left space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="border border-gray-200 rounded-lg">
              <button
                className="w-full flex justify-between items-center px-6 py-4 text-left text-blue-800 font-medium"
                onClick={() => toggle(index)}
              >
                {item.question}
                <span className="text-sm">
                  {openIndex === index ? <FaMinus /> : <FaPlus />}
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-gray-700 text-sm">{item.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

