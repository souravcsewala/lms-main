'use client';

export const dynamic = 'force-dynamic';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { prodServerUrl } from '../../global/server';
import { useDispatch, useSelector } from 'react-redux';
import { loadAuthStateFromStorage } from '../../redux/slices/authslice';

const PaymentCancelClient = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const [courseId, setCourseId] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated, accessToken } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    // Load auth state
    dispatch(loadAuthStateFromStorage());

    if (!token) {
      setLoading(false);
      return;
    }

    if (!isAuthenticated || !accessToken) {
      setLoading(false);
      return;
    }

    const handleCancel = async () => {
      try {
        // Fetch courseId from get-course-id endpoint
        const orderResponse = await axios.get(
          `${prodServerUrl}/get-course-id/${token}`,
          {
            headers: {
              'Content-Type': 'application/json; charset=UTF-8',
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
         console.log('Order Response:', orderResponse.data.courseId);

        if (orderResponse.data.success) {
          setCourseId(orderResponse.data.courseId);
        } else {
          console.error('Error fetching course ID:', orderResponse.data.message);
        }

        // Update order status to 'failed'
        await axios.post(
          `${prodServerUrl}/paypal/update-order-status`,
          { orderID: token, paymentStatus: 'failed' },
          {
            headers: {
              'Content-Type': 'application/json; charset=UTF-8',
            },
          }
        );
      } catch (error) {
        console.error('Error handling cancel:', error.response?.data?.message || error.message);
      } finally {
        setLoading(false);
      }
    };

    handleCancel();
  }, [token, isAuthenticated, accessToken, dispatch]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      {loading ? (
        <p>Canceling payment...</p>
      ) : (
        <div className="text-center">
          <p className="mb-4">Your payment was cancelled.</p>
          <button
            onClick={() => router.push(courseId ? `/courses/${courseId}` : '/courses')}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
          >
            Your payment was cancelled. Return to the course and try again.
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentCancelClient; 