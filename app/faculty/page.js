"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaUserMd, FaGraduationCap, FaChalkboardTeacher, FaArrowRight } from 'react-icons/fa';

const FacultyIndexPage = () => {
  const facultyCategories = [
    {
      id: 'mrcp',
      title: 'MRCP Faculty',
      description: 'Our MRCP faculty consists of experienced consultants and specialists from the UK and India, dedicated to helping you succeed in your MRCP examinations.',
      image: 'https://placehold.co/800x600/022C53/FFFFFF?text=MRCP+Faculty',
      count: '8+ Faculty Members',
      link: '/faculty/mrcp'
    },
    {
      id: 'edic',
      title: 'EDIC Faculty',
      description: 'Learn from expert intensivists and critical care specialists who will guide you through the European Diploma in Intensive Care Medicine examination.',
      image: 'https://placehold.co/800x600/1ba5af/FFFFFF?text=EDIC+Faculty',
      count: '5+ Faculty Members',
      link: '/faculty/edic'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#022C53] to-[#1ba5af] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Expert Faculty</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Learn from the best medical professionals with extensive experience in teaching and training for medical examinations.
            </p>
          </div>
        </div>
      </div>

      {/* Faculty Introduction */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-md p-8 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              <h2 className="text-3xl font-bold text-[#022C53] mb-4">World-Class Medical Faculty</h2>
              <p className="text-gray-600 mb-4">
                At Farz Academy, we pride ourselves on our exceptional faculty of experienced medical professionals who are dedicated to helping you succeed in your medical examinations and career.
              </p>
              <p className="text-gray-600 mb-4">
                Our faculty members include consultants and specialists from prestigious institutions in the UK and India, bringing a wealth of clinical experience and teaching expertise to our courses.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex items-center space-x-2">
                  <FaUserMd className="text-[#1ba5af] text-xl" />
                  <span className="text-gray-700">Experienced Consultants</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaGraduationCap className="text-[#1ba5af] text-xl" />
                  <span className="text-gray-700">Specialized Training</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaChalkboardTeacher className="text-[#1ba5af] text-xl" />
                  <span className="text-gray-700">Dedicated Mentors</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaGraduationCap className="text-[#1ba5af] text-xl" />
                  <span className="text-gray-700">International Experience</span>
                </div>
              </div>
            </div>
            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
              <Image
                src="https://placehold.co/800x600/022C53/FFFFFF?text=Farz+Academy+Faculty"
                alt="Farz Academy Faculty"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Faculty Categories */}
        <h2 className="text-3xl font-bold text-[#022C53] mb-8 text-center">Faculty Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {facultyCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative h-64">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{category.title}</h3>
                    <p className="text-sm text-white/80 mb-2">{category.count}</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{category.description}</p>
                <Link href={category.link} className="inline-flex items-center text-[#1ba5af] font-medium hover:text-[#022C53] transition-colors">
                  View Faculty <FaArrowRight className="ml-2" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Faculty Benefits */}
        <div className="bg-gradient-to-r from-[#f0f9fa] to-[#e6f7f8] rounded-xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-[#022C53] mb-6 text-center">Learning from Our Faculty</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-[#1ba5af]/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <FaUserMd className="text-[#1ba5af] text-2xl" />
              </div>
              <h3 className="text-lg font-bold text-[#022C53] mb-2">Expert Knowledge</h3>
              <p className="text-gray-600">
                Gain insights from faculty members who are experts in their respective fields with years of clinical and teaching experience.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-[#1ba5af]/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <FaGraduationCap className="text-[#1ba5af] text-2xl" />
              </div>
              <h3 className="text-lg font-bold text-[#022C53] mb-2">Exam-Focused Training</h3>
              <p className="text-gray-600">
                Our faculty provides targeted training focused on helping you pass your exams with comprehensive coverage of exam topics.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-[#1ba5af]/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <FaChalkboardTeacher className="text-[#1ba5af] text-2xl" />
              </div>
              <h3 className="text-lg font-bold text-[#022C53] mb-2">Personalized Guidance</h3>
              <p className="text-gray-600">
                Receive personalized attention and guidance to help you overcome challenges in your medical examination journey.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-[#022C53] text-white rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <h2 className="text-3xl font-bold mb-4">Ready to Learn from the Best?</h2>
              <p className="mb-6">
                Join our courses and get trained by experienced faculty members who are dedicated to your success.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/courses" className="bg-[#1ba5af] hover:bg-[#1795a0] text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Explore Courses
                </Link>
                <Link href="/contact" className="bg-white hover:bg-gray-100 text-[#022C53] px-6 py-3 rounded-lg font-medium transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="relative h-64 lg:h-auto">
              <Image
                src="https://placehold.co/800x600/1ba5af/FFFFFF?text=Farz+Academy+Training"
                alt="Farz Academy Training"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyIndexPage; 