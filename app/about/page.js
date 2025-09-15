"use client";

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useInView, useAnimation } from 'framer-motion';
import { FaGraduationCap, FaUserMd, FaAward, FaChalkboardTeacher, FaGlobe, FaHandshake, FaUsers, FaLaptopMedical } from 'react-icons/fa';
import CustomHead from '@/utils/CustomHead';
import Link from 'next/link';

const AboutPage = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [activeTab, setActiveTab] = useState('mission');

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };


  const features = [
    {
      icon: <FaGraduationCap className="text-4xl text-[#1ba5af]" />,
      title: "Accredited Courses",
      description: "Internationally recognized medical courses designed by experts in the field."
    },
    {
      icon: <FaUserMd className="text-4xl text-[#1ba5af]" />,
      title: "Expert Faculty",
      description: "Learn from experienced physicians and specialists with proven teaching methods."
    },
    {
      icon: <FaAward className="text-4xl text-[#1ba5af]" />,
      title: "High Success Rate",
      description: "Our students consistently achieve excellent results in MRCP and EDIC examinations."
    },
    {
      icon: <FaChalkboardTeacher className="text-4xl text-[#1ba5af]" />,
      title: "Comprehensive Support",
      description: "Personalized guidance, study materials, and mock exams to ensure your success."
    }
  ];

  return (
    <>
      <CustomHead
        title="About Us | Farz Academy"
        description="Learn about Farz Academy's mission to provide excellence in medical education. Discover our expert faculty, teaching methodology, and commitment to student success."
        keywords="medical education, MRCP preparation, EDIC preparation, medical faculty, healthcare training"
      />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background with gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#022C53]/90 to-[#034380]/80 z-10"></div>

          {/* Background image */}
          <Image
            src="/about.webp"
            alt="Medical professionals"
            width={1920}
            height={1080}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Content */}
          <div className="relative z-20 max-w-7xl mx-auto px-4 py-24 md:py-32 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6">About Farz Academy</h1>
              <div className="w-20 h-1.5 bg-[#1ba5af] mb-8"></div>
              <p className="text-xl text-gray-100 mb-8">
                Empowering healthcare professionals with cutting-edge knowledge and skills through
                accredited courses, expert guidance, and comprehensive support.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href={'/courses'}
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#1ba5af] hover:bg-[#17969f] text-white px-8 py-3 rounded-lg font-medium transition-colors duration-300"
                  >
                    Explore Our Courses
                  </motion.button>
                </Link>
                <Link
                  href={'/faculty'}
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-300"
                  >
                    Meet Our Faculty Team
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Decorative elements */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent z-10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#1ba5af]/20 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#022C53]/30 rounded-full filter blur-3xl"></div>
        </section>

        {/* Our Story Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                ref={ref}
                initial="hidden"
                animate={controls}
                variants={fadeInUp}
                className="relative"
              >
                <div className="relative z-10 rounded-xl overflow-hidden shadow-xl">
                  <Image
                    src="/asif.webp"
                    alt="Dr. Asif Iqbal"
                    width={500}
                    height={400}
                    className="w-full h-auto"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-[#1ba5af]/10 rounded-full z-0"></div>
                <div className="absolute -top-6 -left-6 w-48 h-48 bg-[#022C53]/10 rounded-full z-0"></div>
              </motion.div>

              <motion.div
                initial="hidden"
                animate={controls}
                variants={fadeInUp}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-[#022C53] mb-6">Our Story</h2>
                <div className="w-16 h-1 bg-[#1ba5af] mb-8"></div>

                <p className="text-gray-700 mb-6">
                  Farz Academy was founded by <strong>Dr. Asif Iqbal</strong>. He is a Senior Consultant, Critical Care & ECMO Services at Apollo Multispeciality Hospital in Kolkata, with a vision to transform medical education and empower healthcare professionals worldwide.
                </p>

                <p className="text-gray-700 mb-6">
                  What began as a small initiative to help colleagues prepare for specialized medical examinations has grown into a premier institution offering comprehensive courses for MRCP (Membership of the Royal Colleges of Physicians) and EDIC (European Diploma in Intensive Care Medicine).
                </p>

                <p className="text-gray-700 mb-8">
                  Today, Farz Academy stands as a beacon of excellence in medical education, with a track record of success and a commitment to maintaining the highest standards of teaching and support.
                </p>

                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center">
                    <div className="bg-[#1ba5af]/10 p-3 rounded-full mr-4">
                      <FaUsers className="text-[#1ba5af] text-xl" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">1500+</h4>
                      <p className="text-gray-600 text-sm">Students Trained</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="bg-[#1ba5af]/10 p-3 rounded-full mr-4">
                      <FaGlobe className="text-[#1ba5af] text-xl" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">20+</h4>
                      <p className="text-gray-600 text-sm">Countries Reached</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="bg-[#1ba5af]/10 p-3 rounded-full mr-4">
                      <FaAward className="text-[#1ba5af] text-xl" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">98%</h4>
                      <p className="text-gray-600 text-sm">Success Rate</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="bg-[#1ba5af]/10 p-3 rounded-full mr-4">
                      <FaChalkboardTeacher className="text-[#1ba5af] text-xl" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">15+</h4>
                      <p className="text-gray-600 text-sm">Expert Faculty</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values Tabs */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-[#022C53] mb-4"
              >
                Our Guiding Principles
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="w-24 h-1 bg-[#1ba5af] mx-auto mb-8"
              ></motion.div>
            </div>

            <div className="max-w-4xl mx-auto">
              {/* Tabs */}
              <div className="flex flex-wrap justify-center mb-8 border-b">
                {['mission', 'vision', 'values'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 font-medium text-lg capitalize transition-all duration-300 relative ${activeTab === tab
                      ? 'text-[#1ba5af]'
                      : 'text-gray-500 hover:text-gray-800'
                      }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-1 bg-[#1ba5af]"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
                {activeTab === 'mission' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="text-center"
                  >
                    <div className="bg-[#1ba5af]/10 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                      <FaLaptopMedical className="text-[#1ba5af] text-3xl" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#022C53] mb-4">Our Mission</h3>
                    <p className="text-gray-700 mb-6">
                      To empower healthcare professionals with cutting-edge knowledge, skills, and confidence
                      through high-quality education, personalized guidance, and comprehensive support, enabling
                      them to excel in their careers and make meaningful contributions to patient care globally.
                    </p>
                    <p className="text-gray-700">
                      We are committed to breaking down barriers to advanced medical education and creating
                      pathways for physicians to achieve their professional goals, regardless of geographical
                      or institutional limitations.
                    </p>
                  </motion.div>
                )}

                {activeTab === 'vision' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="text-center"
                  >
                    <div className="bg-[#1ba5af]/10 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                      <FaGlobe className="text-[#1ba5af] text-3xl" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#022C53] mb-4">Our Vision</h3>
                    <p className="text-gray-700 mb-6">
                      To be the global leader in specialized medical education, recognized for excellence,
                      innovation, and the success of our students. We envision a world where every healthcare
                      professional has access to high-quality education that enables them to provide exceptional
                      patient care.
                    </p>
                    <p className="text-gray-700">
                      We strive to create a community of lifelong learners who continuously advance their
                      knowledge and skills, driving positive change in healthcare systems worldwide.
                    </p>
                  </motion.div>
                )}

                {activeTab === 'values' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="text-center"
                  >
                    <div className="bg-[#1ba5af]/10 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                      <FaHandshake className="text-[#1ba5af] text-3xl" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#022C53] mb-4">Our Values</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-2xl mx-auto">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-bold text-[#022C53] mb-2">Excellence</h4>
                        <p className="text-gray-700 text-sm">We are committed to the highest standards in everything we do.</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-bold text-[#022C53] mb-2">Integrity</h4>
                        <p className="text-gray-700 text-sm">We act with honesty, transparency, and ethical responsibility.</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-bold text-[#022C53] mb-2">Innovation</h4>
                        <p className="text-gray-700 text-sm">We continuously evolve our teaching methods and content.</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-bold text-[#022C53] mb-2">Student-Centered</h4>
                        <p className="text-gray-700 text-sm">Our students&apos; success is at the heart of everything we do.</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gradient-to-b from-[#022C53] to-[#034380] text-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-4"
              >
                Why Choose Farz Academy?
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="w-24 h-1 bg-[#1ba5af] mx-auto mb-8"
              ></motion.div>
              <p className="text-gray-300 max-w-2xl mx-auto">
                We offer a unique combination of expert faculty, comprehensive curriculum, and personalized support
                to ensure your success in MRCP and EDIC examinations.
              </p>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-colors duration-300"
                >
                  <div className="bg-white/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-300">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Team Section */}
        {/* <section className="py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-[#022C53] mb-4"
              >
                Meet Our Team
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="w-24 h-1 bg-[#1ba5af] mx-auto mb-8"
              ></motion.div>
              <p className="text-gray-700 max-w-2xl mx-auto">
                Our faculty consists of experienced physicians and specialists who are passionate about
                medical education and committed to your success.
              </p>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 group"
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={300}
                      height={300}
                      className="w-full h-64 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#022C53]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#022C53] mb-1">{member.name}</h3>
                    <p className="text-[#1ba5af] font-medium mb-2">{member.role}</p>
                    <p className="text-gray-500 text-sm mb-4">{member.qualifications}</p>
                    <p className="text-gray-700 text-sm">{member.bio}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="text-center mt-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#022C53] hover:bg-[#01203d] text-white px-8 py-3 rounded-lg font-medium transition-colors duration-300"
              >
                View All Faculty Members
              </motion.button>
            </div>
          </div>
        </section> */}

        {/* CTA Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-gradient-to-r from-[#022C53] to-[#034380] rounded-2xl overflow-hidden shadow-xl">
              <div className="relative p-12 md:p-16">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#1ba5af]/20 rounded-full filter blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full filter blur-3xl"></div>

                <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-6"
                  >
                    Ready to Advance Your Medical Career?
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-gray-200 mb-8 text-lg"
                  >
                    Join Farz Academy today and take the first step towards achieving your professional goals.
                    Our expert faculty and comprehensive courses will prepare you for success in MRCP and EDIC examinations.
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-4"
                  >
                    <Link
                      href={'/courses'}
                    >
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-[#1ba5af] hover:bg-[#17969f] text-white px-8 py-3 rounded-lg font-medium transition-colors duration-300"
                      >
                        Explore Our Courses
                      </motion.button>
                    </Link>
                    <Link
                      href={'/contact'}
                    >
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-[#022C53] px-8 py-3 rounded-lg font-medium transition-colors duration-300"
                      >
                        Contact Us
                      </motion.button>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default AboutPage; 