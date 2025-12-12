import React from 'react';
// Updated icon imports to be consistent with Mohsin Ali's focus (AI, Python, Data)
import { Zap, Brain, Terminal, BarChart2, TrendingUp, Code, Database } from 'lucide-react'; 
import { motion } from "framer-motion";

// Theme Colors (Cyan/Teal from previous conversation)
const ACCENT_CYAN = "text-cyan-400";
const BADGE_BG_TEAL = "bg-teal-600";
const BG_SECONDARY = "bg-gray-800"; // Used for cards/experience boxes
const TEXT_MUTED = "text-gray-400";

// Image URL (Updated for an AI/Code/Data visual)
const LARGE_VISUAL_IMAGE_URL = "\about.avif"; // Code/Data/Tech visual

// Data Structure for Core Skills (UPDATED for Mohsin Ali - AI, Python, Automation)
const coreSkills = [
    { icon: <Brain className="w-6 h-6" />, name: "Agentic AI & LLMs (HNTKI)", level: "Advanced" },
    { icon: <Code className="w-6 h-6" />, name: "Advanced Python & OOP", level: "Expert" },
    { icon: <Zap className="w-6 h-6" />, name: "Automation & Scripting", level: "Proficient" },
    { icon: <Database className="w-6 h-6" />, name: "SQL & Relational Databases", level: "Skilled" }, // Changed icon and focus
    { icon: <BarChart2 className="w-6 h-6" />, name: "Data Analysis & Visualization", level: "Advanced" },
    { icon: <TrendingUp className="w-6 h-6" />, name: "Full-Stack Concepts (APIs, DevOps)", level: "Intermediate" },
];

export default function AboutSection() {
    
    // Framer Motion Variants for Staggered Load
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
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    return (
        <section id="about" className="py-24 px-4 sm:px-8 bg-gray-900 text-gray-100 max-w-7xl mx-auto">
            
            {/* Main Title */}
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={`text-5xl font-extrabold mb-12 text-center ${ACCENT_CYAN}`}
                viewport={{ once: true }}
            >
                About Mohsin Ali
            </motion.h2>

            {/* Content Grid: Summary (Left) and Skills (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
                
                {/* === Professional Summary & Approach (Left 2/3) - UPDATED TEXT for Mohsin Ali === */}
                <motion.div 
                    className="lg:col-span-2 space-y-6"
                    initial="hidden"
                    whileInView="visible"
                    variants={containerVariants}
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <motion.h3 
                        className="text-3xl font-bold text-gray-200"
                        variants={itemVariants}
                    >
                        Pioneering <span className={ACCENT_CYAN}>Automation</span> with <span className="text-teal-400">Intelligent Systems</span>
                    </motion.h3>

                    {/* Professional Summary (Detailed Content) */}
                    <motion.p className={`text-lg ${TEXT_MUTED} leading-relaxed`} variants={itemVariants}>
                        I am Mohsin Ali, a future-focused BSCS student specializing in Advanced Python, Databases, and Agentic AI (HNTKI)**. My mission is to bridge technical depth with practical implementation, creating scalable and intelligent software solutions that solve real-world business problems.
                    </motion.p>

                    {/* Journey and Approach (Detailed Content) */}
                    <motion.p className={`text-lg ${TEXT_MUTED} leading-relaxed`} variants={itemVariants}>
                        My core expertise lies in developing robust, automated systems using Python. I am proficient in object-oriented programming, data handling (SQL/NoSQL), and leveraging AI/ML concepts to build self-correcting, agent-based architectures. I thrive on challenging projects that demand clean code and efficient performance across the full stack.
                    </motion.p>
                    
                    {/* Call to Action */}
                    <motion.p className="text-xl font-semibold pt-4 text-white" variants={itemVariants}>
                        Let's build the next generation of smart, automated digital infrastructure.
                    </motion.p>
                    
                    {/* --- LARGE VISUAL ELEMENT --- */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }} 
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="mt-8 w-full rounded-xl overflow-hidden shadow-2xl shadow-cyan-900/40 border-2 border-cyan-600/50"
                    >
                        <img 
                            src={LARGE_VISUAL_IMAGE_URL} 
                            alt="AI, Python, and Data Automation Visual" 
                            className="w-full h-auto object-cover max-h-96" 
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1550098939-f9c3f0b2f15d?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"; }}
                        />
                    </motion.div>

                </motion.div>
                
                {/* === Core Expertise (Skills Grid Only) (Right 1/3) === */}
                <div className="lg:col-span-1">

                    <motion.h3 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-2xl font-bold text-gray-200 mb-6 border-b border-gray-700 pb-3"
                        viewport={{ once: true }}
                    >
                        Core Expertise
                    </motion.h3>
                    <motion.div 
                        className="space-y-4"
                        initial="hidden"
                        whileInView="visible"
                        variants={containerVariants}
                        viewport={{ once: true, amount: 0.5 }}
                    >
                        {coreSkills.map((skill, index) => (
                            <motion.div 
                                key={index} 
                                className={`flex items-center space-x-4 p-4 rounded-xl ${BG_SECONDARY} shadow-xl border border-gray-700 transition duration-300 ease-in-out hover:bg-gray-700 hover:shadow-cyan-900/50`}
                                variants={itemVariants}
                            >
                                <div className={`p-2 rounded-full ${BADGE_BG_TEAL} text-gray-900 flex-shrink-0`}>
                                    {skill.icon}
                                </div>
                                <div>
                                    <p className="text-lg font-semibold text-white">{skill.name}</p>
                                    <span className={`text-sm ${TEXT_MUTED}`}>{skill.level}</span>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
            
            {/* === Professional Experience Section (Bottom) - UPDATED ROLES for Mohsin Ali === */}
            <motion.h3 
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className={`text-3xl font-bold mb-6 ${ACCENT_CYAN} mt-16`} 
                viewport={{ once: true }}
            >
                Academic & Project Experience
            </motion.h3>
            
            <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
                initial="hidden"
                whileInView="visible"
                variants={containerVariants}
                viewport={{ once: true, amount: 0.5 }}
            >
                {/* Experience 1: AI/Automation/Python Focus */}
                <motion.div 
                    className={`p-6 rounded-xl shadow-2xl ${BG_SECONDARY} border border-gray-700 hover:border-cyan-600 transition duration-300`}
                    variants={itemVariants}
                >
                    <h4 className="text-xl font-semibold text-white">Python Automation & AI Research</h4>
                    <p className={`text-lg ${ACCENT_CYAN}`}>University Research Project (BSCS)</p>
                    <p className={`text-sm ${TEXT_MUTED} mb-3`}>Ongoing - 2025</p>
                    <p className={TEXT_MUTED}>Developing an agentic system using advanced Python libraries (LangChain, OpenAI API) to automate complex data extraction and analytical tasks. Focused on implementing HNTKI principles for scalable, self-managing workflows.</p>
                </motion.div>

                {/* Experience 2: Data/Full-Stack Focus */}
                <motion.div 
                    className={`p-6 rounded-xl shadow-2xl ${BG_SECONDARY} border border-gray-700 hover:border-teal-600 transition duration-300`}
                    variants={itemVariants}
                >
                    <h4 className="text-xl font-semibold text-white">Full-Stack Data Visualization Project</h4>
                    <p className={`text-lg text-teal-400`}>Independent Development</p>
                    <p className={`text-sm ${TEXT_MUTED} mb-3`}>Q3 2024</p>
                    <p className={TEXT_MUTED}>Designed and built a full-stack application using Flask (Python) and PostgreSQL to process raw data and visualize key metrics via a web interface. Concentrated on API development and efficient database schema design for performance.</p>
                </motion.div>
            </motion.div>
        </section>
    );
}