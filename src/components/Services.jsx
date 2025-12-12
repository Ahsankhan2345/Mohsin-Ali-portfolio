import React from 'react';
import { motion } from "framer-motion";
// Updated icons to reflect Mohsin Ali's focus: AI, Python, Data, Automation
import { Brain, Code, Database, Zap } from 'lucide-react';

// Theme Constants (Keep consistent with previous files)
const ACCENT_CYAN = "text-cyan-400";
const BG_SECONDARY = "bg-gray-800"; 
const TEXT_MUTED = "text-gray-400";

// Data structure for services, focused on Mohsin Ali's profile: AI, Python, Data, Automation
const mohsinServices = [
    { 
        icon: <Brain className="w-8 h-8" />,
        title: "Agentic AI & HNTKI Systems", 
        desc: "Designing and implementing intelligent, autonomous systems (Agentic AI) and LLM-powered applications, utilizing the HNTKI framework for advanced, self-correcting automation.",
        iconColor: "text-cyan-400",
        hoverBorder: "border-cyan-600/50",
    },
    { 
        icon: <Code className="w-8 h-8" />,
        title: "Advanced Python Development (OOP)", 
        desc: "Building robust, scalable back-end logic, CLI tools, and APIs using clean, highly maintainable Object-Oriented Programming (OOP) principles in Python.", 
        iconColor: "text-green-400", // Changed from teal for variation
        hoverBorder: "border-green-600/50",
    },
    { 
        icon: <Database className="w-8 h-8" />,
        title: "SQL, Data Modeling & Engineering", 
        desc: "Expertise in SQL database design (PostgreSQL/MySQL), efficient data modeling, and automating ETL (Extract, Transform, Load) processes for large datasets.", 
        iconColor: "text-indigo-400",
        hoverBorder: "border-indigo-600/50",
    },
    { 
        icon: <Zap className="w-8 h-8" />,
        title: "Automation & Scripting", 
        desc: "Creating high-impact automation scripts and command-line tools (CLIs) to streamline complex workflows, improve operational efficiency, and eliminate repetitive tasks.", 
        iconColor: "text-yellow-400",
        hoverBorder: "border-yellow-600/50",
    },
];

export default function ServicesSection() {
    
    // Framer Motion Variants for Staggered Load (Kept the same)
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.95 }, 
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
    };

    return (
        <section id="services" className="py-16 px-4 sm:px-8 bg-gray-900 text-gray-100 max-w-7xl mx-auto">
            
            {/* Main Title - UPDATED CONTENT for Mohsin Ali */}
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={`text-4xl font-extrabold mb-3 text-center ${ACCENT_CYAN}`}
                viewport={{ once: true }}
            >
                Core Technological Expertise
            </motion.h2>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`text-lg text-center mb-12 ${TEXT_MUTED}`}
                viewport={{ once: true }}
            >
                Specializing in Python development, intelligent automation, and building robust data-driven solutions.
            </motion.p>

            {/* Services Grid (Using mohsinServices) */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" 
                initial="hidden"
                whileInView="visible"
                variants={containerVariants}
                viewport={{ once: true, amount: 0.3 }}
            >
                {mohsinServices.map((service, index) => (
                    <motion.div 
                        key={index} 
                        className={`relative p-6 rounded-xl shadow-xl ${BG_SECONDARY} border border-gray-700 flex flex-col items-start space-y-3 
                                    transition duration-300 ease-in-out hover:bg-gray-700/50 hover:shadow-lg hover:${service.hoverBorder}`} 
                        variants={itemVariants}
                    >
                        {/* Icon Container */}
                        <div className={`p-3 bg-gray-700 rounded-lg border border-gray-600 ${service.iconColor}`}>
                            {service.icon}
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mt-2">{service.title}</h3>
                        <p className={`text-sm ${TEXT_MUTED} flex-grow`}>{service.desc}</p> 
                        
                        {/* Subtle CTA/Indicator */}
                        <a href="#contact" className={`text-xs font-semibold ${ACCENT_CYAN} flex items-center pt-2 hover:underline`}>
                            Inquire about this expertise →
                        </a>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}