import React from 'react';
import { motion } from "framer-motion";
// Updated icons to match Mohsin Ali's profile
import { CheckCircle, Zap, Brain, Code, Database } from 'lucide-react'; 

// Theme Constants (Keep consistent with previous files)
const ACCENT_CYAN = "text-cyan-400";
const BG_SECONDARY = "bg-gray-800"; 
const BG_DARKER = "bg-gray-900";
const TEXT_MUTED = "text-gray-400";
// FEATURE_COLOR is kept teal/cyan to match the theme accent
const FEATURE_COLOR = "text-teal-400"; 

// Data structure for Service Offerings (UPDATED for Mohsin Ali: AI, Python, Data, Automation)
const serviceTiers = [
    { 
        name: "Python Engineering & Data", 
        desc: "Building high-performance Python backends, integrating with relational databases, and ensuring code quality via OOP principles.",
        priceRange: "★★☆ Long-Term/Retainer", 
        startPrice: "Custom Quote (Dev)",
        features: [
            "Advanced OOP Python Development",
            "SQL Database Design & Optimization",
            "Data Modeling (Schema Design)",
            "API Development (Flask/FastAPI)",
            "Code Refactoring & Unit Testing",
            "Version Control (Git) Integration",
            "Cloud Deployment Readiness",
        ],
        cta: "Start a Python Project",
        highlight: false,
    },
    { 
        name: "Agentic AI & LLM Systems", 
        desc: "Design and deploy autonomous AI agents and complex LLM applications following HNTKI principles for business intelligence.",
        priceRange: "★★★ Project Engagement", 
        startPrice: "Custom Quote (AI)",
        features: [
            "Agent Architecture Design",
            "LLM Integration (OpenAI/Custom)",
            "HNTKI Implementation Strategy",
            "Data Security & Privacy Review",
            "Scalable Deployment Strategy",
            "30-Day Performance Monitoring",
            "Custom Tool/Function Development",
        ],
        cta: "Discuss AI Project Scope",
        highlight: true,
    },
    { 
        name: "Automation & Scripting", 
        desc: "Short-term engagement for creating tailored Python scripts and CLIs to automate repetitive tasks and optimize workflows.",
        priceRange: "★☆☆ Short-Term", 
        startPrice: "Fixed Rate (Script)",
        features: [
            "Workflow Analysis & Optimization",
            "Custom Python Scripting (Fast Delivery)",
            "Command-Line Interface (CLI) Development",
            "Data Extraction/Parsing Automation",
            "Basic Data Visualization",
            "Detailed Automation Documentation",
        ],
        cta: "Request Automation Script",
        highlight: false,
    },
];

const FeatureItem = ({ text }) => (
    <li className="flex items-start space-x-3 text-gray-200">
        <CheckCircle className={`w-5 h-5 flex-shrink-0 ${FEATURE_COLOR}`} /> 
        <span className="text-base sm:text-sm">{text}</span>
    </li>
);

export default function PricingSection() {
    
    // Framer Motion Variants for Staggered Load
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    return (
        <section id="services" className={`py-12 lg:py-16 px-4 md:px-8 ${BG_DARKER} text-gray-100 max-w-7xl mx-auto`}>
            
            {/* Main Title - UPDATED for Mohsin Ali */}
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={`text-4xl sm:text-5xl font-extrabold mb-3 text-center ${ACCENT_CYAN}`}
                viewport={{ once: true }}
            >
                AI, Python, and Automation Services
            </motion.h2>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`text-lg sm:text-xl text-center mb-8 md:mb-10 ${TEXT_MUTED} max-w-3xl mx-auto`}
                viewport={{ once: true }}
            >
                Flexible engagement models tailored for **Agentic AI development**, **Advanced Python Engineering**, and **Workflow Automation**.
            </motion.p>

            {/* Service Tiers Grid (Using serviceTiers) */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
                initial="hidden"
                whileInView="visible"
                variants={containerVariants}
                viewport={{ once: true, amount: 0.3 }}
            >
                {serviceTiers.map((tier, index) => (
                    <motion.div 
                        key={index} 
                        className={`p-6 lg:p-8 rounded-2xl shadow-2xl flex flex-col h-full 
                                    ${tier.highlight ? 'bg-cyan-900/40 border-4 border-cyan-600' : `${BG_SECONDARY} border border-gray-700`}
                                    transition duration-300 ease-in-out hover:scale-[1.03] hover:shadow-cyan-900/80`}
                        variants={itemVariants}
                    >
                        {/* Title and Description */}
                        <div className="text-center mb-6">
                            <h3 className={`text-2xl lg:text-3xl font-extrabold ${tier.highlight ? ACCENT_CYAN : 'text-white'} flex items-center justify-center space-x-2`}>
                                {tier.highlight && <Brain className="w-6 h-6 animate-pulse" />} {/* Using Brain for AI highlight */}
                                <span>{tier.name}</span>
                            </h3>
                            <p className={`mt-2 ${TEXT_MUTED} text-sm`}>{tier.desc}</p>
                        </div>
                        
                        {/* Project Type / Value Indicator */}
                        <div className="text-center my-6">
                            <p className={`text-lg font-bold ${ACCENT_CYAN}`}>Engagement Model</p>
                            <p className={`text-3xl sm:text-4xl font-extrabold text-white mt-1`}>
                                {tier.priceRange}
                            </p>
                            <p className={`text-2xl sm:text-3xl font-extrabold ${ACCENT_CYAN} mt-3`}>
                                {tier.startPrice}
                            </p>
                            <p className={`text-xs ${TEXT_MUTED} mt-2`}>
                                Contact for a detailed scope and cost estimate.
                            </p>
                        </div>

                        {/* Features List */}
                        <ul className="space-y-3 flex-grow mb-8">
                            {tier.features.map((feature, idx) => (
                                <FeatureItem key={idx} text={feature} />
                            ))}
                        </ul>

                        {/* CTA Button */}
                        <a 
                            href="#contact" 
                            className={`block w-full text-center py-3.5 rounded-xl font-bold text-gray-900 
                                     ${tier.highlight ? 'bg-cyan-400 hover:bg-cyan-300' : 'bg-gray-200 hover:bg-white'} 
                                     transition duration-200 shadow-lg`}
                        >
                            {tier.cta}
                        </a>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}