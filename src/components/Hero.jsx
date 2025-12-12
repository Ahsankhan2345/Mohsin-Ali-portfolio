import React, { useState, useEffect } from 'react';
// Changed 'LayoutDashboard' to 'Zap' for Mohsin Ali's AI/Automation focus
import { Menu, X, Download, MessageSquare, Code, Zap } from 'lucide-react';
import { motion } from "framer-motion";

// === Theme Constants ===
const ACCENT_CYAN = "text-cyan-400";
const BG_NAVBAR = "bg-gray-900/90 backdrop-blur-sm"; // Dark background with subtle blur
const BG_DARKER = "bg-gray-900";

// === Mohsin Ali Configuration ===
const PROFILE_IMAGE_URL = "/Mohsin.png"; // Placeholder for Mohsin's profile image
const PROFILE_NAME = "Mohsin Ali";
const TYPING_HEADLINES = [
    "Agentic AI Solutions",
    "Advanced Python Development",
    "Smart Automated Systems"
];
const STATIC_TEXT = "Building"; // Action verb for his focus

// === Navbar Configuration (Updated for Mohsin Ali) ===
const navLinks = [
    { name: "Home", href: "#home", isLink: false },
    { name: "About", href: "#about", isLink: false },
    { name: "Skills", href: "#skills", isLink: false }, // Changed from Services
    { name: "Projects", href: "#projects", isLink: false }, // Changed from Testimonials
    { name: "Contact", href: "#contact", isLink: false },
];

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    // Logic for setting the active link based on scroll position (Intersection Observer)
    useEffect(() => {
        const observerOptions = {
            root: null,
            // Center of viewport triggers active state
            rootMargin: '-50% 0px -50% 0px', 
            threshold: 0,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    setActiveSection(sectionId); 
                }
            });
        }, observerOptions);

        navLinks.forEach(link => {
            if (link.href.startsWith('#')) {
                const section = document.querySelector(link.href);
                if (section) {
                    // Setting scroll-margin-top for hash links to prevent fixed navbar overlap
                    section.style.scrollMarginTop = '5rem'; 
                    observer.observe(section);
                }
            }
        });

        // Cleanup
        return () => {
            navLinks.forEach(link => {
                if (link.href.startsWith('#')) {
                    const section = document.querySelector(link.href);
                    if (section) {
                        observer.unobserve(section);
                        section.style.scrollMarginTop = '';
                    }
                }
            });
        };
    }, []);

    const linkBaseClasses = "text-base font-medium transition duration-300 px-3 py-2 rounded-lg";
    
    // Function to get classes for the active link
    const getLinkClasses = (href) => {
        const sectionId = href.substring(1);
        const isActive = sectionId === activeSection;

        return `${linkBaseClasses} 
                ${isActive 
                    ? `text-white ${ACCENT_CYAN.replace('text-', 'bg-')} shadow-md shadow-cyan-800/50` 
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`;
    };

    const NavItem = ({ link }) => {
        const commonProps = {
            key: link.name,
            href: link.href,
            className: getLinkClasses(link.href),
            onClick: () => {
                if (link.href.startsWith('#')) {
                    // Smooth scroll to section
                    document.querySelector(link.href).scrollIntoView({ behavior: 'smooth' });
                }
                setIsMenuOpen(false);
            },
        };

        return <a {...commonProps}>{link.name}</a>;
    };


    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 120, duration: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 shadow-xl shadow-cyan-900/20 ${BG_NAVBAR} text-gray-100 border-b border-cyan-800/50`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    
                    {/* Logo / Brand Name - Updated with Mohsin Ali's Name */}
                    <div className="flex-shrink-0">
                        <a href="#home" className="text-3xl font-extrabold tracking-tight">
                            Mohsin <span className={ACCENT_CYAN.replace('text-', 'text-')}>Ali</span>
                        </a>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="hidden lg:flex lg:space-x-4 items-center">
                        {navLinks.map((link) => (
                            <NavItem key={link.name} link={link} />
                        ))}
                    </div>

                    {/* CTA Button (Resume Download/Contact) - Updated for Mohsin Ali */}
                    <div className="hidden lg:block">
                        <motion.a
                            href="mohsin_ali_resume.pdf" // Placeholder for Mohsin's resume file name
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`flex items-center space-x-2 px-5 py-2 rounded-full font-semibold text-lg transition duration-300 
                                            bg-cyan-600 text-gray-900 shadow-lg hover:bg-cyan-500 hover:shadow-cyan-400/50`}
                        >
                            <Download className="w-5 h-5" />
                            <span>Download Resume</span>
                        </motion.a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex lg:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cyan-400"
                            aria-expanded={isMenuOpen}
                        >
                            <span className="sr-only">Open main menu</span>
                            {isMenuOpen ? (
                                <X className="block h-6 w-6" />
                            ) : (
                                <Menu className="block h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Panel */}
            {isMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.3 }}
                    className={`lg:hidden ${BG_DARKER} px-2 pt-2 pb-3 space-y-1 sm:px-3`}
                >
                    {navLinks.map((link) => (
                        <NavItem key={link.name} link={{...link, className: "block"}} />
                    ))}
                    {/* Mobile CTA */}
                    <a
                        href="mohsin_ali_resume.pdf" // Placeholder for Mohsin's resume file name
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsMenuOpen(false)}
                        className={`block text-center mt-4 px-5 py-2 rounded-full font-semibold text-lg transition duration-300 
                                     bg-cyan-600 text-gray-900 hover:bg-cyan-500`}
                    >
                        Download Resume
                    </a>
                </motion.div>
            )}
        </motion.nav>
    );
}


// Hero Section Component (Updated for Mohsin Ali)
const HeroSection = () => {
    // === Typing Effect Logic ===
    const [typedText, setTypedText] = useState("");
    const [partIndex, setPartIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const typingSpeed = 150;
    const deletingSpeed = 75;
    const delay = 1500;

    useEffect(() => {
        const currentWord = TYPING_HEADLINES[partIndex];
        let timer;

        if (!isDeleting && typedText.length < currentWord.length) {
            timer = setTimeout(() => {
                setTypedText(currentText => currentWord.substring(0, currentText.length + 1));
            }, typingSpeed);
        } else if (isDeleting && typedText.length > 0) {
            timer = setTimeout(() => {
                setTypedText(currentText => currentWord.substring(0, currentText.length - 1));
            }, deletingSpeed);
        } else if (!isDeleting && typedText.length === currentWord.length) {
            timer = setTimeout(() => setIsDeleting(true), delay);
        } else if (isDeleting && typedText.length === 0) {
            setIsDeleting(false);
            setPartIndex(prevIndex => (prevIndex + 1) % TYPING_HEADLINES.length);
        }

        return () => clearTimeout(timer);
    }, [typedText, isDeleting, partIndex]);

    // === Visual Hover State ===
    const [isHovered, setIsHovered] = useState(false);

    // Profile Image Component with Hover Animation
    const ProfileVisual = () => (
        <div
            className={`
                relative z-10 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 transition-transform duration-500
                ${isHovered ? '' : 'animate-breathe'}
            `}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <img
                src={PROFILE_IMAGE_URL}
                alt={PROFILE_NAME}
                className={`
                    w-full h-full object-cover rounded-full shadow-2xl transition-all duration-500 ease-in-out
                    border-4 border-cyan-500/80 
                    ${isHovered ? 'scale-105 rotate-2 shadow-cyan-500/50' : 'scale-100 rotate-0'}
                `}
                style={{
                    transform: isHovered ? 'rotateY(5deg) scale(1.05)' : 'rotateY(0deg) scale(1)',
                    perspective: '1000px',
                }}
                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x400/4B5563/F3F4F6?text=Profile+Image"; }}
            />
            
            {/* Small floating tech badge (Using Zap for AI/Automation focus) */}
            <div className={`
                absolute bottom-0 right-0 p-2 rounded-full bg-teal-500 shadow-xl
                transition duration-500 ease-in-out
                ${isHovered ? 'scale-125 -translate-y-4 translate-x-4 shadow-teal-500/80' : 'scale-100'}
            `}>
                <Zap className="w-6 h-6 text-gray-900" /> {/* Changed from Code to Zap */}
            </div>
        </div>
    );

    return (
        <section 
            id="home" // Ensure the Hero section has ID 'home' for Navbar highlighting
            className="relative max-w-7xl mx-auto text-center lg:text-left py-12 px-4 pt-32 sm:pt-36 lg:pt-40" 
        >
            {/* Dynamic Background Gradient Blob - Now using animate-float for continuous movement */}
            <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}
            >
                <div
                    // Added animate-float for continuous drifting
                    className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-cyan-500 opacity-20 filter blur-3xl animate-float"
                    style={{ animationDuration: '15s', animationDelay: '0s' }} // Slower, continuous animation
                ></div>
                <div
                    // Added animate-float-delay for different drift pattern
                    className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-teal-500 opacity-20 filter blur-3xl animate-float-delay"
                    style={{ animationDuration: '18s', animationDelay: '-9s' }} // Different duration and offset
                ></div>
            </div>

            <div 
                className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
                // Initial load animation for the main content container
                style={{ animation: 'fadeSlideIn 1s ease-out forwards', opacity: 0 }}
            >
                {/* === Left Side: Content and CTA === */}
                <div className="lg:col-span-7 space-y-6">
                    {/* Name/Identity */}
                    <h1 
                        className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-tight"
                        style={{ animation: 'staggerFadeIn 1s ease-out 0.2s forwards', opacity: 0 }} // Staggered animation
                    >
                        Hi, I’m <span className="text-cyan-400">{PROFILE_NAME}</span>
                    </h1>

                    {/* User's Detailed Subheading - UPDATED with Mohsin Ali's Objective */}
                    <p 
                        className="text-xl text-gray-400 max-w-3xl mx-auto lg:mx-0"
                        style={{ animation: 'staggerFadeIn 1s ease-out 0.4s forwards', opacity: 0 }} // Staggered animation
                    >
                        BSCS student focusing on Advanced Python, Databases, and Agentic AI (HNTKI). My goal is to become an AI-ready professional who builds scalable full-stack solutions for real-world business problems.
                    </p>
                    
                    {/* Value Proposition (Animated) - Using new TYPING_HEADLINES */}
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-200 min-h-[50px] sm:min-h-[70px] pt-4">
                        {STATIC_TEXT} <span className="text-teal-400">{typedText}</span>
                        {/* Typing Cursor Animation */}
                        <span className={`inline-block w-1 h-8 sm:h-10 bg-teal-400 ml-1 align-bottom ${isDeleting ? 'opacity-50' : 'animate-blink'}`}></span>
                    </h2>

                    {/* CTA Buttons - Updated text and links for Mohsin's focus */}
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-8 justify-center lg:justify-start">
                        {/* Primary CTA: Discuss a Project (Contact) */}
                        <a
                            href="#contact"
                            className="group flex items-center justify-center space-x-2 px-8 py-4 border-2 border-transparent text-lg font-bold rounded-lg text-white bg-teal-600 hover:bg-teal-700 shadow-xl hover:shadow-2xl hover:shadow-teal-500/50 transition duration-300 ease-in-out transform hover:scale-105"
                            style={{ animation: 'staggerFadeIn 1s ease-out 0.6s forwards', opacity: 0 }} // Staggered animation
                        >
                            <MessageSquare className="w-5 h-5 transition-transform group-hover:animate-wiggle" />
                            <span>Discuss a Project</span> {/* Changed from Contact Me */}
                        </a>

                        {/* Secondary CTA: View Projects */}
                        <a
                            href="#projects" // Changed from #skills
                            className="group flex items-center justify-center space-x-2 px-8 py-4 border-2 border-cyan-600 text-lg font-bold rounded-lg text-cyan-400 hover:text-white hover:bg-cyan-600 transition duration-300 ease-in-out transform hover:scale-105"
                            style={{ animation: 'staggerFadeIn 1s ease-out 0.7s forwards', opacity: 0 }} // Staggered animation
                        >
                            <Code className="w-5 h-5 transition-transform group-hover:rotate-6" /> {/* Changed from LayoutDashboard to Code */}
                            <span>View Projects</span> {/* Changed from View Skills */}
                        </a>
                    </div>
                </div>

                {/* === Right Side: Profile Image Visual === */}
                <div 
                    className="lg:col-span-5 flex justify-center lg:justify-end"
                    style={{ animation: 'fadeSlideIn 1s ease-out 0.4s forwards', opacity: 0 }} // Initial load animation for image block
                >
                    <ProfileVisual />
                </div>
            </div>

            {/* CSS Styles for all animations */}
            <style>{`
                /* Blinking Cursor */
                @keyframes blink {
                    50% { opacity: 0; }
                }
                .animate-blink {
                    animation: blink 0.7s infinite;
                }

                /* Initial Load Animation */
                @keyframes fadeSlideIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                /* Staggered Text Load */
                @keyframes staggerFadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                /* Button Icon Wiggle */
                @keyframes wiggle {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(5deg); }
                    75% { transform: rotate(-5deg); }
                }
                .group-hover\\:animate-wiggle {
                    animation: wiggle 0.3s ease-in-out 2;
                }

                /* === Continuous Animations === */
                
                /* Floating Background Blobs */
                @keyframes float {
                    0% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -15px) scale(1.05); }
                    66% { transform: translate(-20px, 10px) scale(0.98); }
                    100% { transform: translate(0px, 0px) scale(1); }
                }
                .animate-float {
                    animation: float 15s ease-in-out infinite alternate;
                }
                /* Floating Background Blobs (with delayed timing for difference) */
                @keyframes float-delay {
                    0% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(-25px, 20px) scale(0.95); }
                    66% { transform: translate(15px, -5px) scale(1.02); }
                    100% { transform: translate(0px, 0px) scale(1); }
                }
                .animate-float-delay {
                    animation: float-delay 18s ease-in-out infinite alternate;
                }

                /* Image Breathe Animation (subtle continuous scaling) */
                @keyframes breathe {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.01); }
                }
                .animate-breathe {
                    animation: breathe 4s ease-in-out infinite alternate;
                }
            `}</style>
        </section>
    );
};

// Main component wrapper
export default function App() {
    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-inter">
            {/* Using Inter font, although it's usually globally set in Tailwind setup, applying here for safety */}
            <Navbar />
            <HeroSection />
            {/* You can add other sections like <AboutSection /> here */}
        </div>
    );
};