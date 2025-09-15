"use client";

import { motion } from "framer-motion";

export const faqs = [
  {
    question: "What is the MRCP PACES exam format?",
    answer:
      "The MRCP PACES follows the PACES Carousel 2023 that includes five stations: These stations include Respiratory & Communication, Consultation, Cardiovascular & Neurology, Communication & Abdominal, and another Consultation.",
  },
  {
    question:
      "Does Farz Academy offer patient-interaction training for PACES?",
    answer:
      "Farz Academy does offer hands-on training to MRCP PACES aspirants, hosting a mock exam in a real hospital scenario with real patient cases.",
  },
  {
    question: "How are PACES exam scenarios practiced online?",
    answer:
      "MRCP PACES exam scenarios are practiced online through virtual clinical case simulations, peer role-plays, and tutor-led mock stations via Zoom platforms.",
  },
];

export default function MrcpPacesFaq() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-4xl">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about the MRCP PACES exam and our
            preparation program.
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
