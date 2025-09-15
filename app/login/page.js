
"use client";

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import Image from 'next/image';
import axios from 'axios';
import { FaUser, FaLock, FaEnvelope, FaPhone, FaEye, FaEyeSlash, FaChevronDown, FaSearch } from 'react-icons/fa';
import { login, loadAuthStateFromStorage } from '../redux/slices/authslice';
import { prodServerUrl } from "../global/server";

const countryCodes = [
  { code: '+1', name: 'United States', flag: 'us' },
  { code: '+44', name: 'United Kingdom', flag: 'gb' },
  { code: '+91', name: 'India', flag: 'in' },
  { code: '+61', name: 'Australia', flag: 'au' },
  { code: '+86', name: 'China', flag: 'cn' },
  { code: '+49', name: 'Germany', flag: 'de' },
  { code: '+33', name: 'France', flag: 'fr' },
  { code: '+81', name: 'Japan', flag: 'jp' },
  { code: '+7', name: 'Russia', flag: 'ru' },
  { code: '+55', name: 'Brazil', flag: 'br' },
  { code: '+27', name: 'South Africa', flag: 'za' },
  { code: '+971', name: 'United Arab Emirates', flag: 'ae' },
  { code: '+966', name: 'Saudi Arabia', flag: 'sa' },
  { code: '+65', name: 'Singapore', flag: 'sg' },
  { code: '+60', name: 'Malaysia', flag: 'my' },
  { code: '+234', name: 'Nigeria', flag: 'ng' },
  { code: '+20', name: 'Egypt', flag: 'eg' },
  { code: '+92', name: 'Pakistan', flag: 'pk' },
  { code: '+880', name: 'Bangladesh', flag: 'bd' },
  { code: '+94', name: 'Sri Lanka', flag: 'lk' },
];

const AuthContent = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const countryDropdownRef = useRef(null);
  const router = useRouter();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const slug = searchParams.get('slug');

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [registerData, setRegisterData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    countryCode: '+91',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [loginStatus, setLoginStatus] = useState({
    isSubmitting: false,
    error: null,
  });

  const [registerStatus, setRegisterStatus] = useState({
    isSubmitting: false,
    error: null,
  });

  // Load auth state from localStorage on mount
  useEffect(() => {
    dispatch(loadAuthStateFromStorage());
  }, [dispatch]);

  const { isAuthenticated } = useSelector((state) => state.auth);

  // Handle redirect if authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push(slug ? `/courses/${slug}` : '/');
    }
  }, [isAuthenticated, slug, router]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target)) {
        setShowCountryDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const filteredCountries = searchQuery
    ? countryCodes.filter(
        (country) =>
          country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          country.code.includes(searchQuery)
      )
    : countryCodes;

  const handleCountrySelect = (countryCode) => {
    setRegisterData((prev) => ({
      ...prev,
      countryCode,
    }));
    setShowCountryDropdown(false);
    setSearchQuery('');
  };

  const handleLoginChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleRegisterChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'phone') {
      const numericValue = value.replace(/\D/g, '');
      setRegisterData((prev) => ({
        ...prev,
        [name]: numericValue,
      }));
    } else {
      setRegisterData((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }));
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginStatus({ isSubmitting: true, error: null });

    if (!loginData.email || !loginData.password) {
      setLoginStatus({
        isSubmitting: false,
        error: 'Please fill in all required fields',
      });
      return;
    }

    try {
      const response = await axios.post(
        `${prodServerUrl}/user-login`,
        {
          email: loginData.email,
          password: loginData.password,
        }
      );
      console.log("login response", response);
      if (response.data.success) {
        dispatch(
          login({
            user: {
              role: response.data.user.role,
              fullname: response.data.user.fullname,
              email: response.data.user.email,
              phone: response.data.user.phone,
              _id: response.data.user._id,
            },
            token: response.data.token,
          })
        );
        setLoginStatus({ isSubmitting: false, error: null });
        setLoginData({ email: '', password: '', rememberMe: false });
        router.push(slug ? `/courses/${slug}` : '/');
      } else {
        setLoginStatus({
          isSubmitting: false,
          error: response.data.message || 'Invalid email or password. Please try again.',
        });
      }
    } catch (error) {
      setLoginStatus({
        isSubmitting: false,
        error: error.response?.data?.message || 'Login failed. Please try again.',
      });
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setRegisterStatus({ isSubmitting: true, error: null });

    if (
      !registerData.firstName ||
      !registerData.lastName ||
      !registerData.email ||
      !registerData.phone ||
      !registerData.password ||
      !registerData.confirmPassword
    ) {
      setRegisterStatus({
        isSubmitting: false,
        error: 'Please fill in all required fields',
      });
      return;
    }

    if (registerData.password !== registerData.confirmPassword) {
      setRegisterStatus({
        isSubmitting: false,
        error: 'Passwords do not match',
      });
      return;
    }

    try {
      const response = await axios.post(
        `${prodServerUrl}/user-register`,
        {
          fullname: `${registerData.firstName} ${registerData.lastName}`,
          email: registerData.email,
          phone: `${registerData.countryCode}${registerData.phone}`,
          password: registerData.password,
        }
      );

      if (response.data.success) {
        dispatch(
          login({
            user: {
              role: response.data.user.role,
              fullname: response.data.user.fullname,
              email: response.data.user.email,
              phone: response.data.user.phone,
              _id: response.data.user._id,
            },
            token: response.data.token,
          })
        );
        setRegisterStatus({ isSubmitting: false, error: null });
        setRegisterData({
          firstName: '',
          lastName: '',
          email: '',
          countryCode: '+91',
          phone: '',
          password: '',
          confirmPassword: '',
        });
        setActiveTab('login');
        router.push(slug ? `/courses/${slug}` : '/');
      } else {
        setRegisterStatus({
          isSubmitting: false,
          error: response.data.message || 'Registration failed. Please try again.',
        });
      }
    } catch (error) {
      setRegisterStatus({
        isSubmitting: false,
        error: error.response?.data?.message || 'Registration failed. Please try again.',
      });
    }
  };

  return (
    <main className="bg-gray-50 min-h-screen py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-[#022C53] mb-4"
          >
            My Account
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-24 h-1 bg-[#1ba5af] mx-auto mb-6"
          ></motion.div>
        </div>

        {/* Auth Container */}
        <div className="bg-white rounded-xl shadow-xl overflow-hidden">
          {/* Tabs */}
          <div className="grid grid-cols-2 border-b">
            <button
              onClick={() => setActiveTab('login')}
              className={`py-4 font-medium text-center transition-colors duration-300 ${
                activeTab === 'login'
                  ? 'bg-[#022C53] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`py-4 font-medium text-center transition-colors duration-300 ${
                activeTab === 'register'
                  ? 'bg-[#022C53] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Register
            </button>
          </div>

          <div className="p-6 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left Column - Form */}
              <div>
                {activeTab === 'login' ? (
                  <motion.div
                    key="login"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-[#022C53] mb-6">Login</h2>

                    {loginStatus.error && (
                      <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6">
                        {loginStatus.error}
                      </div>
                    )}

                    <form onSubmit={handleLoginSubmit} className="space-y-6">
                      <div>
                        <label
                          htmlFor="login-email"
                          className="block text-gray-700 font-medium mb-2"
                        >
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                            <FaEnvelope className="text-gray-400" />
                          </div>
                          <input
                            type="email"
                            id="login-email"
                            name="email"
                            value={loginData.email}
                            onChange={handleLoginChange}
                            required
                            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent"
                            placeholder="Enter your email"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="login-password"
                          className="block text-gray-700 font-medium mb-2"
                        >
                          Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                            <FaLock className="text-gray-400" />
                          </div>
                          <input
                            type={showPassword ? 'text' : 'password'}
                            id="login-password"
                            name="password"
                            value={loginData.password}
                            onChange={handleLoginChange}
                            required
                            className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent"
                            placeholder="Enter your password"
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 flex items-center pr-4"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <FaEyeSlash className="text-gray-400 hover:text-gray-600" />
                            ) : (
                              <FaEye className="text-gray-400 hover:text-gray-600" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            name="rememberMe"
                            checked={loginData.rememberMe}
                            onChange={handleLoginChange}
                            className="rounded text-[#1ba5af] focus:ring-[#1ba5af] h-4 w-4"
                          />
                          <span className="ml-2 text-sm text-gray-600">Remember me</span>
                        </label>

                        <Link
                          href="/forgot-password"
                          className="text-sm text-[#1ba5af] hover:text-[#022C53] transition-colors duration-300"
                        >
                          Forgot Password?
                        </Link>
                      </div>

                      <button
                        type="submit"
                        disabled={loginStatus.isSubmitting}
                        className={`w-full bg-gradient-to-r from-[#022C53] to-[#1ba5af] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 ${
                          loginStatus.isSubmitting
                            ? 'opacity-70 cursor-not-allowed'
                            : 'hover:shadow-lg hover:-translate-y-1'
                        }`}
                      >
                        {loginStatus.isSubmitting ? (
                          <span className="flex items-center justify-center">
                            <svg
                              className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              ></circle>
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              ></path>
                            </svg>
                            Logging in...
                          </span>
                        ) : (
                          'Login'
                        )}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="register"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-[#022C53] mb-6">Register</h2>

                    {registerStatus.error && (
                      <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6">
                        {registerStatus.error}
                      </div>
                    )}

                    <form onSubmit={handleRegisterSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="firstName"
                            className="block text-gray-700 font-medium mb-2"
                          >
                            First Name <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                              <FaUser className="text-gray-400" />
                            </div>
                            <input
                              type="text"
                              id="firstName"
                              name="firstName"
                              value={registerData.firstName}
                              onChange={handleRegisterChange}
                              required
                              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent"
                              placeholder="First name"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="lastName"
                            className="block text-gray-700 font-medium mb-2"
                          >
                            Last Name <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                              <FaUser className="text-gray-400" />
                            </div>
                            <input
                              type="text"
                              id="lastName"
                              name="lastName"
                              value={registerData.lastName}
                              onChange={handleRegisterChange}
                              required
                              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent"
                              placeholder="Last name"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="register-email"
                          className="block text-gray-700 font-medium mb-2"
                        >
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                            <FaEnvelope className="text-gray-400" />
                          </div>
                          <input
                            type="email"
                            id="register-email"
                            name="email"
                            value={registerData.email}
                            onChange={handleRegisterChange}
                            required
                            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent"
                            placeholder="Email address"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-gray-700 font-medium mb-2"
                        >
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <div className="flex">
                          <div className="relative" ref={countryDropdownRef}>
                            <button
                              type="button"
                              onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                              className="flex items-center justify-between w-28 px-3 py-3 border border-gray-300 rounded-l-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-300"
                            >
                              <span
                                className={`fi fi-${
                                  countryCodes.find((c) => c.code === registerData.countryCode)
                                    ?.flag || 'in'
                                } mr-2`}
                              ></span>
                              <span>{registerData.countryCode}</span>
                              <FaChevronDown
                                className={`ml-1 text-xs transition-transform duration-300 ${
                                  showCountryDropdown ? 'rotate-180' : ''
                                }`}
                              />
                            </button>

                            {showCountryDropdown && (
                              <div className="absolute z-50 mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 max-h-60 overflow-y-auto">
                                <div className="sticky top-0 p-2 bg-white border-b border-gray-200">
                                  <div className="relative">
                                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <input
                                      type="text"
                                      value={searchQuery}
                                      onChange={(e) => setSearchQuery(e.target.value)}
                                      placeholder="Search countries..."
                                      className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent"
                                    />
                                  </div>
                                </div>

                                <div>
                                  {filteredCountries.length > 0 ? (
                                    filteredCountries.map((country) => (
                                      <button
                                        key={country.code}
                                        type="button"
                                        onClick={() => handleCountrySelect(country.code)}
                                        className="flex items-center w-full px-4 py-2 hover:bg-gray-100 transition-colors duration-200"
                                      >
                                        <span className={`fi fi-${country.flag} mr-2`}></span>
                                        <span className="font-medium">{country.code}</span>
                                        <span className="ml-2 text-gray-600 text-sm truncate">
                                          {country.name}
                                        </span>
                                      </button>
                                    ))
                                  ) : (
                                    <div className="px-4 py-3 text-gray-500 text-center">
                                      No countries found
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="relative flex-1">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                              <FaPhone className="text-gray-400" />
                            </div>
                            <input
                              type="tel"
                              id="phone"
                              name="phone"
                              value={registerData.phone}
                              onChange={handleRegisterChange}
                              required
                              pattern="[0-9]*"
                              inputMode="numeric"
                              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent"
                              placeholder="Phone number"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="register-password"
                          className="block text-gray-700 font-medium mb-2"
                        >
                          Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                            <FaLock className="text-gray-400" />
                          </div>
                          <input
                            type={showPassword ? 'text' : 'password'}
                            id="register-password"
                            name="password"
                            value={registerData.password}
                            onChange={handleRegisterChange}
                            required
                            className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent"
                            placeholder="Create password"
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 flex items-center pr-4"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <FaEyeSlash className="text-gray-400 hover:text-gray-600" />
                            ) : (
                              <FaEye className="text-gray-400 hover:text-gray-600" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="confirmPassword"
                          className="block text-gray-700 font-medium mb-2"
                        >
                          Confirm Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                            <FaLock className="text-gray-400" />
                          </div>
                          <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            id="confirmPassword"
                            name="confirmPassword"
                            value={registerData.confirmPassword}
                            onChange={handleRegisterChange}
                            required
                            className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1ba5af] focus:border-transparent"
                            placeholder="Confirm password"
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 flex items-center pr-4"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          >
                            {showConfirmPassword ? (
                              <FaEyeSlash className="text-gray-400 hover:text-gray-600" />
                            ) : (
                              <FaEye className="text-gray-400 hover:text-gray-600" />
                            )}
                          </button>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={registerStatus.isSubmitting}
                        className={`w-full bg-gradient-to-r from-[#022C53] to-[#1ba5af] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 ${
                          registerStatus.isSubmitting
                            ? 'opacity-70 cursor-not-allowed'
                            : 'hover:shadow-lg hover:-translate-y-1'
                        }`}
                      >
                        {registerStatus.isSubmitting ? (
                          <span className="flex items-center justify-center">
                            <svg
                              className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              ></circle>
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              ></path>
                            </svg>
                            Registering...
                          </span>
                        ) : (
                          'Register'
                        )}
                      </button>
                    </form>
                  </motion.div>
                )}
              </div>

              {/* Right Column - Image and Info */}
              <div className="hidden lg:block">
                <div className="bg-gradient-to-br from-[#022C53] to-[#1ba5af] rounded-xl p-8 text-white h-full flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">
                      {activeTab === 'login' ? 'Welcome Back!' : 'Join Farz Academy'}
                    </h3>
                    <p className="text-gray-200 mb-6">
                      {activeTab === 'login'
                        ? 'Log in to access your account and continue your medical education journey with Farz Academy.'
                        : 'Create an account to start your medical education journey with Farz Academy and access our premium courses.'}
                    </p>

                    <div className="space-y-4 mb-8">
                      <div className="flex items-center">
                        <div className="bg-white/10 p-2 rounded-full mr-3">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 text-[#1ba5af]"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <span>Access to premium medical courses</span>
                      </div>
                      <div className="flex items-center">
                        <div className="bg-white/10 p-2 rounded-full mr-3">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 text-[#1ba5af]"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <span>Expert faculty support</span>
                      </div>
                      <div className="flex items-center">
                        <div className="bg-white/10 p-2 rounded-full mr-3">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 text-[#1ba5af]"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <span>Comprehensive study materials</span>
                      </div>
                      <div className="flex items-center">
                        <div className="bg-white/10 p-2 rounded-full mr-3">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 text-[#1ba5af]"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <span>Mock tests and assessments</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto">
                    <div className="relative h-48 w-full overflow-hidden rounded-lg">
                      <Image
                        src="/about.webp"
                        alt="Medical Education"
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#022C53]/80 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 p-4">
                        <p className="text-white font-bold">Farz Academy</p>
                        <p className="text-gray-200 text-sm">Excellence in Medical Education</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

const AuthPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthContent />
    </Suspense>
  );
};

export default AuthPage;
