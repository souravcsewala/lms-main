'use client';
import Image from 'next/image';
import { FaClock, FaStethoscope, FaCalendarAlt, FaMapMarkerAlt, FaStar, FaUserMd, FaUsers, FaCheckCircle, FaChalkboardTeacher } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { prodServerUrl } from '../../global/server';
import Schedule from './schedule';

const registrationOptions = [
  { type: 'Full Course', price: 60000 },
  { type: 'Only Practice(Day-03)', price: 40000 },
  { type: 'Only Mock Exam(Final Day)', price: 30000 },
  { type: 'Observer(Day-03 & Final Day)', price: 10000 },
];


export default function PacesPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedOption, setSelectedOption] = useState(registrationOptions[0]);
  const [razorpayKey, setRazorpayKey] = useState(null);
  const [paypalClientId, setPaypalClientId] = useState(null);
  const manualCourseId = 'mrcp-paces-sep-2025';
  const [isPayPalLoaded, setIsPayPalLoaded] = useState(false);
  const [isPayPalLoading, setIsPayPalLoading] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const { isAuthenticated, userId, fullName, email, phone, accessToken } = useSelector((state) => state.auth);
  const router = useRouter();

  useEffect(() => {
    if (document.getElementById('razorpay-sdk')) return;
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.id = 'razorpay-sdk';
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    const fetchRazorpayKey = async () => {
      try {
        const response = await axios.get(`${prodServerUrl}/send-razopay-key`);
        setRazorpayKey(response.data.key);
      } catch (error) {
        console.error('Error fetching Razorpay key:', error.message);
      }
    };
    if (accessToken) fetchRazorpayKey();
  }, [accessToken]);

  useEffect(() => {
    const fetchPaypalClientId = async () => {
      try {
        const response = await axios.get(`${prodServerUrl}/send-paypal-key`);
        if (response.data.success) setPaypalClientId(response.data.clientId);
      } catch (error) {
        console.error('PayPal ID fetch failed:', error.message);
      }
    };
    if (accessToken) fetchPaypalClientId();
  }, [accessToken]);

  useEffect(() => {
    if (!paypalClientId) return;
    const script = document.createElement('script');
    script.src = `https://www.paypal.com/sdk/js?client-id=${paypalClientId}&currency=${selectedCurrency}`;
    script.async = true;
    script.id = 'paypal-sdk';
    script.onload = () => {
      setIsPayPalLoaded(true);
      setIsPayPalLoading(false);
    };
    script.onerror = () => {
      setIsPayPalLoaded(false);
      setIsPayPalLoading(false);
      alert('PayPal SDK loading failed.');
    };
    document.body.appendChild(script);
    return () => {
      const existing = document.getElementById('paypal-sdk');
      if (existing) existing.remove();
    };
  }, [selectedCurrency, paypalClientId]);

  const handleEnroll = async (courseId, courseTitle, coursePrice, paymentGateway) => {
    if (!accessToken || !isAuthenticated) {
      alert("You have to login first to enroll course");
      router.push(`/auth?courseId=${courseId}`);
      return;
    }

    try {
      const res = await axios.post(
        `${prodServerUrl}/create-order`,
        {
          amount: paymentGateway === 'razorpay' ? coursePrice * 100 : coursePrice,
          currency: paymentGateway === 'razorpay' ? 'INR' : selectedCurrency,
          courseId,
          userId,
          paymentGateway,
        },
        { headers: { 'Content-Type': 'application/json' } }
      );

      const order = res.data.order;

      if (paymentGateway === 'razorpay') {
        const options = {
          key: razorpayKey,
          amount: order.amount,
          currency: order.currency,
          name: 'MRCP PACES Course',
          description: 'Course Enrollment',
          order_id: order.id,
          handler: () => alert('Payment completed. Awaiting confirmation.'),
          prefill: { name: fullName, email, contact: phone },
          theme: { color: '#3399cc' },
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else if (paymentGateway === 'paypal' && order.approveLink && isPayPalLoaded) {
        window.open(order.approveLink, '_blank');
      }
    } catch (err) {
      console.error('Enrollment error:', err.message);
      alert('Enrollment failed.');
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
       {/* Banner Section */}
      <section className="bg-gradient-to-br from-[#002C66] via-[#017E99] to-[#00BCD4] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold leading-tight">
              MRCP PACES COURSE <br />
              <span className="text-3xl">(4 Days)</span>
            </h1>
            <p>
              This intensive 4-day MRCP PACES course is ideal for candidates preparing for their PACES
              examination. The course covers hands-on practice, mock exams, and focused clinical scenarios
              delivered by expert faculty.
            </p>
            <div className="flex space-x-6 text-white text-sm">
              <div className="flex items-center gap-2">
                <FaClock className="text-lg" /> 6 month
              </div>
              <div className="flex items-center gap-2">
                <FaUsers className="text-lg" /> 172+ Students
              </div>
            </div>
          </div>
          <div className="w-full h-auto flex justify-center md:justify-end">
            <Image
              src="/mrcp_paces_2025.jpeg"
              alt="Doctor"
              width={400}
              height={400}
              className="rounded-lg object-contain"
            />
          </div>
        </div>
      </section>

      {/* Tab Section */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="border-b border-gray-300 mb-6">
          <nav className="flex space-x-4">
            <button
              onClick={() => setActiveTab("overview")}
              className={`px-4 py-2 font-medium ${
                activeTab === "overview"
                  ? "text-blue-700 border-b-2 border-blue-700"
                  : "text-gray-500 hover:text-blue-700"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("schedule")}
              className={`px-4 py-2 font-medium ${
                activeTab === "schedule"
                  ? "text-blue-700 border-b-2 border-blue-700"
                  : "text-gray-500 hover:text-blue-700"
              }`}
            >
              Schedule
            </button>
          </nav>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Left Content */}
          <div className="md:col-span-2 space-y-6">
            {activeTab === "overview" && (
<div className="space-y-6 text-gray-800">
      <h2 className="text-3xl font-bold text-blue-900">MRCP PACES Course at KPC Medical College</h2>

      <p className="text-base">
        Specialized 4-day intensive training for MRCP PACES examinations with proven success strategies and real case discussions at 
        <span className="font-semibold text-blue-800"> K.P.C. Medical College & Hospital, Kolkata (INDIA)</span>.
      </p>

      <div className="flex items-center gap-2 text-base text-gray-700">
        <FaCalendarAlt className="text-blue-600" />
        <span>23rd - 26th October, 2025</span>
      </div>

      <div className="flex items-center gap-2 text-base text-gray-700">
        <FaMapMarkerAlt className="text-red-600" />
        <span>K.P.C. Medical College & Hospital, Kolkata (INDIA).<br/> Address :- 1F, Raja Subodh Chandra Mullick Road
Jadavpur, Kolkata 700032, W.B., India</span>
      </div>

      <div className="text-base text-gray-800">
        <span className="font-semibold">In Association with:</span> KPC Medical College & Farz Auxiliar Academy
      </div>

      <div>
        <h3 className="text-2xl font-semibold text-blue-600 mt-6 mb-2 flex items-center gap-2">
          <FaStar className="text-yellow-500" />
          Key Highlights
        </h3>
        <ul className="list-none space-y-2">
          <li className="flex items-center gap-2">
            <FaUsers className="text-blue-600" />
            <span><strong>1:3 Practice Ratio</strong> — More hands-on time per candidate</span>
          </li>
          <li className="flex items-center gap-2">
            <FaStethoscope className="text-blue-600" />
            <span>Practice under <strong>new PACES format</strong></span>
          </li>
          <li className="flex items-center gap-2">
            <FaChalkboardTeacher className="text-blue-600" />
            <span><strong>70+ Real Cases</strong> discussion with experts</span>
          </li>
          <li className="flex items-center gap-2">
            <FaUserMd className="text-blue-600" />
            <span><strong>1:1 Mock Exam</strong> with personal attention</span>
          </li>
          <li className="flex items-center gap-2">
            <FaCalendarAlt className="text-blue-600" />
            <span><strong>Full Day Mock Exam</strong> (New PACES format)</span>
          </li>
          <li className="flex items-center gap-2">
            <FaCheckCircle className="text-blue-600" />
            <span><strong>Post-Course Mentorship Support</strong></span>
          </li>
          <li className="flex items-center gap-2">
            <FaStar className="text-blue-600" />
            <span><strong>100% Expert Guidance</strong></span>
          </li>
          <li className="flex items-center gap-2">
            <FaUserMd className="text-blue-600" />
            <span><strong>Individual Mock Assessment Feedback</strong></span>
          </li>
        </ul>
      </div>
    </div>

            )}

            {activeTab === "schedule" && <Schedule />}
          </div>

      {/* Add your banner, tabs, and overview content here (already handled) */}

      {/* Pricing */}
      <div className="bg-gray-50 p-6 rounded-lg shadow-md mt-10 max-w-md mx-auto">
        <h3 className="text-xl font-bold mb-4">Choose Registration Type</h3>
        <select
          className="w-full border rounded px-4 py-2 mb-4"
          onChange={(e) =>
            setSelectedOption(registrationOptions.find((opt) => opt.type === e.target.value))
          }
          value={selectedOption.type}
        >
          {registrationOptions.map((opt) => (
            <option key={opt.type} value={opt.type}>
              {opt.type}
            </option>
          ))}
        </select>
        
<div className="text-lg font-bold mb-4">
  <span className="text-gray-700">Course Price: </span>
  <span className="text-2xl text-green-600">₹{selectedOption.price}</span>
</div>

        <button
          onClick={() =>
            handleEnroll(manualCourseId, selectedOption.type, selectedOption.price, 'razorpay')
          }
          className="w-full py-3 rounded-lg font-semibold bg-[#1ba5af] text-white hover:bg-[#022C53] mb-3"
        >
          Pay with Razorpay
        </button>

        <button
          onClick={() => setShowCurrencyDropdown(true)}
          className="w-full py-3 rounded-lg font-semibold bg-[#1ba5af] text-white hover:bg-[#022C53]"
        >
          Pay with PayPal
        </button>

        {showCurrencyDropdown && (
          <div className="flex items-center gap-2 mt-4">
            <select
              value={selectedCurrency}
              onChange={(e) => {
                setSelectedCurrency(e.target.value);
                setIsPayPalLoaded(false);
                setIsPayPalLoading(true);
              }}
              className="w-full px-3 py-2 rounded-lg bg-gray-100"
            >
              {['USD', 'GBP', 'EUR'].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <button
              onClick={() =>
                handleEnroll(manualCourseId, selectedOption.type, selectedOption.price, 'paypal')
              }
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                isPayPalLoading || !isPayPalLoaded
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-[#1ba5af] text-white hover:bg-[#022C53]'
              }`}
            >
              {isPayPalLoading ? 'Loading...' : 'Confirm PayPal Payment'}
            </button>
          </div>
        )}

        <p className="text-xs text-center mt-4 text-gray-600">
          For <b>Indian residents</b>, use <span className="text-[#1ba5af] font-semibold">Razorpay</span>.
          <br />
          For <b>international users</b>, use <span className="text-[#1ba5af] font-semibold">PayPal</span>.
        </p>
      </div>
    </div>
    </div>
    </div>
  );
}
