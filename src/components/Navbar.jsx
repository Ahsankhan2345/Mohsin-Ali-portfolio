import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { motion } from "framer-motion";

// Theme Constants
const ACCENT_CYAN = "text-cyan-400";
const BG_NAVBAR = "bg-gray-900/90 backdrop-blur-sm"; // Dark background with subtle blur
const BG_DARKER = "bg-gray-900";

// Navigation links.
const navLinks = [
    { name: "Home", href: "#home", isLink: false },
    { name: "About", href: "#about", isLink: false },
    { name: "Services", href: "#services", isLink: false }, 
    { name: "Testimonials", href: "#testimonials", isLink: false },
    { name: "Contact", href: "#contact", isLink: false },
];

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    // Logic for setting the active link based on scroll position (Intersection Observer)
    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-50% 0px -50% 0px', // Center of viewport triggers active state
            threshold: 0,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // If a section is centered in the viewport
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    setActiveSection(sectionId); 
                }
            });
        }, observerOptions);

        // Observing all relevant sections
        navLinks.forEach(link => {
            // Only observe hash links which point to existing sections
            if (link.href.startsWith('#')) {
                const section = document.querySelector(link.href);
                if (section) {
                    // Set scroll-margin-top equal to the Navbar height (approx h-20 or 5rem)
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
                        section.style.scrollMarginTop = ''; // Clean up style
                    }
                }
            });
        };
    }, []);

    const linkBaseClasses = "text-base font-medium transition duration-300 px-3 py-2 rounded-lg";
    
    // Function to get classes for the active link
    const getLinkClasses = (href) => {
        const sectionId = href.substring(1); // e.g., 'home' from '#home'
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
                    // Smooth scroll to section (scroll-margin-top is already set in useEffect)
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
                    
                    {/* Logo / Brand Name - UPDATED for Mohsin Ali */}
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

                    {/* CTA Button (Resume Download/Contact) - UPDATED href and text focus */}
                    <div className="hidden lg:block">
                        <motion.a
                            // CV Public Path set here for Mohsin Ali
                            href="mohsin_ali_cv.pdf" 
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

            {/* Mobile Menu Panel (Hidden by default) */}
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
                    {/* Mobile CTA - UPDATED href */}
                    <a
                        // CV Public Path set here for Mohsin Ali
                        href="mohsin_ali_cv.pdf"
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