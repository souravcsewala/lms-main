"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaUserMd, FaGraduationCap, FaHospital, FaAward, FaChalkboardTeacher } from 'react-icons/fa';
import axios from 'axios';
import {prodServerUrl} from "../../global/server"

const MRCPFacultyPage = () => {
  const [activeTab, setActiveTab] = useState('uk');
  const [facultyData, setFacultyData] = useState({ uk: [], india: [] });

 
  useEffect(() => {
    const fetchFacultyData = async () => {
      try {
        const response = await axios.get(`${prodServerUrl}/get-faculty-mrcp`);
        const data = response.data.data;

    
        const organizedData = {
          uk: [],
          india: [],
        };

        data.forEach(faculty => {
          const formattedFaculty = {
            id: faculty._id,
            name: faculty.name,
            title: faculty.designation,
            institution: faculty.organization,
            image: faculty.profileimage?.url || `https://placehold.co/400x400/1ba5af/FFFFFF?text=${encodeURIComponent(faculty.name.replace(/Dr\.\s/, ''))}`,
            qualifications: faculty.qualifications.join(', '),
            specialization: faculty.specialty,
            experience: `${faculty.experienceYears}+ years`,
            bio: faculty.bio,
            achievements: [
              ...faculty.qualifications,
              `Over ${faculty.experienceYears} years of experience`,
            ],
          };

          if (faculty.country.toLowerCase().includes('india')) {
            organizedData.india.push(formattedFaculty);
          } else if (faculty.country.toLowerCase().includes('uk')) {
            organizedData.uk.push(formattedFaculty);
          }
        });

        setFacultyData(organizedData);
      } catch (error) {
        console.error('Error fetching faculty data:', error);
      }
    };

    fetchFacultyData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#022C53] to-[#1ba5af] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">MRCP Faculty</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Learn from the best medical professionals with extensive experience in teaching and training for MRCP examinations.
            </p>
          </div>
        </div>
      </div>

      {/* Faculty Introduction */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-md p-8 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              <h2 className="text-3xl font-bold text-[#022C53] mb-4">Expert Faculty for MRCP Training</h2>
              <p className="text-gray-600 mb-4">
                At Farz Academy, we pride ourselves on our exceptional faculty of experienced medical professionals who are dedicated to helping you succeed in your MRCP examinations.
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
                  <span className="text-gray-700">MRCP Specialists</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaHospital className="text-[#1ba5af] text-xl" />
                  <span className="text-gray-700">UK & India Based</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaChalkboardTeacher className="text-[#1ba5af] text-xl" />
                  <span className="text-gray-700">Dedicated Mentors</span>
                </div>
              </div>
            </div>
            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
              <Image
                src="https://placehold.co/600x400/022C53/FFFFFF?text=MRCP+Faculty"
                alt="MRCP Faculty"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Faculty Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('uk')}
                className={`pb-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'uk'
                    ? 'border-[#1ba5af] text-[#1ba5af]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
              Other Country Faculty
              </button>
              <button
                onClick={() => setActiveTab('india')}
                className={`pb-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'india'
                    ? 'border-[#1ba5af] text-[#1ba5af]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                India Faculty
              </button>
            </nav>
          </div>
        </div>

        {/* Faculty Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {facultyData[activeTab].map((faculty) => (
            <motion.div
              key={faculty.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative h-64 bg-gray-200">
                <Image
                  src={faculty.image}
                  alt={faculty.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#022C53] mb-1">{faculty.name}</h3>
                <p className="text-[#1ba5af] font-medium mb-2">{faculty.title}</p>
                <p className="text-gray-600 mb-3">{faculty.institution}</p>
                <div className="flex items-center space-x-2 mb-3">
                  <FaGraduationCap className="text-gray-500" />
                  <span className="text-gray-700 text-sm">{faculty.qualifications}</span>
                </div>
                <div className="flex items-center space-x-2 mb-3">
                  <FaUserMd className="text-gray-500" />
                  <span className="text-gray-700 text-sm">{faculty.specialization}</span>
                </div>
                <div className="flex items-center space-x-2 mb-4">
                  <FaAward className="text-gray-500" />
                  <span className="text-gray-700 text-sm">{faculty.experience} Experience</span>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{faculty.bio}</p>
 {/*               <button className="w-full bg-gray-100 hover:bg-gray-200 text-[#022C53] py-2 rounded-lg font-medium transition-colors text-sm">
                  View Full Profile
                </button> */}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Our Faculty */}
        <div className="bg-gradient-to-r from-[#f0f9fa] to-[#e6f7f8] rounded-xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-[#022C53] mb-6 text-center">Why Choose Our Faculty?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-[#1ba5af]/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <FaUserMd className="text-[#1ba5af] text-2xl" />
              </div>
              <h3 className="text-lg font-bold text-[#022C53] mb-2">Clinical Expertise</h3>
              <p className="text-gray-600 text-sm">
                Our faculty members are practicing clinicians with extensive experience in their respective specialties.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-[#1ba5af]/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <FaGraduationCap className="text-[#1ba5af] text-2xl" />
              </div>
              <h3 className="text-lg font-bold text-[#022C53] mb-2">Teaching Excellence</h3>
              <p className="text-gray-600 text-sm">
                With years of teaching experience, our faculty knows how to prepare you effectively for MRCP examinations.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-[#1ba5af]/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <FaHospital className="text-[#1ba5af] text-2xl" />
              </div>
              <h3 className="text-lg font-bold text-[#022C53] mb-2">UK Connection</h3>
              <p className="text-gray-600 text-sm">
                Many of our faculty members work in the UK healthcare system, providing insights into UK medical practice.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-[#1ba5af]/10 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <FaChalkboardTeacher className="text-[#1ba5af] text-2xl" />
              </div>
              <h3 className="text-lg font-bold text-[#022C53] mb-2">Personalized Guidance</h3>
              <p className="text-gray-600 text-sm">
                Our faculty provides personalized attention and guidance to help you overcome challenges in your MRCP journey.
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
                Join our MRCP courses and get trained by experienced faculty members who are dedicated to your success.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/courses/mrcp-part-1" className="bg-[#1ba5af] hover:bg-[#1795a0] text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Explore MRCP Courses
                </Link>
                <Link href="/contact" className="bg-white hover:bg-gray-100 text-[#022C53] px-6 py-3 rounded-lg font-medium transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="relative h-64 lg:h-auto">
              <Image
                src="https://placehold.co/800x600/022C53/FFFFFF?text=MRCP+Training"
                alt="MRCP Training"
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

export default MRCPFacultyPage;