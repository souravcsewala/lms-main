'use client';

import Image from 'next/image';

export default function Banner() {
  const handleScrollToForm = () => {
    const form = document.getElementById('leadform2-section');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
<section className="relative w-full min-h-[200px] md:min-h-[400px] lg:min-h-[500px] flex items-center justify-center overflow-hidden">
      <div className="w-full">
        <Image
          src="/paces-offer.png"
          alt="MRCP PACES Banner"
          width={1920}
          height={600} // Keeps aspect ratio intact
          priority
          className="w-full h-auto object-contain"
        />
      </div>
      <button
        onClick={handleScrollToForm}
        className="hidden md:block absolute left-4 md:left-20 bottom-6 md:bottom-8 bg-orange-500 hover:bg-orange-600 text-white text-base md:text-xl font-semibold px-5 md:px-6 py-2.5 md:py-3 rounded-lg shadow-lg transition"
      >
        Get Broucher and Join Now
      </button>
    </section>
  );
}
