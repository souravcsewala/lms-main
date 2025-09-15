'use client';

import { useState } from 'react';

const accordionData = [
  {
    title: 'Day 1 - 23rd October',
    sessions: {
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
        ['Teaching', 'i) RESPIRATORY ii) CARDIO VASCULAR iii) ABDOMINAL iv) NEUROLOGY'],
      ],
    },
  },
  {
    title: 'Day 2 - 24th October',
    sessions: {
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
        ['Teaching', 'Communication Brief Clinical Consultation (BCC)'],
      ],
    },
  },
  {
    title: 'Day 3 - 25th October',
    sessions: {
      morning: [
        ['Teaching', 'All stations with patient-based teaching'],
        ['Talk', 'Integrated Clinical Scenarios'],
        ['Tea Break', 'Refreshment break'],
        ['Bed Site Teaching', 'Focused IC Stations'],
      ],
      afternoon: [
        ['Lunch Break', 'Meal break'],
        ['Teaching', 'Circuit-based preparation'],
      ],
    },
  },
  {
    title: 'Day 4 - 26h October',
    sessions: {
      morning: [
        ['Mock Exam', 'Simulated PACES Mock Exam'],
        ['Tea Break', 'Refreshment break'],
      ],
      afternoon: [
        ['Lunch Break', 'Meal break'],
        ['Feedback', 'One-to-one performance review & feedback'],
      ],
    },
  },
];

function Accordion({ title, sessions, isOpen, onClick }) {
  return (
    <div className="border border-gray-200 rounded-lg">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center px-4 py-3 bg-blue-100 hover:bg-blue-200 transition rounded-t-lg"
      >
        <span className="font-semibold text-blue-800">{title}</span>
        <span>{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && (
        <div className="px-4 py-4 bg-white space-y-4">
          <div>
            <h4 className="font-bold text-lg text-gray-700 mb-2">☀️ Morning Session</h4>
            <table className="w-full text-left table-auto border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 border">Session</th>
                  <th className="p-2 border">Description</th>
                </tr>
              </thead>
              <tbody>
                {sessions.morning.map(([session, desc], idx) => (
                  <tr key={idx}>
                    <td className="p-2 border">{session}</td>
                    <td className="p-2 border">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h4 className="font-bold text-lg text-gray-700 mb-2">🌙 Afternoon Session</h4>
            <table className="w-full text-left table-auto border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 border">Session</th>
                  <th className="p-2 border">Description</th>
                </tr>
              </thead>
              <tbody>
                {sessions.afternoon.map(([session, desc], idx) => (
                  <tr key={idx}>
                    <td className="p-2 border">{session}</td>
                    <td className="p-2 border">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Schedule() {
  const [openAccordion, setOpenAccordion] = useState(null);

  return (
    <div className="space-y-4">
      {accordionData.map((day, index) => (
        <Accordion
          key={index}
          title={day.title}
          sessions={day.sessions}
          isOpen={openAccordion === index}
          onClick={() => setOpenAccordion(openAccordion === index ? null : index)}
        />
      ))}
    </div>
  );
}


