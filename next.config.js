/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'placehold.co',
      'placekitten.com',
      'via.placeholder.com',
      'cdn.pixabay.com',
      'flagcdn.com',
      'images.ctfassets.net',
      'downloads.ctfassets.net',
    ],
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'placekitten.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.pixabay.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'flagcdn.com',
        port: '',
        pathname: '/**',
      },
    ],
  },

  async redirects() {
    return [
      // ✅ Your existing redirect
      {
        source: '/course/mrcp-paces-course',
        destination: '/courses/mrcp-uk-paces-course',
        permanent: true,
      },

      // ✅ Bulk redirect rules (all go to homepage `/`)
      {
        source: '/product/edit/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/pcmypage',
        has: [{ type: 'query', key: 'callback' }],
        destination: '/',
        permanent: true,
      },
      {
        source: '/safe_search/config',
        has: [{ type: 'query', key: 'return_url' }],
        destination: '/',
        permanent: true,
      },
      {
        source: '/zhHant/product/surugaya/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/course/:path*',
        destination: '/',
        permanent: true,
      },
      
      {
        source: '/shopdetail/:path*',
        destination: '/',
        permanent: true,
      },
      {
  source: '/pcmypage',
  has: [{ type: 'query', key: 'callback' }],
  destination: '/',  
  permanent: true,
},
{
  source: '/zhHant/product/surugaya/:path*',
  destination: '/',  
  permanent: true,
},
 

         
    ];
  },
};

module.exports = nextConfig;
