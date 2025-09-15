'use client';

import React, { useState } from 'react';

const scheduleData = [
	{
		date: '23rd Oct',
		title: 'Day-1, 23rd October',
		morning: [
			['Registration', 'Participant check-in and registration'],
			['Talk', 'Overview of PACES Exam Carousel'],
			['Talk', 'Communication Skill'],
			['Talk', 'Brief Clinical Consultation (BCC)'],
			['Talk', 'PACES Cardiology Station Overview'],
			['Talk', 'PACES Gastroenterology Station Overview'],
			['Talk', 'PACES Neurology Station Overview'],
			['Tea Break', 'Refreshment break'],
		],
		afternoon: [
			['Lunch Break', 'All Four Stations'],
			[
				'Teaching',
				'i) RESPIRATORY ii) CARDIO VASCULAR iii) ABDOMINAL iv) NEUROLOGY',
			],
		],
	},
	{
		date: '24th Oct',
		title: 'Day-2, 24th October',
		morning: [
			['Registration', 'Day 2 check-in'],
			['Talk', 'How to score good marks in PACES examination'],
			['Talk', 'How to approach focus cardiological examination - MVR'],
			['Talk', 'How to approach RA ILD Case'],
			['Tea Break', 'Refreshment break'],
			['Bed Site Teaching', 'All Four Stations'],
		],
		afternoon: [
			['Lunch Break', 'Meal break'],
			['Teaching', 'Communication & Brief Clinical Consultation (BCC)'],
		],
	},
	{
		date: '25th Oct',
		title: 'Day-3, 25th October',
		morning: [
			['Registration', 'Day 3 check-in'],
			['Talk', 'How to approach neurological case - Monoplegia'],
			['Talk', 'How to approach gastroenterological case - CLD'],
			['Talk', 'How to approach RA ILD Case'],
			['Tea Break', 'Refreshment break'],
			['Bed Site Teaching', 'All Four Stations'],
		],
		afternoon: [
			['Lunch Break', 'Meal break'],
			['Teaching', 'Communication & Brief Clinical Consultation (BCC)'],
		],
	},
	{
		date: '26th Oct',
		title: 'Day-4, 26th October',
		morning: [
			['Registration', 'Day 4 check-in'],
			['Talk', 'Overview of PACES Mock Test'],
			['Talk', 'Tips & Tricks for PACES Examination'],
			['Talk', 'How to tackle difficult questions'],
			['Tea Break', 'Refreshment Break'],
		],
		afternoon: [
			['Bed Site Mock Exam', 'Mock exam preparations'],
			['Mock Exam', 'All 6 Stations'],
			['Lunch Break', 'Continuation of mock examinations'],
			['Mock Exam', 'All 6 Stations'],
			['Evening', 'Individual Mock Assessment Declaration Session'],
		],
	},
];

const SessionTable = ({ title, sessions }) => (
	<div className="mb-8">
		<h3 className="text-lg font-semibold mb-2 text-blue-700 flex items-center">
			🕒 <span className="ml-2">{title}</span>
		</h3>
		<table className="w-full border border-gray-300 rounded-lg text-sm overflow-hidden">
			<thead className="bg-gray-100 text-gray-600">
				<tr>
					<th className="text-left px-4 py-2">SESSION</th>
					<th className="text-left px-4 py-2">DESCRIPTION</th>
				</tr>
			</thead>
			<tbody>
				{sessions.map(([session, desc], idx) => (
					<tr key={idx} className="border-t border-gray-200">
						<td className="px-4 py-2 text-gray-800 font-medium">{session}</td>
						<td className="px-4 py-2 text-gray-600">{desc}</td>
					</tr>
				))}
			</tbody>
		</table>
	</div>
);

export default function Schedule() {
	const [activeIndex, setActiveIndex] = useState(0);
	const currentDay = scheduleData[activeIndex];

	return (
		<section className="py-14 px-4 bg-gradient-to-br from-blue-50 via-white to-blue-100 text-gray-800">
			<div className="max-w-6xl mx-auto">
				<h2 className="text-3xl md:text-4xl font-extrabold text-center text-blue-900 mb-3 drop-shadow">
					MRCP PACES Course Schedule
				</h2>
				<div className="text-lg md:text-xl text-center text-blue-700 font-medium mb-10">
					Comprehensive 4-day program covering all aspects of the PACES
					examination
				</div>

				{/* Tabs */}
				<div className="flex flex-wrap justify-center gap-4 mb-10">
					{scheduleData.map((item, index) => (
						<button
							key={index}
							onClick={() => setActiveIndex(index)}
							className={`px-6 py-2 rounded-full text-base font-semibold border-2 transition duration-200 shadow-sm
                ${
									activeIndex === index
										? 'bg-gradient-to-r from-orange-400 to-orange-500 text-white border-orange-500 scale-110 shadow-lg'
										: 'bg-white text-blue-800 border-blue-200 hover:bg-orange-50 hover:border-orange-400'
								}
              `}
							style={{
								minWidth: '120px',
								letterSpacing: '0.5px',
							}}
						>
							<span className="flex items-center justify-center gap-2">
								{item.date}
							</span>
						</button>
					))}
				</div>

				{/* Selected Day Schedule */}
				<div className="bg-white/80 rounded-xl shadow p-6 md:p-10">
					<h3 className="text-2xl font-bold text-blue-800 mb-6 text-center">
						{currentDay.title}
					</h3>
					<SessionTable title="Morning Session" sessions={currentDay.morning} />
					<SessionTable title="Afternoon Session" sessions={currentDay.afternoon} />
				</div>
			</div>
		</section>
	);
}

