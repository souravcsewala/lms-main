"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaCalendar, FaClock, FaUser, FaTags, FaArrowLeft } from 'react-icons/fa';
import CustomHead from '@/utils/CustomHead';
import EnquiryForm from '@/components/EnquiryForm';
import blogData from '@/app/data/blog-posts/mrcp-vs-md.json';
import edicBlogData from '@/app/data/blog-posts/edic-preparatory-course.json';
import mrcp_vs_neetBlogData from '@/app/data/blog-posts/mrcp-vs-neet.json';

const RelatedBlogCard = ({ title, excerpt, image, slug }) => {
  // Map the slugs to their corresponding URL paths
  const getUrlPath = (slug) => {
    const slugMap = {
      'edic-preparatory-course': 'best-edic-preparatory-course',
      'mrcp-vs-neet': 'mrcp-vs-neet-comparison',
      'mrcp-vs-md': 'mrcp-vs-md-comparison'
    };
    return slugMap[slug] || slug;
  };

  return (
    <Link href={`/blog/${getUrlPath(slug)}`} className="block group">
      <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
        <div className="relative h-48 w-full">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-bold text-[#022C53] mb-2 line-clamp-2 group-hover:text-[#1ba5af] transition-colors duration-300">
            {title}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-2">{excerpt}</p>
        </div>
      </div>
    </Link>
  );
};

const BlogPost = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const relatedBlogs = [
    {
      title: edicBlogData.title,
      excerpt: edicBlogData.excerpt,
      image: edicBlogData.image,
      slug: edicBlogData.slug
    },
    {
      title: mrcp_vs_neetBlogData.title,
      excerpt: mrcp_vs_neetBlogData.excerpt,
      image: mrcp_vs_neetBlogData.image,
      slug: mrcp_vs_neetBlogData.slug
    }
  ];

  const renderContent = (content) => {
    return content.map((item, index) => {
      switch (item.type) {
        case 'heading':
          const HeadingTag = `h${item.level}`;
          const headingClasses = {
            1: 'text-3xl md:text-4xl font-bold text-[#022C53] mb-6',
            2: 'text-2xl md:text-3xl font-bold text-[#022C53] mb-4 mt-8',
            3: 'text-xl md:text-2xl font-bold text-[#022C53] mb-3 mt-6'
          };
          return (
            <HeadingTag key={index} className={headingClasses[item.level]}>
              {item.content}
            </HeadingTag>
          );

        case 'paragraph':
          return (
            <p key={index} className="text-gray-700 mb-4 leading-relaxed">
              {item.content}
            </p>
          );

        case 'list':
          return (
            <ul key={index} className="list-disc list-inside mb-6 space-y-2">
              {item.items.map((listItem, listIndex) => (
                <li key={listIndex} className="text-gray-700 ml-4">
                  {listItem}
                </li>
              ))}
            </ul>
          );

        case 'callout':
          return (
            <div key={index} className="bg-blue-50 border-l-4 border-[#1ba5af] p-6 rounded-r-lg mb-6">
              <p className="text-gray-800">{item.content}</p>
            </div>
          );

        default:
          return null;
      }
    });
  };

  return (
    <>
      <CustomHead
        title={`${blogData.title} | Farz Academy`}
        description={blogData.excerpt}
        keywords={blogData.tags.join(', ')}
        imageUrl={blogData.image}
      />

      <main className="min-h-screen bg-gray-50 py-12 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content */}
            <div className="lg:w-2/3">
              {/* Back to Blog Link */}
              <Link
                href="/blog"
                className="inline-flex items-center text-[#1ba5af] hover:text-[#022C53] mb-8 transition-colors duration-300"
              >
                <FaArrowLeft className="mr-2" />
                Back to Blog
              </Link>

              <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
                {/* Featured Image */}
                <div className="relative h-[400px] w-full">
                  <Image
                    src={blogData.image}
                    alt={blogData.title}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50"></div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                  >
                    {/* Metadata */}
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
                      <div className="flex items-center">
                        <FaUser className="mr-2 text-[#1ba5af]" />
                        {blogData.author}
                      </div>
                      <div className="flex items-center">
                        <FaCalendar className="mr-2 text-[#1ba5af]" />
                        {blogData.date}
                      </div>
                      <div className="flex items-center">
                        <FaClock className="mr-2 text-[#1ba5af]" />
                        {blogData.readTime}
                      </div>
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl md:text-5xl font-bold text-[#022C53] mb-6">
                      {blogData.title}
                    </h1>

                    {/* Excerpt */}
                    <p className="text-xl text-gray-600 mb-8">
                      {blogData.excerpt}
                    </p>

                    {/* Main Content */}
                    <div className="prose max-w-none">
                      {renderContent(blogData.content)}
                    </div>

                    {/* Tags */}
                    <div className="mt-12 pt-6 border-t">
                      <div className="flex items-center flex-wrap gap-2">
                        <FaTags className="text-[#1ba5af]" />
                        {blogData.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors duration-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </article>

              {/* Call to Action */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="mt-12 bg-gradient-to-r from-[#022C53] to-[#1ba5af] rounded-xl p-8 text-white text-center"
              >
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Ready to Start Your MRCP Journey?
                </h2>
                <p className="text-lg mb-6">
                  Join Farz Academy&apos;s comprehensive MRCP preparation program and take the first step towards your medical career advancement.
                </p>
                <Link
                  href="/courses"
                  className="inline-block bg-white text-[#022C53] px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300"
                >
                  Explore Our Courses
                </Link>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3 space-y-8">
              {/* Fixed Enquiry Form */}
              <div className="sticky top-24">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#022C53] mb-4">
                      Interested in Our Courses?
                    </h3>
                    <EnquiryForm />
                  </div>
                </div>

                {/* Related Blog Posts */}
                <div className="mt-8">
                  <h3 className="text-xl font-bold text-[#022C53] mb-4">
                    Related Articles
                  </h3>
                  <div className="space-y-4">
                    {relatedBlogs.map((blog, index) => (
                      <RelatedBlogCard key={index} {...blog} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default BlogPost; 