'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { FaCalendarAlt, FaClock, FaVideo } from 'react-icons/fa';

const webinars = [
  { id: 1, title: 'Mastering MRCP PACES', date: '20 June 2025', time: '6:00 PM IST', mode: 'Online', videoId: '4LNf41DdKdo' },
  { id: 2, title: 'EDIC Prep Webinar', date: '25 June 2025', time: '7:30 PM IST', mode: 'Offline', videoId: 'r2HRvYvPEaI' },
  { id: 3, title: 'Critical Care Careers', date: '30 June 2025', time: '5:00 PM IST', mode: 'Online', videoId: 'nKDoz_MYbkI' },
  { id: 4, title: 'ICU Protocols & Tips', date: '2 July 2025', time: '8:00 PM IST', mode: 'Online', videoId: 'Jh_NBeFi-Go' },
  { id: 5, title: 'PG Pathways Explained', date: '5 July 2025', time: '4:30 PM IST', mode: 'Offline', videoId: 'RzDHlO0wxLk' },
  { id: 6, title: 'UK Medical Licensing', date: '8 July 2025', time: '7:00 PM IST', mode: 'Online', videoId: 'VUd_nvRsh84' },
  { id: 7, title: 'Interview Prep for EDIC', date: '10 July 2025', time: '6:30 PM IST', mode: 'Online', videoId: 'M_8tSK0HYGk' },
  { id: 8, title: 'Succeeding in MRCP', date: '12 July 2025', time: '9:00 PM IST', mode: 'Offline', videoId: 'sQeCOvMfxmw' },
  { id: 9, title: 'Webinar 9', date: '15 July 2025', time: '7:00 PM IST', mode: 'Online', videoId: 'wJ-bOKxSeh0' },
  { id: 10, title: 'Webinar 10', date: '18 July 2025', time: '7:00 PM IST', mode: 'Offline', videoId: 'RzDHlO0wxLk' },
  { id: 11, title: 'Webinar 11', date: '21 July 2025', time: '7:00 PM IST', mode: 'Online', videoId: 'lnCeGOdIcWA' },
  { id: 12, title: 'Webinar 12', date: '24 July 2025', time: '7:00 PM IST', mode: 'Offline', videoId: 'VUd_nvRsh84' },
];

export default function WebinarPage() {
  const [visibleCount, setVisibleCount] = useState(6);
  const [loading, setLoading] = useState(false);
  const loaderRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && visibleCount < webinars.length) {
          setLoading(true);
          setTimeout(() => {
            setVisibleCount((prev) => Math.min(prev + 6, webinars.length));
            setLoading(false);
          }, 1000); // Simulate load delay
        }
      },
      { threshold: 1.0 }
    );

    const currentRef = loaderRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [visibleCount]);

  return (
    <div className="w-full">
      <section className="bg-gradient-to-r from-[#022C53] via-[#034380] to-[#1ba5af] py-16 text-white text-center">
        <h1 className="text-4xl font-bold mb-4">Our Webinars</h1>
        <p className="text-lg"> watch recorded webinars by our experts</p>
      </section>

      <section className="py-12 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {webinars.slice(0, visibleCount).map((webinar) => (
    <div
      key={webinar.id}
      className=" border-2 border-blue-100 bg-gradient-to-br from-[#f0faff] via-[#e4f0ff] to-[#f6f8ff]  text-[#022C53] rounded-xl shadow-lg overflow-hidden flex flex-col"
    >
      <Image
        src={`https://img.youtube.com/vi/${webinar.videoId}/mqdefault.jpg`}
        alt={webinar.title}
        width={320}
        height={224}
        className="w-full h-56 object-cover"
      />
      
      <div className="p-6 pb-10 flex flex-col flex-1  justify-between">
        <h3 className="text-xl  text-center font-semibold mb-3 line-clamp-2">{webinar.title}</h3>

        <div className="flex items-center justify-between text-sm mb-4 flex-wrap gap-2">
          <div className="flex items-center">
            <FaCalendarAlt className="mr-1 text-[#022C53]/80" />
            {webinar.date}
          </div>
          <div className="flex items-center">
            <FaClock className="mr-1 text-[#022C53]/80" />
            {webinar.time}
          </div>
          <div
            className={`text-xs font-semibold px-2 py-1 rounded-full ${
              webinar.mode === 'Online'
                ? 'bg-green-100 text-green-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}
          >
            <FaVideo className="inline mr-1" />
            {webinar.mode}
          </div>
        </div>

        <div className="mt-auto text-center">
          <a
            href={`https://www.youtube.com/watch?v=${webinar.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-[#1ba5af] to-[#034380] text-white font-semibold px-5 py-2 w-60 rounded-md hover:opacity-90 transition duration-300"
          >
           Watch Now
          </a>
        </div>
      </div>
    </div>
  ))}
</div>


        <div ref={loaderRef} className="text-center mt-10 text-gray-500 text-sm">
          {visibleCount < webinars.length ? 'Loading...' : 'No more webinars to show'}
        </div>
      </section>
    </div>
  );
}
