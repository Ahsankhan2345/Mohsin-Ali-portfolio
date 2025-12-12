import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';
import { motion } from "framer-motion";

// Theme Constants
const ACCENT_CYAN = "text-cyan-400";
const BG_FOOTER = "bg-gray-900"; 
const TEXT_MUTED = "text-gray-400";

// Details UPDATED for Mohsin Ali (AI, Python, Data/Automation)
const CONTACT_EMAIL = "mohsin.ali.tech@gmail.com"; // Placeholder based on ContactSection
const LINKEDIN_URL = "https://www.linkedin.com/in/mohsin-ali-3637b3290?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"; // Provided LinkedIn URL
const GITHUB_URL = "https://github.com/mohsin-ali-placeholder"; // Placeholder based on ContactSection

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const linkClasses = `hover:${ACCENT_CYAN} transition duration-200`;
    const iconClasses = `w-6 h-6 text-gray-900 bg-cyan-400 p-1 rounded hover:bg-cyan-300 transition duration-200`;

    // Navigation links (using hash links for single-page portfolio structure)
    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Services", href: "#services" }, 
        { name: "Contact", href: "#contact" },
    ];

    return (
        <motion.footer
            className={`py-12 px-4 sm:px-8 ${BG_FOOTER} border-t border-gray-800 text-gray-100`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
        >
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-10">

                {/* --- Section 1: Logo/Name & Primary Contact (UPDATED for Mohsin Ali) --- */}
                <div className="flex flex-col items-center md:items-start space-y-4 text-center md:text-left">
                    <h4 className="text-2xl font-extrabold text-white">
                        Mohsin <span className={ACCENT_CYAN}>Ali</span>
                    </h4>
                    <p className={TEXT_MUTED}>AI/Python Engineer | Automation & Data</p>

                    <div className="flex items-center space-x-2 mt-2">
                        <Mail className={`w-5 h-5 ${ACCENT_CYAN}`} />
                        <a href={`mailto:${CONTACT_EMAIL}`} className={`text-sm ${linkClasses}`}>
                            {CONTACT_EMAIL}
                        </a>
                    </div>
                </div>

                {/* --- Section 2: Quick Links --- */}
                <div className="text-center md:text-left">
                    <h5 className="text-lg font-semibold text-white mb-4">Quick Links</h5>
                    <ul className="space-y-2">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a href={link.href} className={TEXT_MUTED + ' ' + linkClasses}>
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* --- Section 3: Social Media / Professional Links (UPDATED URLs) --- */}
                <div className="text-center md:text-left">
                    <h5 className="text-lg font-semibold text-white mb-4">Connect</h5>
                    <div className="flex space-x-6 justify-center md:justify-start">
                        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <Linkedin className={iconClasses} />
                        </a>
                        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <Github className={iconClasses} />
                        </a>
                    </div>
                    
                    {/* Optional CTA/Motto (UPDATED for Mohsin Ali) */}
                    <p className={`text-sm mt-4 max-w-xs ${TEXT_MUTED}`}>
                        Dedicated to building intelligent, efficient, and data-driven systems using Python and advanced AI techniques.
                    </p>
                </div>

            </div>

            {/* --- Bottom Bar (Copyright) (UPDATED) --- */}
            <div className={`mt-10 pt-6 border-t border-gray-800/50 text-center text-sm ${TEXT_MUTED}`}>
                &copy; {currentYear} Mohsin Ali. All rights reserved.
                <p className="mt-1 text-xs text-gray-600">
                    Designed and Developed for Professional Portfolio.
                </p>
            </div>
        </motion.footer>
    );
}