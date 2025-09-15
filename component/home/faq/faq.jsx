"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQ() {
  const faqs = [
    {
      question: "What courses does Farz Academy offer?",
      answer:
        "Farz Academy provides expert-led online training for MRCP and EDIC exams, including live classes, mock tests, mentoring, and exam strategy sessions."
    },
    {
      question: "Is online MRCP & EDIC coaching as effective as classroom learning?",
      answer:
        "Yes, our online MRCP and EDIC coaching is interactive, live, and designed to give the same personal attention as physical classes, accessible from anywhere in the world."
    },
    {
      question: "Do you offer discounts on MRCP and EDIC courses?",
      answer:
        "Yes, we regularly provide special discounts and seasonal offers on our MRCP and EDIC preparation programs."
    },
    {
      question: "Why choose Farz Academy for medical exam preparation?",
      answer:
        "We have a proven success rate, experienced faculty, and tailored study materials to ensure effective MRCP and EDIC preparation."
    },
    {
      question: "How do I enroll in Farz Academy courses?",
      answer:
        "You can register online through our website or contact our admissions team for a free consultation."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);
  const contentRefs = useRef([]);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-8 md:py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-[#022C53] mb-4"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-[#1ba5af] mx-auto mb-8"
          ></motion.div>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Find answers to the most common questions about our MRCP & EDIC coaching programs.
          </p>
        </div>

        {/* Accordion FAQ */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              {/* Question */}
              <button
                className="w-full flex justify-between items-center p-5 text-left"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-lg font-semibold text-[#022C53]">{faq.question}</span>
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="text-[#1ba5af] text-2xl font-bold"
                >
                  ▼
                </motion.span>
              </button>

              {/* Smooth Answer Animation */}
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: contentRefs.current[index]?.scrollHeight || "auto",
                      opacity: 1
                    }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div
                      ref={(el) => (contentRefs.current[index] = el)}
                      className="px-5 pb-5 text-gray-600"
                    >
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* JSON-LD Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map((faq) => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          })
        }}
      />
    </section>
  );
}
