'use client';

import { useEffect, useState } from 'react';

const testimonials = [
	{
		name: 'Dr. Rahul Mehta (Mumbai, India)',
		feedback:
			'An outstanding course! The structured approach and one-on-one feedback made a huge difference in my preparation. Highly recommended for serious PACES aspirants.',
		image: '/user1.jpg',
	},
	{
		name: 'Dr. Ayesha Khan (Riyadh, Saudi Arabia)',
		feedback:
			'The PACES course by Farz Academy was a game-changer. The clinical scenarios were realistic, and the faculty guidance helped me approach each station with clarity and confidence.',
		image: '/user2.jpg',
	},
	{
		name: 'Dr. Amal Al-Qahtani (Jeddah, Saudi Arabia)',
		feedback:
			'Farz Academy’s PACES course offered a perfect blend of theory and practical exposure. The mock exams were spot-on, and the faculty’s feedback was very detailed and actionable.',
		image: '/user3.jpg',
	},
	{
		name: 'Dr. Faisal Al-Harbi (Dammam, Saudi Arabia)',
		feedback:
			'The personalized attention and structured clinical practice sessions gave me great insight into what the examiners expect. I’m truly grateful to Farz Academy.',
		image: '/user4.jpg',
	},
	{
		name: 'Dr. Arjun Rao (Hyderabad, India)',
		feedback:
			'Brilliantly organized and highly effective! The clinical training and station-wise practice helped me identify and overcome my weak areas. Worth every rupee.',
		image: '/user5.jpg',
	},
	{
		name: 'Dr. Sneha Chatterjee (Kolkata, India)',
		feedback:
			'The PACES course by Farz Academy was exceptionally well-structured. The patient-centred teaching approach and emphasis on communication skills really boosted my confidence. The faculty were warm, encouraging, and genuinely invested in our success.',
		image: '/user6.jpg',
	},
];

const videoTestimonials = [
	{
		src: 'https://res.cloudinary.com/dvweieiq2/video/upload/v1751862287/student1_xk39fa.mp4',
		title: 'Dr. Munshi Abdul Wajid',
		thumbnail: '/video-thumb1.jpg',
	},
	{
		src: 'https://res.cloudinary.com/dvweieiq2/video/upload/v1751862259/student2_ewieej.mp4',
		title: 'Dr. Sampurna Chowdhury',
		thumbnail: '/video-thumb2.jpg',
	},
	{
		src: 'https://res.cloudinary.com/dvweieiq2/video/upload/v1751862256/student3_mzavxq.mp4',
		title: 'Dr. Sumanta Kumar',
		thumbnail: '/video-thumb3.jpg',
	},
	{
		src: 'https://res.cloudinary.com/dvweieiq2/video/upload/v1751862273/student4_b3ajox.mp4',
		title: 'Dr. Qutbuddin Saify',
		thumbnail: '/video-thumb4.jpg',
	},
	{
		src: 'https://res.cloudinary.com/dvweieiq2/video/upload/v1751862267/student5_o4lzop.mp4',
		title: 'Dr. Ritashman Baishya',
		thumbnail: '/video-thumb5.jpg',
	},
];

export default function Testimonials() {
	/* ─────────── VIDEO‑CAROUSEL STATE ─────────── */
	const [videoIdx, setVideoIdx] = useState(0);
	const videosPerSlide = 2;
	const totalVideoSlides = Math.ceil(videoTestimonials.length / videosPerSlide);

	/* ─────────── TEXT‑CAROUSEL STATE ──────────── */
	const [current, setCurrent] = useState(0);
	const itemsPerSlide =
		typeof window !== 'undefined' && window.innerWidth >= 768 ? 2 : 1;
	const totalSlides = Math.ceil(testimonials.length / itemsPerSlide);

	/* Auto‑slide text testimonials */
	useEffect(() => {
		const interval = setInterval(
			() => setCurrent((p) => (p + 1) % totalSlides),
			4000
		);
		return () => clearInterval(interval);
	}, [totalSlides]);

	/* Reset on resize */
	useEffect(() => {
		const handleResize = () => setCurrent(0);
		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, []);

	/* Visible items */
	const start = current * itemsPerSlide;
	const visible = testimonials.slice(start, start + itemsPerSlide);

	const visibleVideos = videoTestimonials.slice(
		videoIdx,
		videoIdx + videosPerSlide
	);
	const isSingleVideo = visibleVideos.length === 1;

	return (
		<section className="bg-white py-12 px-4">
			<div className="max-w-7xl mx-auto text-center mt-14">
				<h2 className="text-3xl font-bold text-blue-800 mb-8">
					Success Stories from Our Graduates
				</h2>

				{/* ───────── VIDEO CAROUSEL ───────── */}
				<div className="relative flex flex-col items-center mb-24">
					<div className="w-full max-w-5xl mx-auto overflow-hidden">
						<div
							className={
								isSingleVideo
									? 'flex justify-center'
									: 'grid grid-cols-2 gap-10'
							}
						>
							{visibleVideos.map((v) => (
								<div
									key={v.src}
									className={`flex flex-col ${
										isSingleVideo ? 'w-full md:w-1/2' : ''
									}`}
								>
									<video
										src={v.src}
										controls
										className="w-full h-full object-cover rounded-lg shadow-lg mb-2"
									/>
									<div className="p-2 text-white bg-blue-900 bg-opacity-80 rounded-lg text-center">
										{v.title}
									</div>
								</div>
							))}
						</div>
					</div>

					{/* video nav buttons */}
					<button
						className="absolute left-0 top-1/2 -translate-y-1/2 bg-blue-600 text-white rounded-full p-2 shadow hover:bg-blue-700"
						onClick={() =>
							setVideoIdx(
								(videoIdx - videosPerSlide + videoTestimonials.length) %
									videoTestimonials.length
							)
						}
						aria-label="Previous videos"
					>
						&#8592;
					</button>
					<button
						className="absolute right-0 top-1/2 -translate-y-1/2 bg-blue-600 text-white rounded-full p-2 shadow hover:bg-blue-700"
						onClick={() =>
							setVideoIdx(
								(videoIdx + videosPerSlide) % videoTestimonials.length
							)
						}
						aria-label="Next videos"
					>
						&#8594;
					</button>

					{/* video dots */}
					<div className="mt-4 flex justify-center gap-2">
						{Array.from({ length: totalVideoSlides }).map((_, idx) => (
							<button
								key={idx}
								onClick={() => setVideoIdx(idx * videosPerSlide)}
								className={`w-3 h-3 rounded-full ${
									idx === Math.floor(videoIdx / videosPerSlide)
										? 'bg-blue-600'
										: 'bg-gray-300'
								}`}
								aria-label={`Go to video set ${idx + 1}`}
							></button>
						))}
					</div>
				</div>

				{/* ───── TEXT TESTIMONIALS CAROUSEL ───── */}
				<div className="group relative flex items-center justify-center max-w-6xl mx-auto">
					{/* left arrow (outside grid) */}
					<button
						className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-blue-600 text-white rounded-full p-2 shadow hover:bg-blue-700 mr-4"
						onClick={() =>
							setCurrent((p) => (p - 1 + totalSlides) % totalSlides)
						}
						aria-label="Previous testimonials"
					>
						&#8592;
					</button>

					{/* grid */}
					<div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-700">
						{visible.map((t, i) => (
							<div
								key={i}
								className="bg-blue-50 p-6 rounded-lg shadow-md text-left flex flex-col items-start gap-4"
							>
								<p className="text-gray-700 italic mb-2">
									&quot;{t.feedback}&quot;
								</p>
								<h4 className="text-blue-700 font-semibold">
									{t.name}
								</h4>
							</div>
						))}
					</div>

					{/* right arrow (outside grid) */}
					<button
						className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-blue-600 text-white rounded-full p-2 shadow hover:bg-blue-700 ml-4"
						onClick={() =>
							setCurrent((p) => (p + 1) % totalSlides)
						}
						aria-label="Next testimonials"
					>
						&#8594;
					</button>
				</div>

				{/* text carousel dots */}
				<div className="mt-6 flex justify-center gap-2">
					{Array.from({ length: totalSlides }).map((_, idx) => (
						<button
							key={idx}
							onClick={() => setCurrent(idx)}
							className={`w-3 h-3 rounded-full ${
								idx === current ? 'bg-blue-600' : 'bg-gray-300'
							}`}
						></button>
					))}
				</div>
			</div>
		</section>
	);
}