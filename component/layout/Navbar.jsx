"use client";

import { useState, useEffect, useRef } from "react";
import { FaBars, FaFacebookF, FaInstagram, FaYoutube, FaXTwitter ,FaUser } from "react-icons/fa6";
import { FaShoppingCart, FaTimes, FaEnvelope, FaPhoneAlt, FaChevronDown, FaUsers, FaGraduationCap, FaQuestionCircle, FaExternalLinkAlt, FaStar, FaSearch, FaArrowRight } from "react-icons/fa";
import { MdForum, MdSchool, MdHelp } from "react-icons/md";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from 'react-redux';
import { loadAuthStateFromStorage, logout } from '../../app/redux/slices/authslice';

export default function Navbar() {
  // State for dropdowns & mobile menu
  const [dropdown, setDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated, fullName } = useSelector((state) => state.auth);

  // Refs for dropdown menus
  const desktopDropdownRef = useRef(null);
  const mobileDropdownRef = useRef(null);

  // Load auth state on mount
  useEffect(() => {
    dispatch(loadAuthStateFromStorage());
  }, [dispatch]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Add click outside detection for dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      const isOutsideDesktop = !desktopDropdownRef.current ||
        !desktopDropdownRef.current.contains(event.target);
      const isOutsideMobile = !mobileDropdownRef.current ||
        !mobileDropdownRef.current.contains(event.target);
      if (isOutsideDesktop && isOutsideMobile) {
        setDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Toggle dropdown
  const toggleDropdown = (menu) => {
    setDropdown(dropdown === menu ? null : menu);
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    setDropdown(null);
  };

  // Handle logout
  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
    if (mobileMenuOpen) {
      toggleMobileMenu();
    }
  };

  // Enhanced animation variants
  const megaMenuVariants = {
    hidden: { 
      opacity: 0, 
      y: -10, 
      scale: 0.95,
      filter: "blur(10px)"
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.3,
        ease: "easeOut",
        staggerChildren: 0.05
      }
    },
    exit: {
      opacity: 0,
      y: -10,
      scale: 0.95,
      filter: "blur(10px)",
      transition: { duration: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  // Enhanced navigation items with rich content
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Popular Courses", path: "/courses" },
    { name: "Webinars", path: "/webinars" },
    // {
    //   name: "Forum",
    //   path: "#",
    //   isDropdown: true,
    //   icon: <MdForum className="text-lg" />,
    //   description: "Connect with fellow medical professionals",
    //   dropdownItems: [
    //     { 
    //       name: "MRCP Forum", 
    //       path: "https://mrcpacademy.com/community/mrcp-forum/", 
    //       isExternal: true,
    //       icon: <FaUsers className="text-blue-500" />,
    //       description: "Join 2,500+ MRCP aspirants",
    //       members: "2,500+ members",
    //       featured: true
    //     },
    //     { 
    //       name: "EDIC Forum", 
    //       path: "https://edicacademy.com/community/edic-forum/", 
    //       isExternal: true,
    //       icon: <FaUsers className="text-green-500" />,
    //       description: "Connect with EDIC community",
    //       members: "1,200+ members",
    //       featured: true
    //     }
    //   ]
    // },
    {
      name: "Faculties",
      path: "#",
      isDropdown: true,
      icon: <MdSchool className="text-lg" />,
      description: "Meet our expert faculty members",
      dropdownItems: [
        { 
          name: "All Faculty", 
          path: "/faculty",
          icon: <FaGraduationCap className="text-purple-500" />,
          description: "Complete faculty directory",
          featured: true
        },
        { 
          name: "MRCP", 
          path: "/faculty/mrcp",
          icon: <FaGraduationCap className="text-blue-500" />,
          description: "UK-trained MRCP specialists"
        },
        { 
          name: "EDIC", 
          path: "/faculty/edic",
          icon: <FaGraduationCap className="text-green-500" />,
          description: "European EDIC experts"
        },
        // { 
        //   name: "MBBS", 
        //   path: "/faculty/mbbs",
        //   icon: <FaGraduationCap className="text-orange-500" />,
        //   description: "Medical school faculty"
        // },
        // { 
        //   name: "NEET PG", 
        //   path: "/faculty/neet-pg",
        //   icon: <FaGraduationCap className="text-red-500" />,
        //   description: "NEET PG preparation experts"
        // }
      ]
    },
    { name: "About", path: "/about" },
    { name: "Blogs", path: "/blog" },
    {
      name: "Help",
      path: "#",
      isDropdown: true,
      icon: <MdHelp className="text-lg" />,
      description: "Get support and answers",
      dropdownItems: [
        { 
          name: "FAQs", 
          path: "/help/faqs",
          icon: <FaQuestionCircle className="text-blue-500" />,
          description: "Frequently asked questions",
          featured: true
        },
        { 
          name: "Help and Contact", 
          path: "/help/contact",
          icon: <FaEnvelope className="text-green-500" />,
          description: "Get in touch with our team"
        }
      ]
    },
    { name: "Contact", path: "/contact" }
  ];

  // Handle scroll to contact form
  const handleScrollToContactForm = () => {
    if (pathname === '/') {
      const questionFormSection = document.querySelector('#questionform-section');
      if (questionFormSection) {
        window.scrollTo({
          top: questionFormSection.offsetTop,
          behavior: 'smooth'
        });
      }
    } else {
      router.push('/#questionform-section');
    }
  };

  // Render mega menu dropdown
  const renderMegaMenu = (item) => (
    <motion.div
      className="absolute left-0 mt-2 w-96 bg-white/95 backdrop-blur-xl shadow-2xl border border-white/20 rounded-2xl overflow-hidden z-50"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={megaMenuVariants}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4">
        <div className="flex items-center space-x-3">
          {item.icon}
          <div>
            <h3 className="font-semibold text-lg">{item.name}</h3>
            <p className="text-blue-100 text-sm">{item.description}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="space-y-3">
          {item.dropdownItems.map((dropdownItem, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`group relative p-3 rounded-xl transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 border border-transparent hover:border-blue-200 ${
                dropdownItem.featured ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200' : ''
              }`}
            >
              {dropdownItem.featured && (
                <div className="absolute -top-2 -right-2">
                  <FaStar className="text-yellow-500 text-sm" />
                </div>
              )}
              
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {dropdownItem.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                      {dropdownItem.name}
                    </h4>
                    {dropdownItem.isExternal && (
                      <FaExternalLinkAlt className="text-gray-400 text-xs group-hover:text-blue-500 transition-colors" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{dropdownItem.description}</p>
                  {dropdownItem.members && (
                    <p className="text-xs text-blue-600 font-medium mt-1">{dropdownItem.members}</p>
                  )}
                </div>
              </div>

              {/* Hover action button */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="bg-blue-600 text-white p-2 rounded-full group-hover:scale-110 transition-transform">
                  <FaArrowRight className="text-xs" />
                </div>
              </div>

              {/* Link overlay */}
              {dropdownItem.isExternal ? (
                <a
                  href={dropdownItem.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 z-10"
                />
              ) : (
                <Link
                  href={dropdownItem.path}
                  className="absolute inset-0 z-10"
                />
              )}
            </motion.div>
          ))}
        </div>        
      </div>
    </motion.div>
  );

  return (
    <header className={`w-full fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${scrolled ? 'shadow-xl' : ''}`}>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-[#022C53] to-[#034380] text-white text-sm py-2.5">
        <div className="container mx-auto flex justify-between items-center px-4">
          <div className="hidden sm:flex items-center space-x-6">
            <div className="flex items-center hover:text-[#1ba5af] transition-colors duration-300">
              <FaEnvelope className="mr-2 text-[#1ba5af]" />
              <span><a href="mailto:info@farzacademy.com">info@farzacademy.com</a>
</span>
            </div>
            <div className="flex items-center hover:text-[#1ba5af] transition-colors duration-300">
              <FaPhoneAlt className="mr-2 text-[#1ba5af]" />
<a href="tel:+917596036799"><span>+91 75960 36799</span></a>
            </div>
          </div>
          <div className="flex items-center space-x-5">
            <span className="hidden sm:inline text-gray-300">Follow Us:</span>
            <div className="flex space-x-4">
              <Link href="https://www.facebook.com/farzacademy" className="transform hover:scale-110 hover:text-[#1ba5af] transition-all duration-300">
                <FaFacebookF />
              </Link>
              <Link href="https://www.youtube.com/@farzauxiliaracademy" className="transform hover:scale-110 hover:text-[#1ba5af] transition-all duration-300">
                <FaYoutube />
              </Link>
              {/* <Link href="#" className="transform hover:scale-110 hover:text-[#1ba5af] transition-all duration-300">
                <FaInstagram />
              </Link> */}
            </div>
            {isAuthenticated ? (
              <div className="relative" ref={desktopDropdownRef}>
                <button
                  onClick={() => toggleDropdown('user')}
                  className={`flex items-center space-x-2 px-4 py-1.5 rounded-full text-sm font-medium text-[#1ba5af] hover:bg-[#1ba5af]/10 transition-all duration-300`}
                >
                  <span>{fullName}</span>
                  <FaChevronDown className={`text-xs transition-transform duration-300 ${dropdown === 'user' ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {dropdown === 'user' && (
                    <motion.div
                      className="absolute right-0 mt-2 w-48 bg-white/95 backdrop-blur-xl shadow-2xl border border-white/20 rounded-xl overflow-hidden z-50"
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      variants={megaMenuVariants}
                    >
                      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-3">
                        <h3 className="font-semibold">Welcome back!</h3>
                        <p className="text-blue-100 text-sm">{fullName}</p>
                      </div>
                      <div className="p-2">
                        <motion.div variants={itemVariants} className="mb-2">
                          <a
                            href="https://farz-academy-student-panel-lms.onrender.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 text-red-500 hover:text-[#1ba5af] transition-all duration-200 group"
                          >
                            <FaGraduationCap className="text-lg" />
                            <div>
                              <div className="font-medium">Go to LMS</div>
                              <div className="text-xs text-gray-500">Access your courses</div>
                            </div>
                            <FaExternalLinkAlt className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                          </a>
                        </motion.div>
                        <motion.div variants={itemVariants}>
                          <button
                            onClick={handleLogout}
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-red-50 text-red-500 hover:text-red-600 transition-all duration-200 w-full text-left"
                          >
                            <FaTimes className="text-lg" />
                            <div>
                              <div className="font-medium">Logout</div>
                              <div className="text-xs text-gray-500">Sign out of your account</div>
                            </div>
                          </button>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link href="/login" className="ml-4 bg-[#1ba5af]/20 border border-[#1ba5af]/30 px-4 py-1.5 rounded-full text-sm font-medium hidden sm:flex items-center hover:bg-[#1ba5af]/30 transition-all duration-300">
                LOGIN / REGISTER
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`bg-white shadow-sm transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`}>
        <div className="container mx-auto flex justify-between items-center px-4">
          {/* Logo */}
          <div className="flex items-center space-x-2 relative z-10">
            <Link href="/" className={`overflow-hidden transition-all duration-300 ${scrolled ? 'scale-90' : ''}`}>
              <Image
                src="/logo.webp"
                alt="Farz Academy Logo"
                width={150}
                height={150}
                className="object-contain"
              />
            </Link>
          </div>

          {/* Hamburger Menu Button (Mobile) */}
          <motion.button
            className="sm:hidden relative z-20 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-[#022C53]"
            onClick={toggleMobileMenu}
            whileTap={{ scale: 0.9 }}
          >
            {mobileMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
          </motion.button>

          {/* Desktop Menu */}
          <ul className="hidden sm:flex space-x-1 text-gray-700 font-medium relative" ref={desktopDropdownRef}>
            {navItems.map((item, index) => (
              <li key={index} className="group">
                {item.isDropdown ? (
                  <div className="relative">
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      className={`px-3 py-2 rounded-md inline-flex items-center space-x-1 transition-all duration-300 ${
                        dropdown === item.name
                          ? 'text-[#1ba5af] bg-blue-50 shadow-md'
                          : 'hover:text-[#1ba5af] hover:bg-blue-50'
                      }`}
                    >
                      {item.icon && <span className="text-lg">{item.icon}</span>}
                      <span>{item.name}</span>
                      <FaChevronDown className={`text-xs transition-transform duration-300 ${dropdown === item.name ? 'rotate-180 text-[#1ba5af]' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {dropdown === item.name && renderMegaMenu(item)}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    href={item.path}
                    className={`px-3 py-2 rounded-md inline-block transition-all duration-300 group-hover:bg-blue-50 ${
                      pathname === item.path
                        ? 'text-[#1ba5af] font-semibold shadow-sm'
                        : 'hover:text-[#1ba5af]'
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="sm:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMobileMenu}
            >
              <motion.div
                className="bg-white/95 backdrop-blur-xl h-screen w-4/5 max-w-sm overflow-y-auto"
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center p-5 border-b border-gray-200">
                  <Link href="/">
                    <Image src="/logo.webp" alt="Farz Academy Logo" width={120} height={120} />
                  </Link>
                  <button
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                    onClick={toggleMobileMenu}
                  >
                    <FaTimes />
                  </button>
                </div>
                <ul className="flex flex-col px-5 py-6 space-y-5 text-gray-700 font-medium" ref={mobileDropdownRef}>
                  {navItems.map((item, index) => (
                    <li key={index} className="border-b border-gray-100 pb-3">
                      {item.isDropdown ? (
                        <>
                          <button
                            onClick={() => toggleDropdown(item.name)}
                            className={`hover:text-[#1ba5af] flex items-center w-full justify-between transition-colors duration-200 ${dropdown === item.name ? 'text-[#1ba5af]' : ''}`}
                          >
                            <div className="flex items-center space-x-2">
                              {item.icon && <span className="text-lg">{item.icon}</span>}
                              <span>{item.name}</span>
                            </div>
                            <span className={`transition-transform duration-300 ${dropdown === item.name ? 'rotate-180 text-[#1ba5af]' : ''}`}>
                              <FaChevronDown />
                            </span>
                          </button>
                          <AnimatePresence>
                            {dropdown === item.name && (
                              <motion.div
                                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl mt-3 overflow-hidden border border-blue-200"
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                variants={megaMenuVariants}
                              >
                                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-3">
                                  <h3 className="font-semibold">{item.name}</h3>
                                  <p className="text-blue-100 text-sm">{item.description}</p>
                                </div>
                                <div className="p-3 space-y-2">
                                  {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
                                    <motion.div
                                      key={dropdownIndex}
                                      variants={itemVariants}
                                      className={`p-3 rounded-lg transition-all duration-200 ${
                                        dropdownItem.featured 
                                          ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200' 
                                          : 'hover:bg-white/50'
                                      }`}
                                    >
                                      {dropdownItem.isExternal ? (
                                        <a
                                          href={dropdownItem.path}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="flex items-center space-x-3 hover:text-[#1ba5af] transition-colors duration-200"
                                          onClick={toggleMobileMenu}
                                        >
                                          <span className="text-lg">{dropdownItem.icon}</span>
                                          <div className="flex-1">
                                            <div className="font-medium">{dropdownItem.name}</div>
                                            <div className="text-sm text-gray-600">{dropdownItem.description}</div>
                                          </div>
                                          <FaExternalLinkAlt className="text-xs text-gray-400" />
                                        </a>
                                      ) : (
                                        <Link
                                          href={dropdownItem.path}
                                          className="flex items-center space-x-3 hover:text-[#1ba5af] transition-colors duration-200"
                                          onClick={toggleMobileMenu}
                                        >
                                          <span className="text-lg">{dropdownItem.icon}</span>
                                          <div className="flex-1">
                                            <div className="font-medium">{dropdownItem.name}</div>
                                            <div className="text-sm text-gray-600">{dropdownItem.description}</div>
                                          </div>
                                        </Link>
                                      )}
                                    </motion.div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          href={item.path}
                          className={`block transition-colors duration-200 ${pathname === item.path
                              ? 'text-[#1ba5af] font-semibold'
                              : 'hover:text-[#1ba5af]'
                            }`}
                          onClick={toggleMobileMenu}
                        >
                          {item.name}
                        </Link>
                      )}
                    </li>
                  ))}

                  {/* Mobile Buttons */}
                  <div className="flex flex-col space-y-4 mt-4 pt-4 border-t border-gray-100">
                    {isAuthenticated ? (
                      <>
                        <button
                          onClick={() => toggleDropdown('user')}
                          className={`hover:text-[#1ba5af] flex items-center w-full justify-between transition-colors duration-200 ${dropdown === 'user' ? 'text-[#1ba5af]' : ''}`}
                        >
                          <div className="flex items-center space-x-2">
                            <FaUser className="text-lg" />
                            <span>{fullName}</span>
                          </div>
                          <span className={`transition-transform duration-300 ${dropdown === 'user' ? 'rotate-180 text-[#1ba5af]' : ''}`}>
                            <FaChevronDown />
                          </span>
                        </button>
                        <AnimatePresence>
                          {dropdown === 'user' && (
                            <motion.div
                              className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl mt-3 overflow-hidden border border-blue-200"
                              initial="hidden"
                              animate="visible"
                              exit="exit"
                              variants={megaMenuVariants}
                            >
                              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-3">
                                <h3 className="font-semibold">Account</h3>
                                <p className="text-blue-100 text-sm">Manage your account</p>
                              </div>
                              <div className="p-3 space-y-2">
                                <motion.div variants={itemVariants}>
                                  <a
                                    href="https://farz-student-panel-lms.onrender.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/50 text-red-500 hover:text-red-600 transition-all duration-200"
                                    onClick={toggleMobileMenu}
                                  >
                                    <FaGraduationCap className="text-lg" />
                                    <div>
                                      <div className="font-medium">Go to LMS</div>
                                      <div className="text-sm text-gray-600">Access your courses</div>
                                    </div>
                                    <FaExternalLinkAlt className="text-xs" />
                                  </a>
                                </motion.div>
                                <motion.div variants={itemVariants}>
                                  <button
                                    onClick={handleLogout}
                                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/50 text-red-500 hover:text-red-600 transition-all duration-200 w-full text-left"
                                  >
                                    <FaTimes className="text-lg" />
                                    <div>
                                      <div className="font-medium">Logout</div>
                                      <div className="text-sm text-gray-600">Sign out of your account</div>
                                    </div>
                                  </button>
                                </motion.div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href="/login"
                        className="border border-gray-300 px-4 py-3 rounded-md cursor-pointer hover:bg-gray-50 transition-colors duration-200 font-medium text-center"
                        onClick={toggleMobileMenu}
                      >
                        LOGIN / REGISTER
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        handleScrollToContactForm();
                        toggleMobileMenu();
                      }}
                      className="bg-gradient-to-r from-[#022C53] to-[#1ba5af] text-white px-4 py-3 rounded-md hover:shadow-md transition-all duration-300 font-medium"
                    >
                      Request A Callback
                    </button>
                  </div>
                </ul>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}