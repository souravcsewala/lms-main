"use client";

import { motion } from "framer-motion";

export const faqs = [
  {
    question: "What is the eligibility for MRCP Part 1?",
    answer:
      "To appear for MRCP Part 1, you must hold a primary medical qualification accepted by the UK General Medical Council.",
  },
  {
    question: "How long should I prepare for MRCP Part 1?",
    answer:
      "We recommend 4–6 months of consistent preparation with our structured MRCP training program.",
  },
  {
    question: "Do you provide MRCP mock tests?",
    answer:
      "Yes, our MRCP course includes multiple mock tests designed to match the actual exam format.",
  },
  {
    question: "Are study materials included in the MRCP course fee?",
    answer:
      "Yes, our MRCP training includes updated study materials, question banks, and revision guides.",
  },
  {
    question: "What is the success rate of MRCP candidates from Farz Academy?",
    answer:
      "Many of our students clear MRCP in their first attempt, thanks to our targeted guidance and mentoring.",
  },
];

export default function MrcpFaq() {

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-4xl">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about the MRCP exam and our
            training program.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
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
                  <h3 className="text-lg font-semibold text-gray-800">
                    {faq.question}
                  </h3>
                  <span className="relative ml-4 flex-shrink-0 h-5 w-5">
                    {/* Plus icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="absolute inset-0 opacity-100 group-open:opacity-0 transition-opacity duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                    {/* Minus icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="absolute inset-0 opacity-0 group-open:opacity-100 transition-opacity duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M18 12H6"
                      />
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
  );
}
