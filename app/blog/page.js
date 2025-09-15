"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaSearch, FaCalendarAlt, FaUser, FaClock } from 'react-icons/fa';
import axios from 'axios';
import { prodServerUrl } from "../global/server";
import CustomHead from '@/utils/CustomHead';

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState(['All Categories']);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [sortOrder, setSortOrder] = useState('newest'); // New state for sort order
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${prodServerUrl}/get-all-blogs`, {
          params: { search: searchQuery }
        });
        console.log(response)
        if (response.data.success) {
          const fetchedBlogs = response.data.blogs.filter(blog => !blog.hide);
          setBlogs(fetchedBlogs);
          const uniqueCategories = [
            'All Categories',
            ...new Set(fetchedBlogs.map(blog => blog.category))
          ];
          setCategories(uniqueCategories);
        } else {
          setError(response.data.message || 'Failed to fetch blogs');
        }
      } catch (err) {
        console.error('Fetch Blogs Error:', err);
        setError(err.message || 'Network Error');
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [searchQuery]);

  const filteredPosts = blogs
    .filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All Categories' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt);
      const dateB = new Date(b.createdAt);
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).toUpperCase();
  };

  return (
    <div className="w-full overflow-x-hidden">
      <CustomHead
        title="Medical Education Blog | MRCP & EDIC Resources | Farz Academy"
        description="Explore our comprehensive medical education blog for insights on MRCP, EDIC, and medical career guidance. Stay updated with the latest in medical education."
        keywords="MRCP blog, EDIC preparation, medical education blog, medical career guidance, healthcare training resources"
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#022C53] via-[#034380] to-[#1ba5af] py-16 md:py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-yellow-300 rounded-full filter blur-[120px] opacity-10 transform translate-x-1/4 -translate-y-1/4"></div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[#1ba5af] rounded-full filter blur-[100px] opacity-15 transform -translate-x-1/4 translate-y-1/4"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
            >
              Medical Education Blog
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-100 mb-8"
            >
              Stay updated with the latest insights, tips, and resources for MRCP and EDIC preparation
            </motion.p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative max-w-2xl mx-auto px-4"
            >
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-gray-700 px-6 py-4 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-[#1ba5af] pl-14"
              />
              <FaSearch className="absolute left-8 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories and Sort Section */}
      <section className="py-6 md:py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center items-center my-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" />
            </div>
          ) : error ? (
            <div className="text-center mt-20 text-lg text-red-500">
              {error}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap gap-3 justify-center">
                {categories.map((category, index) => (
                  <motion.button
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 md:px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? 'bg-[#022C53] text-white shadow-lg'
                        : 'bg-white text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {category}
                  </motion.button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="sortOrder" className="text-sm font-medium text-gray-600">
                  Sort by:
                </label>
                <select
                  id="sortOrder"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-white text-gray-600 text-sm font-medium border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1ba5af] transition-all duration-300"
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center items-center my-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" />
            </div>
          ) : error ? (
            <div className="text-center mt-20 text-lg text-red-500">
              {error}
            </div>
          ) : filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <Link href={`/blog/${post.blogSlug}`}>
                    <div className="relative h-48 md:h-64 overflow-hidden">
                      <Image
                        src={post.thumbnail || '/blog/default-blog-image.webp'}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-fill transition-transform duration-500 group-hover:scale-105"
                        priority={index < 3}
                        onError={(e) => {
                          e.currentTarget.src = '/blog/default-blog-image.webp';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-4 left-4 z-10">
                        <span className="bg-[#1ba5af] text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                          {post.category}
                        </span>
                      </div>
                    </div>
                  </Link>

                  <div className="p-4 md:p-6">
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <FaCalendarAlt className="mr-2" />
                      <span>{formatDate(post.createdAt)}</span>
                      <span className="mx-2">•</span>
                      <FaClock className="mr-2" />
                      <span>{post.readTime}</span>
                    </div>

                    <h2 className="text-lg md:text-xl font-bold text-[#022C53] mb-3 line-clamp-2 hover:text-[#1ba5af] transition-colors duration-300">
                      <Link href={`/blog/${post.blogSlug}`}>
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-gray-600 mb-4 line-clamp-3 text-sm md:text-base">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <FaUser className="mr-2" />
                        <span>{post.author}</span>
                      </div>

                      <Link
                        href={`/blog/${post.blogSlug}`}
                        className="inline-flex items-center text-[#1ba5af] hover:text-[#022C53] transition-colors duration-300"
                      >
                        Read More
                        <svg
                          className="w-4 h-4 ml-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-6">🔍</div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4">No articles found</h3>
              <p className="text-gray-500 mb-8">
                We couldn&apos;t find any articles matching your search criteria.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All Categories');
                  setSortOrder('newest');
                }}
                className="bg-[#022C53] text-white px-6 py-3 rounded-lg hover:bg-[#034380] transition-colors duration-300"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default BlogPage;