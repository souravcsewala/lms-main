import { Inter } from "next/font/google";
import "./globals.css";
import "flag-icons/css/flag-icons.min.css";
import ChatWrapper from "@/components/ChatWrapper"; 
import Navbar from "@/component/layout/Navbar";
import Footer from "@/component/layout/Footer";
import Newsletter from "@/component/layout/Newsletter";
import ScrollToTop from "@/component/layout/ScrollToTop";
import { AuthProvider } from "./Provider";

import { GoogleAnalytics } from "@next/third-parties/google";
import { GoogleTagManager } from "@next/third-parties/google";
import FacebookPixel from "@/components/FacebookPixel"; 

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Best Academy For MRCP & EDIC Exam Preparation - Farz Academy",
  description:
    "Farz Academy: Online platform for MRCP & EDIC exam preparation, resources, chat support, and newsletter subscription.",
  metadataBase: new URL("https://farzacademy.com"),
  alternates: {
    canonical: "https://farzacademy.com",
  },
  verification: {
    google: "8E9swpowteIGPUnybwGe95N3vZUWDSe6fVj2unIP_2c",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
  
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '3749364675337759');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=3749364675337759&ev=PageView&noscript=1"
          />
        </noscript>
      </head>

      <body className={`${inter.variable} font-sans antialiased`}>
        <GoogleTagManager gtmId="GTM-NMX7NN43" />
        <AuthProvider>
          <FacebookPixel /> {/* ✅ Tracks route change PageViews */}
          <Navbar />
          <main className="pt-32">
            {children}
          </main>
          <Newsletter />
          <Footer />
          <ChatWrapper /> 
          
          {/* <ScrollToTop /> */}
        </AuthProvider>
        <GoogleAnalytics gaId="G-7FN999KGSQ" />
      </body>
    </html>
  );
}
