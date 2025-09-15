"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaCalendarAlt, FaMapMarkerAlt, FaInfoCircle, FaClock, FaChevronLeft, FaChevronRight,  FaStethoscope, FaStar } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import {prodServerUrl} from "../../../app/global/server"

const Events = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

 
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get(`${prodServerUrl}/get-event`);
        setEvents(response.data.events);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching events:', error);
        setIsLoading(false);
      }
    };
    fetchEvents();
  }, []);

  // Map API events to eventImages for the slider
  const eventImages = events.map((event) => ({
    id: event._id,
    src: event.image,
    alt: event.title,
  }));

  // Auto-scroll functionality for the slider
  useEffect(() => {
    if (eventImages.length > 0) {
      const interval = setInterval(() => {
        nextSlide();
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [currentSlide, eventImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === eventImages.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? eventImages.length - 1 : prev - 1));
  };

  return (
    <section className="relative bg-gray-900 mb-10 overflow-hidden">
      {/* Background overlay with opacity */}
      <div className="absolute inset-0 bg-black opacity-70 z-0"></div>
      
      <div className="relative z-10 w-full mx-auto px-4 lg:px-16 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Column - Description and Slider */}
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Empowering Health: Medical Courses & Expert Insights by Farz Academy
            </h2>
            
            <p className="text-gray-300 mb-8">
              Farz Academy proudly presents enriching events dedicated to advancing medical knowledge and health awareness. 
              These events feature a diverse lineup of expert speakers, engaging sessions, and comprehensive medical courses 
              designed to enhance your understanding of health and wellness.
            </p>
            
            {/* Image Slider */}
            <div className="relative mt-8 rounded-lg overflow-hidden md:h-[300px] h-[200px] ">
              {isLoading ? (
                <div className="flex items-center justify-center h-full bg-gray-800">
                  <p className="text-white">Loading...</p>
                </div>
              ) : eventImages.length > 0 ? (
                <AnimatePresence initial={false} mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={eventImages[currentSlide].src}
                      alt={eventImages[currentSlide].alt}
                      fill
                      className="object-fill md:object-cover "
                    />
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="flex items-center justify-center h-full bg-gray-800">
                  <p className="text-white">No events available</p>
                </div>
              )}
              
              {/* Navigation Buttons */}
              {eventImages.length > 1 && (
                <>
                  <button 
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full text-white transition-colors duration-300"
                    aria-label="Previous slide"
                  >
                    <FaChevronLeft />
                  </button>
                  <button 
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full text-white transition-colors duration-300"
                    aria-label="Next slide"
                  >
                    <FaChevronRight />
                  </button>
                  
                  {/* Indicators */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {eventImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                          index === currentSlide ? 'bg-white' : 'bg-white/40'
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
          
          {/* Right Column - Upcoming Events */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Upcoming Events</h3>
            
            <div className="space-y-6">
              {isLoading ? (
                <p>Loading events...</p>
              ) : events.length > 0 ? (
                events.map((event) => (
                  <div key={event._id} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                     <h4 className="text-3xl font-bold text-gray-800 mb-2">{event.title}</h4>
                     <div className="flex items-center text-[#1ba5af] mb-2">
                      <FaCalendarAlt className="mr-2" />
                      <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                      <FaClock className="ml-4 mr-2" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-start text-gray-600">
                      <FaMapMarkerAlt className="mr-3 mt-1 flex-shrink-0 text-lg text-red-600" />
                      <span>{event.venue}</span>
                    </div>
                   {/*<div className="flex items-start text-gray-600">
  <FaInfoCircle className="mr-3 mt-1 flex-shrink-0 text-lg text-blue-600" />
  <span className="text-lg">
    {event.description}
  </span>
</div> */}
<div className="space-y-6">
      {/* Info Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        {/* Duration */}
        <div className="bg-blue-50 p-5 rounded-lg text-center">
          <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl">
            <FaClock />
          </div>
          <h4 className="text-sm font-semibold text-gray-800">Course Duration</h4>
          <p className="text-gray-600 text-sm">4 Days of Intensive Training</p>
        </div>

        {/* Practical Focus */}
        <div className="bg-blue-50 p-5 rounded-lg text-center">
          <div className="bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl">
            <FaStethoscope />
          </div>
          <h4 className="text-sm font-semibold text-gray-800">Practical Focus</h4>
          <p className="text-gray-600 text-sm">All 5 PACES Stations Covered</p>
        </div>

        {/* Proven Success */}
        <div className="bg-blue-50 p-5 rounded-lg text-center">
          <div className="bg-yellow-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl">
            <FaStar />
          </div>
          <h4 className="text-sm font-semibold text-gray-800">Proven Success</h4>
          <p className="text-gray-600 text-sm">High Pass Rates & Expert Mentors</p>
        </div>
      </div>


 

  <div>
    <h4 className="text-xl font-bold text-gray-800 mb-2">Course Features</h4>
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-700">
      <li className="flex items-start gap-2"><span className="text-green-500 text-lg">✔</span>All 5 Stations with various clinical scenarios</li>
      <li className="flex items-start gap-2"><span className="text-green-500 text-lg">✔</span>Comprehensive practice session with 70+ cases across specialties</li>
      <li className="flex items-start gap-2"><span className="text-green-500 text-lg">✔</span>Mock Exam simulating PACES as per 2023 format</li>
      <li className="flex items-start gap-2"><span className="text-green-500 text-lg">✔</span>Interactive Q & A sessions</li>
    </ul>
  </div>

  <div className='flex justify-center'>
    <a  href="/courses/mrcp-uk-paces-course"
       className="inline-block bg-blue-600 text-white px-12 py-2 rounded-lg text-lg font-medium hover:bg-blue-700 transition">
      Enroll Now
    </a>
  </div>
</div>




                    
                    
                  </div>
                ))
              ) : (
                <p>No upcoming events available.</p>
              )}
            </div>
            
            {/*<button className="mt-8 w-full bg-[#1ba5af] hover:bg-[#022C53] text-white py-3 px-6 rounded-lg font-medium transition-colors duration-300">
              View All Events
            </button> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;