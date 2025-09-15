'use client';

import { useState, useEffect, useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Image from 'next/image';

const photos = [
	{
		title: 'Day 1 Glimpse',
		src: '/GP1.webp',
	},
	{
		title: 'Day 2 Mock Rounds',
		src: '/GP2.webp',
	},
	{
		title: 'Final Day Highlights',
		src: '/GP3.webp',
	},
	{
		title: 'Student Interaction',
		src: '/GP4.webp',
	},
	{
		title: 'Clinical Practice Scenes',
		src: '/GP5.webp',
	},
	{
		title: 'Final Thoughts & Feedback',
		src: '/GP6.webp',
	},
	{
		title: 'Networking Session',
		src: '/GP7.webp',
	},
	{
		title: 'Award Ceremony',
		src: '/GP8.webp',
	},
	{
		title: 'Group Photo',
		src: '/GP9.webp',
	},
];

const PHOTOS_PER_SLIDE = 3;

export default function GlimpseCarousel() {
	const [current, setCurrent] = useState(0);
	const intervalRef = useRef(null);

	const totalSlides = Math.ceil(photos.length / PHOTOS_PER_SLIDE);

	useEffect(() => {
		if (current >= totalSlides) setCurrent(0);
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [totalSlides]);

	useEffect(() => {
		if (intervalRef.current) clearInterval(intervalRef.current);
		intervalRef.current = setInterval(() => {
			setCurrent((prev) => (prev + 1) % totalSlides);
		}, 4000);
		return () => {
			if (intervalRef.current) clearInterval(intervalRef.current);
		};
	}, [totalSlides]);

	const goToSlide = (idx) => setCurrent(idx);

	const nextSlide = () => setCurrent((prev) => (prev + 1) % totalSlides);

	const prevSlide = () => setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides);

	const startIdx = current * PHOTOS_PER_SLIDE;
	const visiblePhotos = photos.slice(startIdx, startIdx + PHOTOS_PER_SLIDE);

	return (
		<section className="bg-white py-12 px-4 ">
			<div className="max-w-6xl mx-auto mt-14">
				<h2 className="text-3xl font-bold text-blue-800 mb-8 text-center">
					Glimpses Of The Previous PACES Event
				</h2>
				<div className="relative">
					{/* Carousel */}
					<div className="overflow-hidden">
						{/* Mobile: show all photos, 1 per slide */}
						<div className="flex w-full justify-center sm:hidden">
							<div className="w-full max-w-xs mx-auto">
								<Image
									src={photos[current].src}
									alt={photos[current].title}
									width={320}
									height={208}
									className="w-full h-52 object-cover rounded-xl overflow-hidden shadow-lg bg-white"
								/>
								<div className="p-4 text-center text-base font-medium text-gray-700">
									{photos[current].title}
								</div>
							</div>
						</div>
						{/* Desktop: show all 3 photos of the slide */}
						<div className="hidden sm:flex gap-6 w-full justify-center">
							{visiblePhotos.map((photo, idx) => (
								<div
									key={idx}
									className="rounded-xl overflow-hidden shadow-lg bg-white w-80 flex-shrink-0"
								>
									<Image
										src={photo.src}
										alt={photo.title}
										width={320}
										height={208}
										className="w-full h-52 object-cover"
									/>
									<div className="p-4 text-center text-base font-medium text-gray-700">
										{photo.title}
									</div>
								</div>
							))}
						</div>
						{/* Left Arrow */}
						<button
							onClick={prevSlide}
							className="absolute left-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full shadow-lg z-10"
							aria-label="Previous"
							disabled={totalSlides <= 1 && window.innerWidth >= 640}
							style={{ opacity: totalSlides <= 1 && window.innerWidth >= 640 ? 0.5 : 1 }}
						>
							<FaChevronLeft />
						</button>
						{/* Right Arrow */}
						<button
							onClick={nextSlide}
							className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full shadow-lg z-10"
							aria-label="Next"
							disabled={totalSlides <= 1 && window.innerWidth >= 640}
							style={{ opacity: totalSlides <= 1 && window.innerWidth >= 640 ? 0.5 : 1 }}
						>
							<FaChevronRight />
						</button>
					</div>
					{/* Dots */}
					<div className="flex justify-center mt-6 gap-2">
						{/* Mobile: 1 dot per photo, Desktop: 1 dot per slide */}
						{(typeof window !== 'undefined' && window.innerWidth < 640
							? photos
							: Array.from({ length: totalSlides })
						).map((_, idx) => (
							<button
								key={idx}
								onClick={() =>
									typeof window !== 'undefined' && window.innerWidth < 640
										? setCurrent(idx)
										: goToSlide(idx)
								}
								className={`w-3 h-3 rounded-full transition-colors ${
									current === idx ? 'bg-blue-700' : 'bg-blue-300'
								}`}
								aria-label={`Go to slide ${idx + 1}`}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}