"use client";

import React, { useEffect, useState } from 'react'
import Herosection from '@/component/home/herosection/Herosection'
import About from '@/component/home/about/About'
import Milestones from '@/component/home/Milestones/Milestones'
import Featuredcourse from '@/component/home/featuredcourse/Featuredcourse'
import Review from '@/component/home/review/Review'
import Events from '@/component/home/upcomingevents/Events'
import Webinars from '@/component/home/webinars/Webinars'
import Consult from '@/component/home/consult/Consult'
import Teachers from '@/component/home/Teachers/Teachers'
import Questionform from '@/component/home/Questionsform/Questionform'
import Testimonial from '@/component/home/Testimonial/Testimonial'
import Alumni from '@/component/home/Alumni/Alumni'
import LeadPopup from '@/component/popup/LeadPopup'
import LatestBlogs from '@/component/home/LatestBlogs/LatestBlogs'
import FAQ from '@/component/home/faq/faq';

const Page = () => {
  const [showLeadPopup, setShowLeadPopup] = useState(false);

  // Show LeadPopup after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLeadPopup(true);
    }, 10000); // 10 seconds

    return () => clearTimeout(timer);
  }, []);

  // Handle hash navigation when the page loads
  useEffect(() => {
    // Check if URL has a hash
    if (typeof window !== 'undefined' && window.location.hash) {
      // Delay scrolling slightly to ensure the page is fully loaded
      setTimeout(() => {
        const element = document.getElementById(window.location.hash.substring(1));
        if (element) {
          window.scrollTo({
            top: element.offsetTop,
            behavior: 'smooth'
          });
        }
      }, 500);
    }
  }, []);

  return (
    <>
      {showLeadPopup && <LeadPopup />}
      <Herosection />
      <Featuredcourse />
      <About />
      <Review />
      <Events />
      <Webinars />
      <Milestones />
      <Consult />
      <Teachers />
      <Questionform />
      <Testimonial />
      <LatestBlogs />
      <Alumni />
      <FAQ />

    </>
  )
}

export default Page