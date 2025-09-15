"use client";

import React from 'react';
import { FaCalendarAlt, FaClock } from 'react-icons/fa';
import Link from 'next/link';

const Webinars = () => {
  const webinars = [
    {
      id: 1,
      title: "HAPPY DOCTORS' DAY",
      embedUrl: "https://www.youtube.com/embed/osl-5oznp0I",
      date: "July 01, 2025",
      time: "5:00 PM"
    },
    {
      id: 2,
      title: "Spot Early Neurology Sign!",
      embedUrl: "https://www.youtube.com/embed/nKDoz_MYbkI",
      date: "June 12, 2025",
      time: "6:00 PM"
    },
    {
      id: 3,
      title: "The Truth Will Shock You",
      embedUrl: "https://www.youtube.com/embed/4LNf41DdKdo",
      date: "June 15, 2025",
      time: "7:30 PM"
    },
    {
      id: 4,
      title: "Thyroid Disorder",
      embedUrl: "https://www.youtube.com/embed/r2HRvYvPEaI",
      date: "June 18, 2025",
      time: "4:00 PM"
    }
  ];

  return (
    <section className="bg-white mb-10 py-16 px-4 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#022C53] mb-6">Webinar and Workshops</h2>
          <div className="w-24 h-1 bg-[#1ba5af] mx-auto mb-6"></div>
        </div>

        {/* Webinar Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {webinars.map((webinar) => (
            <div key={webinar.id} className="flex flex-col">
              {/* YouTube Embed */}
              <div className="relative aspect-video overflow-hidden rounded-t-lg shadow-md">
                <iframe
                  src={webinar.embedUrl}
                  title={webinar.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute top-0 left-0 w-full h-full border-0"
                ></iframe>
              </div>

              {/* Title, Date, Time */}
              <div className="border-2 border-blue-100 py-4 bg-gradient-to-br from-[#f0faff] via-[#e4f0ff] to-[#f6f8ff]  text-[#022C53] text-center">
                <h3 className="text-xs md:text-md font-medium text-gray-800 mb-1">{webinar.title}</h3>
                <div className="flex items-center justify-center text-sm text-gray-600 mb-0.5">
                  <FaCalendarAlt className="mr-2 text-[#1ba5af]" />
                  {webinar.date}
                </div>
                <div className="flex items-center justify-center text-sm text-gray-600">
                  <FaClock className="mr-2 text-[#1ba5af]" />
                  {webinar.time}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-10">
          <Link href="/webinars">
            <button className="bg-[#1ba5af] hover:bg-[#022C53] text-white px-8 py-3 rounded-lg font-medium transition-colors duration-300">
              View All Webinars
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Webinars;
