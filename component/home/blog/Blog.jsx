"use client";

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaCalendarAlt, FaUser, FaArrowRight, FaSearch } from 'react-icons/fa';
   
   const Blog = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const sectionRef = useRef(null);

  // Sample blog posts data
  const blogPosts = [
    {
      id: 1,
      title: "Essential Tips for MRCP PACES Examination Success",
      excerpt: "Discover the key strategies and preparation techniques that can help you excel in your MRCP PACES examination with confidence.",
      image: "/about.webp",
      category: "MRCP",
      author: "Dr. Asif Iqbal",
      date: "June 15, 2023",
      readTime: "5 min read",
      featured: true
    },
    {
      id: 2,
      title: "Understanding Critical Care Medicine: A Comprehensive Guide for EDIC Candidates",
      excerpt: "An in-depth look at the core concepts of critical care medicine that every EDIC candidate should master before the examination.",
      image: "/about.webp",
      category: "EDIC",
      author: "Dr. Srabani Ghosh",
      date: "July 22, 2023",
      readTime: "8 min read",
      featured: false
    },
    {
      id: 3,
      title: "The Importance of Mock Tests in Medical Examination Preparation",
      excerpt: "Learn why mock tests are crucial for your exam preparation and how they can significantly improve your performance on the actual test day.",
      image: "/about.webp",
      category: "Exam Tips",
      author: "Dr. Nawaid Ahmad",
      date: "August 10, 2023",
      readTime: "6 min read",
      featured: false
    },
    {
      id: 4,
      title: "Respiratory System Assessment: Key Clinical Skills for MRCP",
      excerpt: "A detailed guide to mastering respiratory system examination techniques that are frequently tested in MRCP PACES stations.",
      image: "/about.webp",
      category: "MRCP",
      author: "Dr. Malik Magrabi",
      date: "September 5, 2023",
      readTime: "7 min read",
      featured: false
    },
    {
      id: 5,
      title: "Balancing Work and Study: Time Management for Medical Professionals",
      excerpt: "Practical strategies for healthcare professionals to effectively balance clinical duties with intensive exam preparation.",
      image: "/about.webp",
      category: "Career Advice",
      author: "Dr. Asif Iqbal",
      date: "October 12, 2023",
      readTime: "4 min read",
      featured: false
    },
    {
      id: 6,
      title: "Latest Updates in EDIC Curriculum: What You Need to Know",
      excerpt: "Stay informed about the recent changes to the EDIC examination format and curriculum to ensure your preparation remains relevant.",
      image: "/about.webp",
      category: "EDIC",
      author: "Dr. Srabani Ghosh",
      date: "November 8, 2023",
      readTime: "5 min read",
      featured: true
    }
  ];

  // Extract unique categories
  const categories = ['all', ...new Set(blogPosts.map(post => post.category))];

  // Filter posts based on active category
  const filteredPosts = activeCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  // Get featured posts
  const featuredPosts = blogPosts.filter(post => post.featured);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-16 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-40 -right-20 w-80 h-80 bg-blue-50 rounded-full opacity-60"></div>
        <div className="absolute -bottom-40 -left-20 w-96 h-96 bg-teal-50 rounded-full opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#022C53] mb-4">
            Latest Medical Insights
          </h2>
          <div className="w-24 h-1 bg-[#1ba5af] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest articles, research, and exam preparation tips from our expert faculty members.
          </p>
        </div>

        {/* Featured Post - Larger Display */}
        {featuredPosts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Featured Image */}
                <div className="relative h-64 md:h-full min-h-[300px]">
                  <Image 
                    src={featuredPosts[0].image}
                    alt={featuredPosts[0].title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#1ba5af] text-white text-sm font-bold py-1 px-3 rounded-full z-10">
                    Featured
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {featuredPosts[0].category}
                    </span>
                    <span className="mx-2">•</span>
                    <span className="flex items-center">
                      <FaCalendarAlt className="mr-1" />
                      {featuredPosts[0].date}
                    </span>
                    <span className="mx-2">•</span>
                    <span>{featuredPosts[0].readTime}</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-[#022C53] mb-4">
                    {featuredPosts[0].title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6">
                    {featuredPosts[0].excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-[#022C53] flex items-center justify-center text-white font-bold mr-3">
                        {featuredPosts[0].author.split(' ')[0][0]}{featuredPosts[0].author.split(' ')[1][0]}
                      </div>
                      <span className="text-gray-700 font-medium">{featuredPosts[0].author}</span>
                    </div>
                    
                    <a href="#" className="text-[#1ba5af] font-medium flex items-center hover:text-[#17969f] transition-colors">
                      Read More
                      <FaArrowRight className="ml-2 text-sm" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center mb-10 gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-[#1ba5af] text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full bg-white border border-gray-200 rounded-full py-3 px-5 pl-12 focus:outline-none focus:ring-2 focus:ring-[#1ba5af]/50 shadow-sm"
            />
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Blog Posts Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              {/* Post Image */}
              <div className="relative h-48">
                <Image 
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
                {post.category && (
                  <span className="absolute top-3 right-3 bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {post.category}
                  </span>
                )}
              </div>
              
              {/* Post Content */}
              <div className="p-6">
                <div className="flex items-center text-xs text-gray-500 mb-3">
                  <span className="flex items-center">
                    <FaCalendarAlt className="mr-1" />
                    {post.date}
                  </span>
                  <span className="mx-2">•</span>
                  <span>{post.readTime}</span>
                </div>
                
                <h3 className="text-lg font-bold text-[#022C53] mb-3 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-[#022C53] flex items-center justify-center text-white text-xs font-bold mr-2">
                      {post.author.split(' ')[0][0]}{post.author.split(' ')[1][0]}
                    </div>
                    <span className="text-gray-700 text-sm">{post.author}</span>
                  </div>
                  
                  <a href="#" className="text-[#1ba5af] text-sm font-medium flex items-center hover:text-[#17969f] transition-colors">
                    Read
                    <FaArrowRight className="ml-1 text-xs" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a 
            href="#" 
            className="inline-flex items-center bg-[#022C53] hover:bg-[#01203d] text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300 shadow-md"
          >
            View All Articles
            <FaArrowRight className="ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;