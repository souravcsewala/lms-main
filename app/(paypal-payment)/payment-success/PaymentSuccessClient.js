'use client';

export const dynamic = 'force-dynamic';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { prodServerUrl } from '../../global/server';
import { useDispatch, useSelector } from 'react-redux';
import { loadAuthStateFromStorage } from '../../redux/slices/authslice';

const PaymentSuccessClient = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const [status, setStatus] = useState('processing');
  const [message, setMessage] = useState('Processing your payment...');
  const [courseId, setCourseId] = useState(null);

  const { isAuthenticated, userId, accessToken } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadAuthStateFromStorage());

    if (!token) {
      setStatus('error');
      setMessage('Missing payment details.');
      return;
    }

    if (!isAuthenticated || !userId || !accessToken) {
      setStatus('error');
      setMessage('User not logged in. Please log in and try again.');
      return;
    }

    const startEnrollmentCheck = async (fetchedCourseId) => {
      let attempts = 0;
      const maxAttempts = 12;
      const interval = setInterval(async () => {
        try {
          const statusResponse = await axios.get(
            `${prodServerUrl}/enrollment-status/${fetchedCourseId}/${userId}`,
            {
              headers: {
                'Content-Type': 'application/json; charset=UTF-8',
              },
            }
          );

          if (statusResponse.data.success && statusResponse.data.enrolled) {
            clearInterval(interval);
            setStatus('success');
            setMessage('Payment successful! You are now enrolled.');
            router.push(`/courses/${fetchedCourseId}`);
          }
        } catch (error) {
          console.error('Error polling enrollment status:', error.response?.data?.message || error.message);
        }

        attempts++;
        if (attempts >= maxAttempts) {
          clearInterval(interval);
          setStatus('error');
          setMessage('Enrollment not completed in time. Please contact support.');
        }
      }, 5000);
    };

    const initialize = async () => {
      try {
        setStatus('processing');
        setMessage('Fetching order details...');

        const orderResponse = await axios.get(
          `${prodServerUrl}/get-course-id/${token}`,
          {
            headers: { 'Content-Type': 'application/json; charset=UTF-8' },
          }
        );

        const fetchedCourseId = orderResponse.data.courseId;
        const fetchedPaymentStatus = orderResponse.data.paymentStatus;

        if (!fetchedCourseId) {
          setStatus('error');
          setMessage('Course ID not found. Please contact support.');
          return;
        }

        setCourseId(fetchedCourseId);

        if (fetchedPaymentStatus === 'paid') {
          setMessage('Payment already completed. Redirecting to your course...');
          setTimeout(() => {
            router.push(`/courses/${fetchedCourseId}`);
          }, 3000);
          return;
        }

        setMessage('Processing your payment. This may take up to two minutes...');

        await new Promise((resolve) => setTimeout(resolve, 60 * 1000));

        startEnrollmentCheck(fetchedCourseId);

      } catch (error) {
        console.error('Error during enrollment check initialization:', error.response?.data?.message || error.message);
        setStatus('error');
        setMessage(
          `Failed to verify payment: ${error.response?.data?.message || error.message || 'Unknown error'}. Please contact support.`
        );
      }
    };

    initialize();
  }, [token, isAuthenticated, userId, accessToken, router, dispatch]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
      {status === 'processing' && (
        <div>
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mx-auto mb-6"></div>
          <p className="text-lg font-semibold">{message}</p>
        </div>
      )}
      {status === 'success' && (
        <p className="text-green-600 text-lg font-semibold">{message}</p>
      )}
      {status === 'error' && (
        <div>
          <p className="text-red-600 text-lg font-semibold">{message}</p>
          <button
            onClick={() => router.push(courseId ? `/courses/${courseId}` : '/courses')}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Return to {courseId ? 'courses' : 'courses'}
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentSuccessClient; 