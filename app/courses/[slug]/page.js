"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { FaClock, FaUsers, FaPlay, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import CourseEnquiry from '@/components/CourseEnquiry';
import ReactPlayer from 'react-player';
import { useDispatch, useSelector } from 'react-redux';
import { loadAuthStateFromStorage } from '../../redux/slices/authslice';
import { prodServerUrl } from '../../global/server';
import PacesSchedule from '../../specialcourses/paces/schedule';

import CoursePopup from '@/component/popup/CoursePopup';
import { getCourseFaqComponent } from '@/components/coursefaq/CourseFaqByCategory';
import LeadPopup from '@/component/popup/LeadPopup';

const CourseDetailPage = () => {
  const { slug } = useParams();
  const [courseId, setCourseId] = useState(null);
  const [course, setCourse] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [couponCode, setCouponCode] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [coupon, setCoupon] = useState(null);
  const [referralCoupon, setReferralCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [referralError, setReferralError] = useState('');
  const [discountedPrice, setDiscountedPrice] = useState(null);
  const [razorpayKey, setRazorpayKey] = useState(null);
  const [paypalClientId, setPaypalClientId] = useState(null);
  const [isPayPalLoaded, setIsPayPalLoaded] = useState(false);
  const [isPayPalLoading, setIsPayPalLoading] = useState(false);
  const [enrollmentStatus, setEnrollmentStatus] = useState({
    enrolled: false,
    expiryDate: null,
    isExpired: false,
  });
  const [coupons, setCoupons] = useState([]);
  const [examSchedules, setExamSchedules] = useState([]);
  const [studentCount, setStudentCount] = useState(0);
  const [curriculum, setCurriculum] = useState([]);
  const [totalLessons, setTotalLessons] = useState(0);
  const [expandedModules, setExpandedModules] = useState({});
  const [displayCurrency, setDisplayCurrency] = useState('USD');
  const [paymentCurrency, setPaymentCurrency] = useState('');
  const [countryCode, setCountryCode] = useState('IN');
  const [conversionRate, setConversionRate] = useState(1);
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [selectedRegistrationIndex, setSelectedRegistrationIndex] = useState(null);
  
  // Add state for CoursePopup
  const [showCoursePopup, setShowCoursePopup] = useState(false);
  const [showLeadPopup, setShowLeadPopup] = useState(false);

  const getBasePrice = () => {
    const isPaces = course?.category === 'mrcp-paces';
    const raw = isPaces ? selectedRegistration?.price : course?.price;
    const num = Number(raw ?? 0);
    return Number.isFinite(num) ? num : 0;
  };

  const getEffectivePrice = () => {
    const price = discountedPrice;
    if (price === null || price === undefined || Number.isNaN(Number(price))) {
      return getBasePrice();
    }
    return Number(price);
  };

  const dispatch = useDispatch();
  const router = useRouter();
  const { isAuthenticated, email, phone, fullName, userId, accessToken } = useSelector((state) => state.auth);

  useEffect(() => {
    let count = 0;
    const targetCount = 171;
    const increment = Math.ceil(targetCount / 50);
    const interval = setInterval(() => {
      count += increment;
      if (count >= targetCount) {
        setStudentCount(targetCount);
        clearInterval(interval);
      } else {
        setStudentCount(count);
      }
    }, 60);
    return () => clearInterval(interval);
  }, []);

  // Show LeadPopup 10 seconds after page load
  useEffect(() => {
    const timerId = setTimeout(() => setShowLeadPopup(true), 10000);
    return () => clearTimeout(timerId);
  }, []);

  useEffect(() => {
    dispatch(loadAuthStateFromStorage());
  }, [dispatch]);

  useEffect(() => {
    const fetchCurrencyData = async () => {
      try {
        const response = await axios.get(`${prodServerUrl}/location-wise-currency`);
        if (response.data.success) {
          setCountryCode(response.data.country);
          setConversionRate(response.data.conversionRate || 1);
          setDisplayCurrency(response.data.currencyCode || 'USD');
        } else {
          console.error('Failed to fetch currency data:', response.data.message);
          setDisplayCurrency('USD');
          setConversionRate(1);
          setCountryCode('IN');
        }
      } catch (error) {
        console.error('Error fetching currency data:', error.message);
        setDisplayCurrency('USD');
        setConversionRate(1);
        setCountryCode('IN');
      }
    };

    fetchCurrencyData();
  }, []);

  useEffect(() => {
    const loadRazorpayScript = () => {
      if (document.getElementById('razorpay-sdk')) {
        console.log('Razorpay SDK already loaded.');
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.id = 'razorpay-sdk';
      document.body.appendChild(script);
      script.onload = () => console.log('Razorpay SDK loaded successfully.');
      script.onerror = () => console.error('Failed to load Razorpay SDK.');
    };

    if (countryCode === 'IN') loadRazorpayScript();
  }, [countryCode]);

  useEffect(() => {
    const fetchPaypalClientId = async () => {
      try {
        const response = await axios.get(`${prodServerUrl}/send-paypal-key`, {
          headers: {
            'Content-Type': 'application/json; charset=UTF-8',
          },
        });
        if (response.data.success) {
          setPaypalClientId(response.data.clientId);
          console.log('PayPal client ID fetched successfully:', response.data.clientId);
        } else {
          console.error('Failed to fetch PayPal client ID:', response.data.message);
          alert('Failed to fetch PayPal client ID: ' + response.data.message);
        }
      } catch (error) {
        console.error('Error fetching PayPal client ID:', error.message);
        alert('Error fetching PayPal client ID. Please try again.');
      }
    };

    if (countryCode !== 'IN') fetchPaypalClientId();
  }, [countryCode]);

  useEffect(() => {
    const loadPayPalScript = () => {
      if (!paypalClientId || !paymentCurrency) {
        console.log('PayPal client ID or payment currency not available yet.');
        setIsPayPalLoaded(false);
        return;
      }

      const existingScript = document.getElementById('paypal-sdk');
      if (existingScript) {
        existingScript.remove();
        setIsPayPalLoaded(false);
      }

      setIsPayPalLoading(true);
      const script = document.createElement('script');
      script.src = `https://www.paypal.com/sdk/js?client-id=${paypalClientId}&currency=${paymentCurrency}`;
      script.async = true;
      script.id = 'paypal-sdk';
      document.body.appendChild(script);

      script.onload = () => {
        console.log(`PayPal SDK loaded successfully for ${paymentCurrency}.`);
        setIsPayPalLoaded(true);
        setIsPayPalLoading(false);
      };

      script.onerror = () => {
        console.error('Failed to load PayPal SDK.');
        setIsPayPalLoaded(false);
        setIsPayPalLoading(false);
        alert('PayPal SDK loading timed out. Please try again.');
      };
    };

    if (countryCode !== 'IN' && paymentCurrency) loadPayPalScript();

    return () => {
      const script = document.getElementById('paypal-sdk');
      if (script) script.remove();
    };
  }, [paymentCurrency, paypalClientId, countryCode]);

  useEffect(() => {
    const fetchRazorpayKey = async () => {
      try {
        const response = await axios.get(`${prodServerUrl}/send-razopay-key`, {
          headers: {
            'Content-Type': 'application/json; charset=UTF-8',
          },
        });
        setRazorpayKey(response.data.key);
      } catch (error) {
        console.error('Error fetching Razorpay key:', error.message);
      }
    };

    if (countryCode === 'IN') fetchRazorpayKey();
  }, [countryCode]);

  useEffect(() => {
    const fetchCourseIdBySlug = async () => {
      try {
        const response = await axios.get(`${prodServerUrl}/get-course-id-by-slug/${slug}`);
        if (response.data.success) {
          setCourseId(response.data.courseId);
        } else {
          console.error('Course not found for slug:', slug);
        }
      } catch (error) {
        console.error('Error fetching course ID by slug:', error.message);
      }
    };

    if (slug) fetchCourseIdBySlug();
  }, [slug]);

  useEffect(() => {
    const fetchEnrollmentStatus = async () => {
      try {
        const statusResponse = await axios.get(`${prodServerUrl}/enrollment-status/${courseId}/${userId}`, {
          headers: {
            'Content-Type': 'application/json; charset=UTF-8',
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (statusResponse.data.success) {
          setEnrollmentStatus({
            enrolled: statusResponse.data.enrolled,
            expiryDate: statusResponse.data.expiryDate ? new Date(statusResponse.data.expiryDate) : null,
            isExpired: statusResponse.data.isExpired,
          });
        }
      } catch (error) {
        console.error('Error fetching enrollment status:', error.message);
      }
    };

    if (courseId && accessToken && userId) fetchEnrollmentStatus();
  }, [courseId, accessToken, userId]);

  useEffect(() => {
    const fetchCourseDetails = async () => {
      try {
        const courseResponse = await axios.get(`${prodServerUrl}/details/course/${courseId}`);
        if (courseResponse.data.success) {
          const courseData = courseResponse.data.data;
          setCourse(courseData);
          if (
            courseData.category === 'mrcp-paces' &&
            Array.isArray(courseData.registrationOptions) &&
            courseData.registrationOptions.length > 0
          ) {
            const activeIndex = courseData.registrationOptions.findIndex((opt) => opt.isActive);
            const indexToUse = activeIndex >= 0 ? activeIndex : 0;
            const activeOption = courseData.registrationOptions[indexToUse];
            setSelectedRegistration(activeOption);
            setSelectedRegistrationIndex(indexToUse);
            setDiscountedPrice(Number(activeOption.price ?? 0));
          } else {
            setDiscountedPrice(Number(courseData.price ?? 0));
          }
        } else {
          console.error('Course not found');
        }
      } catch (error) {
        console.error('Error fetching course details:', error.message);
      }
    };

    if (courseId) fetchCourseDetails();
  }, [courseId]);

  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const couponResponse = await axios.get(`${prodServerUrl}/get-coupon/${courseId}`);
        if (couponResponse.data.success && couponResponse.data.data.length > 0) {
          setCoupons(couponResponse.data.data);
        }
      } catch (error) {
        console.error('Error fetching coupons:', error.message);
      }
    };

    if (courseId) fetchCoupons();
  }, [courseId]);

  useEffect(() => {
    const fetchExamSchedules = async () => {
      try {
        const response = await axios.get(`${prodServerUrl}/get/exam-date/${courseId}`);
        if (response.data.message === 'Exam schedules retrieved successfully') {
          setExamSchedules(response.data.examSchedules);
        }
      } catch (error) {
        console.error('Error fetching exam schedules:', error.message);
      }
    };

    if (courseId) fetchExamSchedules();
  }, [courseId]);

  useEffect(() => {
    const fetchCurriculum = async () => {
      try {
        const response = await axios.get(`${prodServerUrl}/get/curriculum/${courseId}`);
        if (response.data.success) {
          const formattedCurriculum = response.data.data.map((module) => ({
            ...module,
            totalVideos: module.prelectures.length + module.lectures.length,
          }));
          setCurriculum(formattedCurriculum);
          setTotalLessons(response.data.totalLessons);

          const initialExpandedState = {};
          response.data.data.forEach((module, index) => {
            initialExpandedState[index] = false;
          });
          setExpandedModules(initialExpandedState);
        }
      } catch (error) {
        console.error('Error fetching curriculum:', error.message);
      }
    };

    if (courseId) fetchCurriculum();
  }, [courseId]);

  const fetchCoupons = async () => {
    try {
      const response = await axios.get(`${prodServerUrl}/get-coupon/${courseId}`);
      if (response.data.success && response.data.data.length > 0) {
        return response.data.data;
      }
      return [];
    } catch (error) {
      console.error('Error fetching coupons:', error.message);
      return [];
    }
  };

  const applyCoupon = async (code) => {
    setCouponError('');
    setCoupon(null);
    setReferralCoupon(null);
    setReferralCode('');
    setReferralError('');
    const basePrice = getBasePrice();
    setDiscountedPrice(basePrice);

    if (!code) {
      setCouponError('Please select a coupon.');
      return;
    }

    const coupons = await fetchCoupons();
    const currentDate = new Date();

    const validCoupon = coupons.find(
      (c) =>
        c.code.toUpperCase() === code.toUpperCase() &&
        c.isActive &&
        new Date(c.startDate) <= currentDate &&
        new Date(c.endDate) >= currentDate &&
        (c.maxUsage === 0 || c.usedCount < c.maxUsage)
    );

    if (!validCoupon) {
      setCouponError('Invalid or expired coupon.');
      return;
    }

    setCoupon(validCoupon);
    setCouponCode(code);

    const basePriceForDiscount = getBasePrice();
    let newPrice = basePriceForDiscount;
    if (validCoupon.discountType === 'percentage') {
      newPrice = basePriceForDiscount * (1 - Number(validCoupon.discountValue) / 100);
    } else if (validCoupon.discountType === 'fixed') {
      newPrice = basePriceForDiscount - Number(validCoupon.discountValue);
    }

    newPrice = Math.max(0, Number(newPrice.toFixed(2)));
    setDiscountedPrice(newPrice);
  };

  const applyReferralCode = async () => {
    if (!isAuthenticated) {
      alert('You must be logged in to apply a referral code.');
      router.push(`/login?slug=${slug}`);
      return;
    }

    setReferralError('');
    setCouponError('');
    setCoupon(null);
    setReferralCoupon(null);
    const basePrice = getBasePrice();
    setDiscountedPrice(basePrice);

    if (!referralCode) {
      setReferralError('Please enter a referral code.');
      return;
    }

    try {
      const response = await axios.post(
        `${prodServerUrl}/get-referral-code`,
        {
          referralCode: referralCode,
          userEmail: email,
          courseId: courseId,
        },
        {
          headers: {
            'Content-Type': 'application/json; charset=UTF-8',
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (response.data.success) {
        const { discountType, discountValue } = response.data.data;
        setReferralCoupon({ referralCode, discountType, discountValue });

        const basePriceForDiscount = getBasePrice();
        let newPrice = basePriceForDiscount;
        if (discountType === 'percentage') {
          newPrice = basePriceForDiscount * (1 - Number(discountValue) / 100);
        } else if (discountType === 'fixed') {
          newPrice = basePriceForDiscount - Number(discountValue);
        }

        newPrice = Math.max(0, Number(newPrice.toFixed(2)));
        setDiscountedPrice(newPrice);
      } else {
        setReferralError(response.data.message || 'Failed to fetch referral code details.');
      }
    } catch (error) {
      setReferralError(error.response?.data?.message || 'Error fetching referral code details.');
      console.error('Error fetching referral code:', error.message);
    }
  };

  const handleEnroll = async (courseId, courseTitle, coursePrice, paymentGateway) => {
    if (!isAuthenticated) {
      alert('You have to login first to enroll course');
      router.push(`/login?slug=${slug}`);
      return;
    }

    if (!coursePrice || coursePrice <= 0) {
      alert('Invalid course price. Please try again.');
      console.error('Invalid course price:', coursePrice);
      return;
    }

    if (paymentGateway === 'paypal' && !paymentCurrency) {
      alert('Please select a payment currency.');
      return;
    }

    const MAX_PRICE_INR = 500000;
    if (paymentGateway === 'razorpay' && coursePrice > MAX_PRICE_INR) {
      alert(
        `Course price (₹${coursePrice}) exceeds Razorpay's maximum transaction limit (₹${MAX_PRICE_INR}). Please contact support or reduce the course price.`
      );
      console.error('Price exceeds Razorpay limit:', coursePrice, 'INR');
      return;
    }

    const paymentAmount = paymentGateway === 'razorpay' ? coursePrice * 100 : coursePrice;

    try {
      console.log('Initiating order creation:', {
        amount: paymentAmount,
        currency: paymentGateway === 'razorpay' ? 'INR' : paymentCurrency,
        courseId,
        userId,
        paymentGateway,
        registrationType:
          course?.category === 'mrcp-paces' ? selectedRegistration?.type : undefined,
        referralCode: referralCoupon ? referralCoupon.referralCode : undefined,
        couponCode: coupon ? coupon.code : undefined,
      });

      const createOrderResponse = await axios.post(
        `${prodServerUrl}/create-order`,
        {
          amount: paymentAmount,
          currency: paymentGateway === 'razorpay' ? 'INR' : paymentCurrency,
          courseId,
          userId,
          paymentGateway,
          registrationType:
            course?.category === 'mrcp-paces' ? selectedRegistration?.type : undefined,
          referralCode: referralCoupon ? referralCoupon.referralCode : undefined,
          couponCode: coupon ? coupon.code : undefined,
        },
        {
          headers: {
            'Content-Type': 'application/json; charset=UTF-8',
          },
        }
      );

      if (createOrderResponse.data.message) {
        console.log('Order creation response:', createOrderResponse.data.message);
        alert(createOrderResponse.data.message);
        if (createOrderResponse.data.success && createOrderResponse.data.order) {
          localStorage.setItem('paymentToken', createOrderResponse.data.order.id);
          if (
            paymentGateway === 'razorpay' &&
            createOrderResponse.data.order.paymentGateway === 'razorpay'
          ) {
            const razorpayOrder = createOrderResponse.data.order;
            const razorpayOptions = {
              key: razorpayKey,
              amount: razorpayOrder.amount,
              currency: razorpayOrder.currency,
              name: 'Your Platform Name',
              description: 'Complete your course enrollment',
              image: '',
              order_id: razorpayOrder.id,
              handler: async () => {
                try {
                  alert('Payment successful! Enrollment confirmed.');
                  try {
                    const statusResponse = await axios.get(
                      `${prodServerUrl}/enrollment-status/${courseId}/${userId}`,
                      {
                        headers: {
                          'Content-Type': 'application/json; charset=UTF-8',
                          Authorization: `Bearer ${accessToken}`,
                        },
                      }
                    );
                    if (statusResponse.data.success) {
                      setEnrollmentStatus({
                        enrolled: statusResponse.data.enrolled,
                        expiryDate: statusResponse.data.expiryDate
                          ? new Date(statusResponse.data.expiryDate)
                          : null,
                        isExpired: statusResponse.data.isExpired,
                      });
                      localStorage.removeItem('paymentToken');
                    }
                  } catch (error) {
                    console.error('Error fetching enrollment status after payment:', error);
                  }
                } catch (error) {
                  console.error('Error during post-payment processing:', error);
                }
              },
              prefill: {
                name: fullName || '',
                email: email || '',
                contact: phone || '',
              },
              theme: {
                color: '#3399cc',
              },
            };

            const razorpayInstance = new window.Razorpay(razorpayOptions);
            razorpayInstance.open();
          } else if (
            paymentGateway === 'paypal' &&
            createOrderResponse.data.order.paymentGateway === 'paypal' &&
            isPayPalLoaded &&
            paypalClientId &&
            createOrderResponse.data.order.approveLink
          ) {
            const paypalOrder = createOrderResponse.data.order;
            console.log('Redirecting to PayPal approval link:', paypalOrder.approveLink);
            window.open(paypalOrder.approveLink, '_blank');
          } else {
            console.error('Payment gateway mismatch or PayPal SDK not ready.');
            alert('Payment gateway mismatch or PayPal SDK not ready. Please try again.');
          }
          return;
        }
      }

      if (createOrderResponse.data.success) {
        console.log('Order created successfully:', createOrderResponse.data.order);
        localStorage.setItem('paymentToken', createOrderResponse.data.order.id);

        try {
          const statusResponse = await axios.get(
            `${prodServerUrl}/enrollment-status/${courseId}/${userId}`,
            {
              headers: {
                'Content-Type': 'application/json; charset=UTF-8',
                Authorization: `Bearer ${accessToken}`,
              },
            }
          );
          if (statusResponse.data.success) {
            setEnrollmentStatus({
              enrolled: statusResponse.data.enrolled,
              expiryDate: statusResponse.data.expiryDate ? new Date(statusResponse.data.expiryDate) : null,
              isExpired: statusResponse.data.isExpired,
            });
            localStorage.removeItem('paymentToken');
          }
        } catch (error) {
          console.error('Error fetching enrollment status after order:', error.message);
        }

        if (paymentGateway === 'razorpay') {
          const razorpayOrder = createOrderResponse.data.order;
          const razorpayOptions = {
            key: razorpayKey,
            amount: razorpayOrder.amount,
            currency: razorpayOrder.currency,
            name: 'Your Platform Name',
            description: 'Complete your course enrollment',
            image: '',
            order_id: razorpayOrder.id,
            handler: async () => {
              try {
                alert('Payment successful! Enrollment confirmed.');
                try {
                  const statusResponse = await axios.get(
                    `${prodServerUrl}/enrollment-status/${courseId}/${userId}`,
                    {
                      headers: {
                        'Content-Type': 'application/json; charset=UTF-8',
                        Authorization: `Bearer ${accessToken}`,
                      },
                    }
                  );
                  if (statusResponse.data.success) {
                    setEnrollmentStatus({
                      enrolled: statusResponse.data.enrolled,
                      expiryDate: statusResponse.data.expiryDate
                        ? new Date(statusResponse.data.expiryDate)
                        : null,
                      isExpired: statusResponse.data.isExpired,
                    });
                    localStorage.removeItem('paymentToken');
                  }
                } catch (error) {
                  console.error('Error fetching enrollment status after payment:', error.message);
                }
              } catch (error) {
                console.error('Error during post-payment processing:', error.message);
              }
            },
            prefill: {
              name: fullName || '',
              email: email || '',
              contact: phone || '',
            },
            theme: {
              color: '#3399cc',
            },
          };

          const razorpayInstance = new window.Razorpay(razorpayOptions);
          razorpayInstance.open();
        } else if (
          paymentGateway === 'paypal' &&
          isPayPalLoaded &&
          paypalClientId &&
          createOrderResponse.data.order.approveLink
        ) {
          const paypalOrder = createOrderResponse.data.order;
          console.log('Redirecting to PayPal approval link:', paypalOrder.approveLink);
          window.open(paypalOrder.approveLink, '_blank');
        } else {
          console.error('PayPal SDK or client ID not available, or no approval link.');
          alert('PayPal SDK or client ID not available, or no approval link. Please try again.');
        }
      }
    } catch (error) {
      console.error('Error during enrollment:', error.response?.data?.message || error.message);
      alert(
        error.response?.data?.message ||
          'Failed to initiate payment. Please check your connection or try again.'
      );
    }
  };

  const toggleModule = (index) => {
    setExpandedModules((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  // Get the FAQ component for the current course category
  const FaqComponent = course?.category ? getCourseFaqComponent(course.category) : null;

  return (
    <div className="min-h-screen  bg-gray-50">
      <div className="bg-gradient-to-r from-[#022C53] to-[#1ba5af] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">{course?.title}</h1>
              <p className="text-lg mb-8">{course?.subTitle}</p>
              <div
                className="text-md mb-8"
                dangerouslySetInnerHTML={{ __html: course?.description || '' }}
              />
              <div className="flex items-center space-x-6 mb-8">
                <div className="flex items-center">
                  <FaClock className="mr-2" />
                  <span>
                    {course?.duration} {course?.durationType}
                  </span>
                </div>
                <div className="flex items-center">
                  <FaUsers className="mr-2" />
                  <span>{(course?.enrolledStudents?.length || 0) + (studentCount || 0)}+ Students</span>
                </div>
                
              </div>
              <div className="flex flex-col space-y-4">
                {enrollmentStatus.enrolled && !enrollmentStatus.isExpired ? (
                  <div className="text-lg">
                    <p className="font-semibold text-green-300">You are enrolled!</p>
                    {enrollmentStatus.expiryDate && (
                      <p>Course expires on: {enrollmentStatus.expiryDate.toLocaleDateString()}</p>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="flex space-x-4">
                      {countryCode === 'IN' ? (
                        <button
                          onClick={() => handleEnroll(courseId, course?.title, getEffectivePrice(), 'razorpay')}
                          className={`px-3 md:px-8 rounded-lg font-semibold transition-colors ${
                            course?.isFREE || course?.RunningStatus === 'paused'
                              ? 'bg-gray-400 cursor-not-allowed'
                              : 'bg-[#1ba5af] text-white hover:bg-[#022C53]'
                          }`}
                          disabled={course?.isFREE || course?.RunningStatus === 'paused' || !course || !razorpayKey}
                        >
                          {course?.isFREE
                            ? 'Free Course'
                            : course?.RunningStatus === 'paused'
                            ? 'Course Paused'
                            : !course
                            ? 'Loading...'
                            : !razorpayKey
                            ? 'Loading...'
                            : 'Pay with Razorpay'}
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            if (!paymentCurrency) {
                              alert('Please select a payment currency.');
                              return;
                            }
                            handleEnroll(courseId, course?.title, getEffectivePrice(), 'paypal');
                          }}
                          className={`px-3 md:px-8 py-3 rounded-lg font-semibold transition-colors ${
                            course?.isFREE || course?.RunningStatus === 'paused' || !paymentCurrency
                              ? 'bg-gray-400 cursor-not-allowed'
                              : 'bg-[#1ba5af] text-white hover:bg-[#022C53]'
                          }`}
                          disabled={course?.isFREE || course?.RunningStatus === 'paused' || !course || !paymentCurrency}
                        >
                          {course?.isFREE
                            ? 'Free Course'
                            : course?.RunningStatus === 'paused'
                            ? 'Course Paused'
                            : !course
                            ? 'Loading...'
                            : 'Pay with PayPal'}
                        </button>
                      )}
                      <button
                  onClick={() => setShowCoursePopup(true)}
                  className="px-3 md:px-6 py-3 bg-white text-[#022C53] rounded-lg hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 text-sm  font-semibold text-center cursor-pointer"
                >
                  Download Brochure 
                </button>
                      
                    </div>
                    {countryCode !== 'IN' && (
                      <div className="flex flex-col space-y-2">
                        <label className="text-sm font-medium text-white">
                          Select the currency for payment
                        </label>
                        <div className="flex items-center space-x-2">
                          <select
                            value={paymentCurrency}
                            onChange={(e) => {
                              setPaymentCurrency(e.target.value);
                              setIsPayPalLoaded(false);
                              setIsPayPalLoading(true);
                            }}
                            className="px-4 py-3 rounded-lg bg-white text-[#022C53] font-semibold focus:outline-none w-full"
                          >
                            <option value="" disabled>
                              Select Currency
                            </option>
                            {['USD', 'AUD', 'GBP', 'EUR'].map((currency) => (
                              <option key={currency} value={currency}>
                                {currency}
                              </option>
                            ))}
                          </select>
                          <button
                            onClick={() => {
                              if (!paymentCurrency) {
                                alert('Please select a payment currency.');
                                return;
                              }
                              handleEnroll(courseId, course?.title, getEffectivePrice(), 'paypal');
                            }}
                            className={`px-4 py-3 rounded-lg font-semibold transition-colors ${
                              !isPayPalLoaded || !paypalClientId || isPayPalLoading || !paymentCurrency
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-[#1ba5af] text-white hover:bg-[#022C53]'
                            }`}
                            disabled={!isPayPalLoaded || !paypalClientId || isPayPalLoading || !paymentCurrency}
                          >
                            {isPayPalLoading ? 'Loading...' : 'Confirm PayPal Payment'}
                          </button>
                        </div>
                        
                      </div>
                    )}
                    <p className="text-sm text-left">
                      {countryCode === 'IN' ? (
                        <>★ For <span className="font-semibold">Indian residents</span>, please proceed with <span className="text-blue-300 font-semibold">Razorpay</span>.</>
                      ) : (
                        <>★ For <span className="font-semibold">users outside India</span>, select a currency and use <span className="text-blue-300 font-semibold">PayPal</span>.</>
                      )}
                    </p>
                  </>
                )}
              </div>
            </div>
            <div className="relative h-[200px] md:h-[400px] w-full rounded-lg overflow-hidden">
              {course ? (
                <Image
                  src={course.thubline || 'https://via.placeholder.com/600x400'}
                  alt={course.title || 'Course Image'}
                  width={600}
                            height={500}
                  
                  className="object-cover rounded-lg"
                  onError={() => console.error('Failed to load image')}
                />
              ) : (
                <div className="bg-gray-200 h-full w-full flex items-center justify-center text-gray-500">
                  Loading image...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-20 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md mb-8">
              <div className="border-b">
                <div className="overflow-x-auto">
                <div className="flex space-x-4 lg:space-x-8 px-6">
                  {(course?.category === 'mrcp-paces'
                    ? ['overview', 'curriculum', 'exam-schedule', 'paces-schedule']
                    : ['overview', 'curriculum', 'exam-schedule']
                  ).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`py-4 px-2 border-b-2 font-medium ${
                        activeTab === tab
                          ? 'border-[#1ba5af] text-[#1ba5af]'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {tab === 'overview'
                        ? 'Overview'
                        : tab === 'curriculum'
                        ? 'Curriculum'
                        : tab === 'exam-schedule'
                        ? 'Exam Schedule'
                        : 'Schedule'}
                    </button>
                  ))}
                </div>
                                </div>

              </div>

              <div className="p-6">
                {activeTab === 'overview' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Course Overview</h2>
                    <div
                      className="mb-6"
                      dangerouslySetInnerHTML={{ __html: course?.overview?.courseOverview || '' }}
                    />
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-bold mb-4">Eligibility Criteria</h3>
                        <div
                          className="prose max-w-none"
                          dangerouslySetInnerHTML={{ __html: course?.overview?.requirements || '' }}
                        />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-4">
                          {course?.overview?.additionalSection?.title || 'Additional Information'}
                        </h3>
                        <div
                          className="prose max-w-none"
                          dangerouslySetInnerHTML={{
                            __html:
                              course?.overview?.additionalSection?.content ||
                              'No additional information available.',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'curriculum' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Course Curriculum</h2>
                    <p className="bold mb-4 text-red-500">Total Lessons: {totalLessons}</p>
                    {curriculum.length === 0 ? (
                      <p>No Course Curriculum available.</p>
                    ) : (
                      <div className="space-y-6">
                        {curriculum.map((module, index) => (
                          <div key={index} className="border-b pb-4">
                            <div
                              className="flex items-center justify-between cursor-pointer"
                              onClick={() => toggleModule(index)}
                            >
                              <h3 className="text-xl font-semibold text-[#022C53]">
                                {module.moduleTitle} ({module.totalVideos})
                              </h3>
                              {expandedModules[index] ? (
                                <FaChevronUp className="text-[#022C53]" />
                              ) : (
                                <FaChevronDown className="text-[#022C53]" />
                              )}
                            </div>
                            {expandedModules[index] && (
                              <>
                                {module.prelectures.length > 0 && (
                                  <div className="mt-4">
                                    <h4 className="text-lg font-medium text-gray-700 mb-2">Topic-Lectures</h4>
                                    <ul className="space-y-2">
                                      {module.prelectures.map((lecture) => (
                                        <li
                                          key={lecture._id}
                                          className="flex items-center justify-between p-2 hover:bg-gray-100 rounded-lg cursor-pointer"
                                          onClick={() => {
                                            if (lecture.isPreviewFree || enrollmentStatus.enrolled) {
                                              setSelectedVideo(lecture.videoUrl);
                                            } else {
                                              alert('Please enroll in the course to watch this lecture.');
                                            }
                                          }}
                                        >
                                          <div className="flex items-center space-x-2">
                                            <FaPlay className="text-gray-500" />
                                            <span>{lecture.lectureTitle}</span>
                                          </div>
                                          {lecture.isPreviewFree && (
                                            <span className="text-sm text-green-500">Free Preview</span>
                                          )}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                                {module.lectures.length > 0 && (
                                  <div className="mt-4">
                                    <h4 className="text-lg font-medium text-gray-700 mb-2">Recorded-Lectures</h4>
                                    <ul className="space-y-2">
                                      {module.lectures.map((lecture) => (
                                        <li
                                          key={lecture._id}
                                          className="flex items-center justify-between p-2 hover:bg-gray-100 rounded-lg cursor-pointer"
                                          onClick={() => {
                                            if (lecture.isPreviewFree || enrollmentStatus.enrolled) {
                                              setSelectedVideo(lecture.videoUrl);
                                            } else {
                                              alert('Please enroll in the course to watch this lecture.');
                                            }
                                          }}
                                        >
                                          <div className="flex items-center space-x-2">
                                            <FaPlay className="text-gray-500" />
                                            <span>{lecture.lectureTitle}</span>
                                          </div>
                                          {lecture.isPreviewFree && (
                                            <span className="text-sm text-green-500">Free Preview</span>
                                          )}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'exam-schedule' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Exam Schedule</h2>
                    {examSchedules.length === 0 ? (
                      <p>No exam schedule available.</p>
                    ) : (
                      <div className="space-y-8">
                        {examSchedules.map((exam, i) => (
                          <div key={i}>
                            <h3 className="text-xl font-semibold text-[#022C53] mb-4">{exam.examName}</h3>
                            <div className="overflow-x-auto">
                              <table className="min-w-full bg-white border border-gray-200 text-sm">
                                <thead className="bg-gray-100 text-gray-700">
                                  <tr>
                                    <th className="px-4 py-2 border">Application period</th>
                                    <th className="px-4 py-2 border">Exam date</th>
                                    <th className="px-4 py-2 border">Fees</th>
                                    <th className="px-4 py-2 border">Reasonable adjustment deadline</th>
                                    <th className="px-4 py-2 border">Results by</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr className="hover:bg-gray-50">
                                    <td className="px-4 py-2 border">
                                      {formatDate(exam.applicationPeriod.startDate)} -{' '}
                                      {formatDate(exam.applicationPeriod.endDate)}
                                    </td>
                                    <td className="px-4 py-2 border">{formatDate(exam.examDate)}</td>
                                    <td className="px-4 py-2 border">{exam.fee.amount} £</td>
                                    <td className="px-4 py-2 border">
                                      {formatDate(exam.reasonableAdjustmentDeadline)}
                                    </td>
                                    <td className="px-4 py-2 border">{formatDate(exam.resultDate)}</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {course?.category === 'mrcp-paces' && activeTab === 'paces-schedule' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Course Schedule</h2>
                    <PacesSchedule />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-6">
              <div className="space-y-4">
                <div onContextMenu={(e) => e.preventDefault()}>
                  <h3 className="text-lg font-semibold mb-4">Video Preview</h3>
                  {selectedVideo ? (
                    <ReactPlayer
                      url={selectedVideo}
                      controls
                      width="100%"
                      height="100%"
                      config={{
                        file: {
                          attributes: {
                            style: { borderRadius: '8px' },
                            controlsList: 'nodownload',
                            disablePictureInPicture: true,
                            onContextMenu: (e) => e.preventDefault(),
                          },
                        },
                      }}
                    />
                  ) : (
                    <div className="bg-gray-100 rounded-lg p-4 text-center text-gray-500">
                      Select a lecture to watch
                    </div>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <FaClock className="text-gray-500" />
                  <span>
                    {course?.duration} {course?.durationType}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaUsers className="text-gray-500" />
                  <span>{(course?.enrolledStudents?.length || 0) + (studentCount || 0)}+ Students</span>
                </div>
                <div className="pt-4 border-t">
                  {enrollmentStatus.enrolled && !enrollmentStatus.isExpired ? (
                    <div className="text-center space-y-4">
                      <p className="text-lg font-semibold text-green-600">
                        You are enrolled in this course!
                      </p>
                      {enrollmentStatus.expiryDate && (
                        <p className="text-sm text-gray-600">
                          Access expires on: {enrollmentStatus.expiryDate.toLocaleDateString()}
                          <br />
                          {enrollmentStatus.expiryDate.toLocaleTimeString()}
                        </p>
                      )}
                      <button
                        onClick={() => window.open('https://farz-academy-student-panel-lms.onrender.com/', '_blank')}
                        className="w-full bg-[#1ba5af] text-white py-3 rounded-lg font-semibold hover:bg-[#022C53] transition-colors"
                      >
                        Go to Student Panel
                      </button>
                    </div>
                  ) : (
                    <>
                      {course?.category === 'mrcp-paces' && Array.isArray(course?.registrationOptions) && course.registrationOptions.length > 0 && (
                        <div className="mb-4">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Registration Options</label>
                          <select
                            value={selectedRegistrationIndex ?? ''}
                            onChange={(e) => {
                              const idx = Number(e.target.value);
                              const opt = course.registrationOptions[idx];
                              setSelectedRegistration(opt);
                              setSelectedRegistrationIndex(idx);
                              setCoupon(null);
                              setReferralCoupon(null);
                              setCouponError('');
                              setReferralError('');
                              const base = Number(opt?.price ?? 0);
                              setDiscountedPrice(base);
                            }}
                            className="w-full px-3 py-2 rounded-lg bg-gray-100 text-gray-700 focus:outline-none"
                          >
                            {course.registrationOptions.map((opt, idx) => (
                              <option key={idx} value={idx}>
                                {opt.type} - {opt.currency} {opt.price}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Apply Coupon
                        </label>
                        {coupons.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {coupons.map((coupon, index) => (
                              <button
                                key={index}
                                onClick={() => {
                                  if (isAuthenticated) {
                                    applyCoupon(coupon.code);
                                  } else {
                                    alert('You must be logged in to apply a coupon.');
                                    router.push(`/login?slug=${slug}`);
                                  }
                                }}
                                className="bg-gray-200 text-gray-700 px-3 py-1 rounded-lg text-sm hover:bg-gray-300 transition-colors"
                              >
                                {coupon.code} Valid from {new Date(coupon.startDate).toLocaleDateString()} to{' '}
                                {new Date(coupon.endDate).toLocaleDateString()}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-500 text-sm">No coupons available.</p>
                        )}
                        {couponError && (
                          <p className="text-red-500 text-sm mt-2">{couponError}</p>
                        )}
                        {coupon && (
                          <p className="text-green-500 text-sm mt-2">
                            Coupon applied!{' '}
                            {coupon.discountType === 'percentage'
                              ? `${coupon.discountValue}% off`
                              : `${displayCurrency} ${coupon.discountValue} off`}
                          </p>
                        )}
                      </div>
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Apply Referral Code
                        </label>
                        <div className="flex items-center space-x-2">
                          <input
                            type="text"
                            value={referralCode}
                            onChange={(e) => setReferralCode(e.target.value)}
                            placeholder="Enter referral code"
                            className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 focus:outline-none w-full"
                          />
                          <button
                            onClick={applyReferralCode}
                            className="px-4 py-2 bg-[#1ba5af] text-white rounded-lg font-semibold hover:bg-[#022C53] transition-colors"
                          >
                            Apply
                          </button>
                        </div>
                        {referralError && (
                          <p className="text-red-500 text-sm mt-2">{referralError}</p>
                        )}
                        {referralCoupon && (
                          <p className="text-green-500 text-sm mt-2">
                            Referral code applied!{' '}
                            {referralCoupon.discountType === 'percentage'
                              ? `${referralCoupon.discountValue}% off`
                              : `${displayCurrency} ${referralCoupon.discountValue} off`}
                          </p>
                        )}
                      </div>
                      <div className="mb-4">
                        {course?.category === 'mrcp-paces' ? (
                          <div>
                            {(() => {
                              const base = getBasePrice();
                              const current = Number(discountedPrice ?? base);
                              const isDiscounted = Number.isFinite(current) && current < base;
                              return (
                                <>
                                  {isDiscounted && (
                                    <span className="text-lg line-through text-gray-500 mr-2">
                                      {displayCurrency} {(base * conversionRate).toFixed(2)}
                                    </span>
                                  )}
                                  <span className={`text-2xl font-bold ${isDiscounted ? 'text-[#1ba5af]' : ''}`}>
                                    {displayCurrency} {(current * conversionRate).toFixed(2)}
                                  </span>
                                </>
                              );
                            })()}
                          </div>
                        ) : (
                          <>
                            {discountedPrice !== course?.price ? (
                              <div>
                                <span className="text-xl line-through text-gray-400 mr-2">
                                  {displayCurrency} {(course?.ActualPrice * conversionRate).toFixed(2)}
                                </span>
                                <span className="text-lg line-through text-gray-500 mr-2">
                                  {displayCurrency} {(course?.price * conversionRate).toFixed(2)}
                                </span>
                                <span className="text-2xl font-bold text-[#1ba5af]">
                                  {displayCurrency} {(discountedPrice * conversionRate).toFixed(2)}
                                </span>
                              </div>
                            ) : (
                              <div>
                                {course?.ActualPrice !== course?.price && (
                                  <span className="text-xl line-through text-gray-400 mr-2">
                                    {displayCurrency} {(course?.ActualPrice * conversionRate).toFixed(2)}
                                  </span>
                                )}
                                <span className="text-2xl font-bold">
                                  {displayCurrency} {(course?.price * conversionRate).toFixed(2)}
                                </span>
                              </div>
                            )}
                          </>
                        )}
                      </div>

                      <div className="flex flex-col space-y-4">
                        {countryCode === 'IN' ? (
                          <button
                            onClick={() => handleEnroll(courseId, course?.title, getEffectivePrice(), 'razorpay')}
                            className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                              course?.isFREE || course?.RunningStatus === 'paused'
                                ? 'bg-gray-400 cursor-not-allowed'
                                : 'bg-[#1ba5af] text-white hover:bg-[#022C53]'
                            }`}
                            disabled={course?.isFREE || course?.RunningStatus === 'paused' || !course || !razorpayKey}
                          >
                            {course?.isFREE
                              ? 'Free Course'
                              : course?.RunningStatus === 'paused'
                              ? 'Course Paused'
                              : !course
                              ? 'Loading...'
                              : !razorpayKey
                              ? 'Loading...'
                              : 'Pay with Razorpay'}
                          </button>
                        ) : (
                          <>
                            <button
                              onClick={() => {
                                if (!paymentCurrency) {
                                  alert('Please select a payment currency.');
                                  return;
                                }
                                handleEnroll(courseId, course?.title, getEffectivePrice(), 'paypal');
                              }}
                              className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                                course?.isFREE || course?.RunningStatus === 'paused' || !paymentCurrency
                                  ? 'bg-gray-400 cursor-not-allowed'
                                  : 'bg-[#1ba5af] text-white hover:bg-[#022C53]'
                              }`}
                              disabled={course?.isFREE || course?.RunningStatus === 'paused' || !course || !paymentCurrency}
                            >
                              {course?.isFREE
                                ? 'Free Course'
                                : course?.RunningStatus === 'paused'
                                ? 'Course Paused'
                                : !course
                                ? 'Loading...'
                                : 'Pay with PayPal'}
                            </button>
                            <div className="flex flex-col space-y-2">
                              <label className="text-sm font-medium text-gray-700">
                                Select the currency for payment
                              </label>
                              <div className="flex items-center space-x-2">
                                <select
                                  value={paymentCurrency}
                                  onChange={(e) => {
                                    setPaymentCurrency(e.target.value);
                                    setIsPayPalLoaded(false);
                                    setIsPayPalLoading(true);
                                  }}
                                  className="px-4 py-3 rounded-lg bg-gray-100 text-gray-700 font-semibold focus:outline-none w-full"
                                >
                                  <option value="" disabled>
                                    Select Currency
                                  </option>
                                  {['USD', 'AUD', 'GBP', 'EUR'].map((currency) => (
                                    <option key={currency} value={currency}>
                                      {currency}
                                    </option>
                                  ))}
                                </select>
                                <button
                                  onClick={() => {
                                    if (!paymentCurrency) {
                                      alert('Please select a payment currency.');
                                      return;
                                    }
                                    handleEnroll(courseId, course?.title, getEffectivePrice(), 'paypal');
                                  }}
                                  className={`px-4 py-3 rounded-lg font-semibold transition-colors ${
                                    !isPayPalLoaded || !paypalClientId || isPayPalLoading || !paymentCurrency
                                      ? 'bg-gray-400 cursor-not-allowed'
                                      : 'bg-[#1ba5af] text-white hover:bg-[#022C53]'
                                  }`}
                                  disabled={!isPayPalLoaded || !paypalClientId || isPayPalLoading || !paymentCurrency}
                                >
                                  {isPayPalLoading ? 'Loading...' : 'Confirm PayPal Payment'}
                                </button>
                              </div>
                            </div>
                          </>
                        )}
                        <p className="text-xs text-gray-600 text-center">
                          {countryCode === 'IN' ? (
                            <>For <span className="font-semibold">Indian residents</span>, please proceed with <span className="text-[#1ba5af] font-semibold">Razorpay</span>.</>
                          ) : (
                            <>For <span className="font-semibold">users outside India</span>, select a currency and use <span className="text-[#1ba5af] font-semibold">PayPal</span>.</>
                          )}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CourseEnquiry />

      {/* Category-based FAQ */}
      {FaqComponent && (
        <div className="my-12">
          <FaqComponent />
        </div>
      )}

      {/* CoursePopup */}
      {showCoursePopup && (
        <CoursePopup
          isOpen={showCoursePopup}
          onClose={() => setShowCoursePopup(false)}
          courseTitle={course?.title}
          coursePrice={getEffectivePrice()}
          courseId={courseId}
          userId={userId}
          accessToken={accessToken}
          countryCode={countryCode}
          displayCurrency={displayCurrency}
          conversionRate={conversionRate}
          paymentCurrency={paymentCurrency}
          isPayPalLoaded={isPayPalLoaded}
          paypalClientId={paypalClientId}
          isPayPalLoading={isPayPalLoading}
        />
      )}

      {showLeadPopup && <LeadPopup />}
    </div>
  );
};

export default CourseDetailPage;