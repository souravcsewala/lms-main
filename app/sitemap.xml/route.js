export const dynamic = 'force-dynamic';

import axios from 'axios';
import { prodServerUrl } from "@/app/global/server";

export async function GET() {
  const siteUrl = 'https://www.farzacademy.com';

  let courses = [];
  let blogs = [];

  try {
    const courseRes = await axios.get(`${prodServerUrl}/get-course-slugs`);
    courses = courseRes.data || [];
  } catch (err) {
    console.error('Failed to fetch courses:', err.message);
  }

  try {
    const blogRes = await axios.get(`${prodServerUrl}/get-all-blog-slugs`);
    blogs = blogRes.data.slugs || [];
  } catch (err) {
    console.error('Failed to fetch blogs:', err.message);
  }

  const staticRoutes = ['', '/about', '/courses', '/blog', '/contact'];
  const courseRoutes = courses.map(c => `/courses/${c.slug}`);
  const blogRoutes = blogs.map(b => `/blog/${b.blogSlug}`);
  const allRoutes = [...staticRoutes, ...courseRoutes, ...blogRoutes];

  
  const getPriority = (route) => {
    if (route === '') return 1.0;
    if (route.startsWith('/courses/')) return 0.8;
    if (route.startsWith('/blog/')) return 0.8;
    return 0.7; 
  };

  
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map((route) => {
    const loc = `${siteUrl}${route}`;
    const lastmod = new Date().toISOString();
    const changefreq = 'weekly';
    const priority = getPriority(route);
    return `
  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
