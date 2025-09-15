import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaCalendar, FaClock, FaUser, FaTags, FaArrowLeft } from 'react-icons/fa';
import EnquiryForm from '@/components/EnquiryForm';
import axios from 'axios';
import { prodServerUrl } from '../../global/server';

// ----------- FETCH BLOG -----------
async function fetchBlog(slug) {
  try {
    const response = await axios.get(`${prodServerUrl}/get-blog-details/${slug}`);
    if (!response.data.success || !response.data.blog) {
      throw new Error('Blog not found');
    }
    return {
      ...response.data.blog,
      tags: response.data.blog.tags || [],
    };
  } catch (err) {
    console.error('Fetch Blog Error:', err);
    return null;
  }
}

// ----------- METADATA FOR SEO -----------
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await fetchBlog(slug);

  if (!blog) {
    return {
      title: 'Blog Not Found | Farz Academy',
      description: 'This blog post does not exist.',
    };
  }

  return {
    title: `${blog.title} | Farz Academy`,
    description: blog.excerpt || 'Insights on MRCP, EDIC and more from Farz Academy.',
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      images: [blog.thumbnail],
      url: `https://farzacademy.com/blog/${blog.
blogSlug}`,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.excerpt,
      images: [blog.thumbnail],
    },
  };
}

// ----------- MAIN BLOG PAGE -----------
export default async function BlogPost({ params }) {
  
  const { slug } = await params; 


  let blog;
  try {
    blog = await fetchBlog(slug);
  } catch (err) {
    notFound();
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).toUpperCase();
  };

  return (
    <>
    
      <main className="min-h-screen bg-gray-50 py-12 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
        
            <div className="lg:w-2/3">
          
              <Link
                href="/blog"
                className="inline-flex items-center text-[#1ba5af] hover:text-[#022C53] mb-8 transition-colors duration-300"
              >
                <FaArrowLeft className="mr-2" />
                Back to Blog
              </Link>

                <h1 className="text-4xl md:text-5xl font-bold text-[#022C53] mb-6">
                      {blog.title}
                    </h1>
              <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
            
                <div className="relative h-[400px] w-full">
                  <Image
                    src={blog.thumbnail}
                    alt={blog.title}
                    fill
                    className="md:object-cover objact-contain"
                    priority
                  />
                  <div className="absolute inset-0 md:bg-gradient-to-b from-transparent to-black/50  bg-black/10 "></div>
                </div>
       
                <div className="p-8">
                  <div>
               
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
                      <div className="flex items-center">
                        <FaUser className="mr-2 text-[#1ba5af]" />
                        {blog.author}
                      </div>
                      <div className="flex items-center">
                        <FaCalendar className="mr-2 text-[#1ba5af]" />
                        {formatDate(blog.createdAt)}
                      </div>
                      <div className="flex items-center">
                        <FaClock className="mr-2 text-[#1ba5af]" />
                        {blog.readTime}
                      </div>
                    </div>
            
                    {/* <h1 className="text-4xl md:text-5xl font-bold text-[#022C53] mb-6">
                      {blog.title}
                    </h1> */}
              
                    {/* {blog.excerpt && (
                      <p className="text-xl text-gray-600 mb-8">
                        {blog.excerpt}
                      </p>
                    )} */}
                  
                    <div
                      className="prose max-w-none"
                      dangerouslySetInnerHTML={{ __html: blog.content }}
                    />
               
                    {blog.tags?.length > 0 && (
                      <div className="mt-12 pt-6 border-t">
                        <div className="flex items-center flex-wrap gap-2">
                          <FaTags className="text-[#1ba5af]" />
                          {blog.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors duration-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
              {/* Call to Action */}
              <div className="mt-12 bg-gradient-to-r from-[#022C53] to-[#1ba5af] rounded-xl p-8 text-white text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Ready to Start Your EDIC Journey?
                </h2>
                <p className="text-lg mb-6">
                  Join Farz Academy&apos;s comprehensive EDIC preparation program and take the first step towards your European critical care career.
                </p>
                <Link
                  href="/courses"
                  className="inline-block bg-white text-[#022C53] px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300"
                >
                  Explore Our Courses
                </Link>
              </div>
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
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
