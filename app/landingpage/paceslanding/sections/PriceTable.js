'use client';

export default function PriceTable() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-white py-14 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Main Heading above the section */}
        <h2 className="text-4xl font-extrabold text-center text-blue-800 mb-8 drop-shadow">
          MRCP PACES Course Price Structure
        </h2>
        {/* Table Heading in a styled div */}
        <div className="bg-orange-500 text-white text-2xl font-bold text-center py-4 rounded-t-xl drop-shadow">
          Early Bird Registration Offer!
        </div>

        <div className="overflow-auto max-h-[440px] rounded-b-xl shadow-sm border border-blue-200 bg-white">
          <table className="min-w-[700px] w-full border-collapse text-blue-900">
            <thead>
              <tr className="bg-blue-100">
                <th className="p-4 border-b-2 border-blue-200 font-bold text-left rounded-tl-xl">Registration Category</th>
                <th className="p-4 border-b-2 border-blue-200 font-bold text-left">Early Bird Offer</th>
                <th className="p-4 border-b-2 border-blue-200 font-bold text-left">Mid Early Bird Offer</th>
                <th className="p-4 border-b-2 border-blue-200 font-bold text-left">Regular Registration</th>
                <th className="p-4 border-b-2 border-blue-200 font-bold text-left rounded-tr-xl">Spot Registration</th>
              </tr>
              <tr className="bg-blue-50 text-blue-700 text-sm font-medium">
                <td className="border-b border-blue-100 p-2"></td>
                <td className="border-b border-blue-100 p-2">Till 16th June 2025</td>
                <td className="border-b border-blue-100 p-2">Till 16th July 2025</td>
                <td className="border-b border-blue-100 p-2">Till 10th Sept. 2025</td>
                <td className="border-b border-blue-100 p-2">At Venue</td>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-blue-50 transition">
                <td className="border-b border-blue-100 p-4 font-semibold">Full Course</td>
                <td className="border-b border-blue-100 p-4">INR <span className="font-bold text-blue-700">60,000</span></td>
                <td className="border-b border-blue-100 p-4">INR <span className="font-bold text-blue-700">70,000</span></td>
                <td className="border-b border-blue-100 p-4">INR <span className="font-bold text-blue-700">80,000</span></td>
                <td className="border-b border-blue-100 p-4">INR <span className="font-bold text-blue-700">85,000</span></td>
              </tr>
              <tr className="hover:bg-blue-50 transition">
                <td className="border-b border-blue-100 p-4 font-semibold">Only Practice (Day 03)</td>
                <td className="border-b border-blue-100 p-4">INR <span className="font-bold text-blue-700">40,000</span></td>
                <td className="border-b border-blue-100 p-4">INR <span className="font-bold text-blue-700">50,000</span></td>
                <td className="border-b border-blue-100 p-4">INR <span className="font-bold text-blue-700">60,000</span></td>
                <td className="border-b border-blue-100 p-4">INR <span className="font-bold text-blue-700">65,000</span></td>
              </tr>
              <tr className="hover:bg-blue-50 transition">
                <td className="border-b border-blue-100 p-4 font-semibold">Only Mock Exam (Final Day)</td>
                <td className="border-b border-blue-100 p-4">INR <span className="font-bold text-blue-700">30,000</span></td>
                <td className="border-b border-blue-100 p-4">INR <span className="font-bold text-blue-700">40,000</span></td>
                <td className="border-b border-blue-100 p-4">INR <span className="font-bold text-blue-700">50,000</span></td>
                <td className="border-b border-blue-100 p-4">INR <span className="font-bold text-blue-700">55,000</span></td>
              </tr>
              <tr className="hover:bg-blue-50 transition">
                <td className="p-4 font-semibold">Observer (Day 03 & Final Day)</td>
                <td className="p-4">INR <span className="font-bold text-blue-700">10,000</span></td>
                <td className="p-4">INR <span className="font-bold text-blue-700">15,000</span></td>
                <td className="p-4">INR <span className="font-bold text-blue-700">20,000</span></td>
                <td className="p-4">INR <span className="font-bold text-blue-700">25,000</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 text-left text-gray-700 text-base font-medium  mx-auto">
          Fees are inclusive of all Taxes.<br />
          Registration Includes:
          <ul className="list-disc list-inside mt-2 mb-2 font-normal text-blue-800">
            <li>i) Breakfast, Lunch &amp; Evening Snacks</li>
            <li>ii) Observer Registration doesn’t include practice or mock exams – Case Observation only</li>
          </ul>
          <span className="block text-sm italic mt-2">
            * Early bird offers are subject to availability.
          </span>
        </div>
      </div>
    </section>
  );
}
