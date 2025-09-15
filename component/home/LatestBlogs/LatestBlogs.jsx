"use client";

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaCalendarAlt, FaUser, FaArrowRight } from 'react-icons/fa';
import axios from 'axios';
import { prodServerUrl } from '@/app/global/server';

const LatestBlogs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [blogPosts, setBlogPosts] = useState([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(`${prodServerUrl}/get-blogs-hone`);
        const mappedPosts = response.data.blogs.map(blog => {
          console.log('Blog data:', blog);
          return {
            id: blog._id,
            title: blog.title,
            excerpt: blog.excerpt,
            image: blog.thumbnail,
            category: blog.category,
            author: blog.author,
            date: new Date(blog.createdAt).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            }),
            readTime: blog.readTime,
            featured: blog.preference === 'high',
            blogSlug: blog.blogSlug || 'default-slug',
          };
        });
        console.log('Mapped posts:', mappedPosts);
        setBlogPosts(mappedPosts);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      }
    };

    fetchBlogs();
  }, []);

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
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-40 -right-20 w-80 h-80 bg-blue-50 rounded-full opacity-60"></div>
        <div className="absolute -bottom-40 -left-20 w-96 h-96 bg-teal-50 rounded-full opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#022C53] mb-4">
            Latest Medical Insights
          </h2>
          <div className="w-24 h-1 bg-[#1ba5af] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest articles, research, and exam preparation tips from our expert faculty members.
          </p>
        </div>

        {featuredPosts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-full min-h-[300px]">
                  <a href={`/blog/${featuredPosts[0].blogSlug}`}>
                    <Image
                      src={featuredPosts[0].image}
                      alt={featuredPosts[0].title}
                      fill
                      className="object-cover"
                    />
                  </a>
                  <div className="absolute top-4 left-4 bg-[#1ba5af] text-white text-sm font-bold py-1 px-3 rounded-full z-10">
                    Featured
                  </div>
                </div>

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

                  <a href={`/blog/${featuredPosts[0].blogSlug}`}>
                    <h3 className="text-2xl font-bold text-[#022C53] mb-4 hover:text-[#1ba5af] transition-colors">
                      {featuredPosts[0].title}
                    </h3>
                  </a>

                  <p className="text-gray-600 mb-6">
                    {featuredPosts[0].excerpt}
                  </p>

                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-[#022C53] flex items-center justify-center text-white font-bold mr-3">
                        {featuredPosts[0].author[0].toUpperCase()}
                      </div>
                      <span className="text-gray-700 font-medium">{featuredPosts[0].author}</span>
                    </div>

                    <a href={`/blog/${featuredPosts[0].blogSlug}`} className="text-[#1ba5af] font-medium flex items-center hover:text-[#17969f] transition-colors">
                      Read More
                      <FaArrowRight className="ml-2 text-sm" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative h-48">
                <a href={`/blog/${post.blogSlug}`}>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </a>
                {post.category && (
                  <span className="absolute top-3 right-3 bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {post.category}
                  </span>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-center text-xs text-gray-500 mb-3">
                  <span className="flex items-center">
                    <FaCalendarAlt className="mr-1" />
                    {post.date}
                  </span>
                  <span className="mx-2">•</span>
                  <span>{post.readTime}</span>
                </div>

                <a href={`/blog/${post.blogSlug}`}>
                  <h3 className="text-lg font-bold text-[#022C53] mb-3 line-clamp-2 hover:text-[#1ba5af] transition-colors">
                    {post.title}
                  </h3>
                </a>

                {/* <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p> */}

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-[#022C53] flex items-center justify-center text-white text-xs font-bold mr-2">
                      {post.author[0].toUpperCase()}
                    </div>
                    <span className="text-gray-700 text-sm">{post.author}</span>
                  </div>

                  <a href={`/blog/${post.blogSlug}`} className="text-[#1ba5af] text-sm font-medium flex items-center hover:text-[#17969f] transition-colors">
                    Read
                    <FaArrowRight className="ml-1 text-xs" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <a
            href="/blog"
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

export default LatestBlogs;