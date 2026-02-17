"use client";

import Image from "next/image";
import { FaInstagram, } from "react-icons/fa";
import { HiOutlinePhone } from "react-icons/hi";
import { FiArrowUp } from "react-icons/fi";
import { GrAppleAppStore } from "react-icons/gr";
import { motion } from "framer-motion";
import { containerVariants, fadeDown, fadeUp, scaleUp, shake, slideLeft, slideRight, zoomIn, zoomInLeft, zoomInUp } from "@/animations";
import { Mail } from 'lucide-react';
import { PiFacebookLogoBold, PiLinkedinLogoBold, PiGooglePlayLogo } from "react-icons/pi";


const Footer = () => {

    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-primary pt-16 md:pt-20 pb-10 px-5 md:px-0">
            <div className="md:mx-auto md:w-[85%] max-w-7xl overflow-hidden">
                {/*============== Top Section ==============*/}
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    variants={containerVariants}
                    viewport={{amount: 0.2}}
                    className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12 md:mb-16">
                    <motion.div 
                    variants={slideLeft}
                        className="relative w-40 h-10">
                        <Image
                            src="/svgs/gigledger-white.svg"
                            alt="Gigledger Logo"
                            fill
                            className="object-contain"
                        />
                    </motion.div>

                    <motion.div
                        variants={fadeUp}
                        >
                         <a href="#home"
                        className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center hover:bg-white group transition-colors duration-300"
                        >
                            <FiArrowUp className="text-xl text-white group-hover:text-primary animate-bounce" />
                        </a>
                    </motion.div>

                    <motion.div
                        variants={zoomInUp}
                         className="flex items-center gap-4">
                        <span className="text-base md:text-lg font-medium text-white font-inter tracking-wider">Available on</span>
                        <div className="flex gap-3">
                            <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center duration-500 hover:scale-110 transition-transform">
                                <GrAppleAppStore className="text-3xl text-primary" />
                            </a>
                            <a href="#" className="flex items-center justify-center duration-500 hover:scale-110 transition-transform">
                                <PiGooglePlayLogo size={33} className="text-white" />
                            </a>
                        </div>
                    </motion.div>
                </motion.div>

                <div className="border-t border-white/10 pt-13 md:justify-items-stretch xl:justify-items-normal grid md:grid-cols-2 xl:grid-cols-6 gap-12 xl:gap-8">
                    {/*============== Column 1: Pre-sales ==============*/}
                    <motion.div 
                        initial="hidden"
                        whileInView="visible"
                        variants={containerVariants}
                        viewport={{amount: 0.2}}
                        className="lg:col-span-3">
                        <motion.h4 className="text-lg md:text-2xl font-inter text-white font-medium leading-6.5 tracking-[-0.4px] mb-8">Pre-sales questions?</motion.h4>
                        <div className="space-y-13">
                           <div className="space-y-6">
                                <motion.div 
                                    variants={zoomIn}
                                    className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-cylan-1 flex items-center justify-center">
                                        <Mail className="text-xl text-dark-blue1" />
                                    </div>
                                    <span className="text-base md:text-lg font-inter text-white font-normal leading-tight break-all whitespace-normal">support@gigledger.com</span>
                                </motion.div>

                                <motion.div
                                    variants={slideRight}
                                     className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-grey-2 flex items-center justify-center">
                                       <motion.span
                                        variants={shake}>
                                         <HiOutlinePhone className="text-xl text-dark-blue1" />
                                       </motion.span>
                                    </div>
                                    <span className="text-base md:text-lg font-inter text-white font-normal leading-tight">123-456-7890</span>
                                </motion.div>
                           </div>

                            <div className="flex gap-4">
                                <motion.div
                                    variants={zoomInLeft}>
                                    <a href="#" 
                                        className="w-10 h-10 rounded-full bg-dark-blue2 flex items-center justify-center group hover:-translate-y-1 duration-700 transition-transform ease-in-out">
                                        <PiFacebookLogoBold className="text-2xl text-white group-hover:text-cylan-1 transition-colors duration-300" />
                                    </a>
                                </motion.div>

                                <motion.div
                                    variants={fadeUp}>
                                    <a href="#" 
                                        className="w-10 h-10 rounded-full bg-dark-blue2 flex items-center justify-center group hover:-translate-y-1 duration-700 transition-transform ease-in-out">
                                        <FaInstagram className="text-2xl text-white group-hover:text-cylan-1 transition-colors duration-300" />
                                    </a>
                                </motion.div>

                                <motion.div
                                    variants={scaleUp}>
                                    <a href="#" 
                                        className="w-10 h-10 rounded-full bg-dark-blue2 flex items-center justify-center group hover:-translate-y-1 duration-700 transition-transform ease-in-out">
                                        <PiLinkedinLogoBold className="text-2xl text-white group-hover:text-cylan-1 transition-colors duration-300" />
                                    </a>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>

                    {/*============== Navigations ==============*/}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        variants={containerVariants}
                        viewport={{amount: 0.2}}
                        className="md:justify-self-end xl:justify-self-start">
                        <motion.h4 
                            variants={fadeUp}
                            className="text-lg md:text-2xl font-inter text-white font-medium leading-6.5 tracking-[-0.4px] mb-8">
                            Navigations

                        </motion.h4>
                        <ul className="space-y-8">
                            <motion.li
                                variants={fadeDown}>
                                <a href="#benfits" 
                                    className="text-base inline-block md:text-lg font-inter hover:text-cylan-1 text-white font-normal leading-tight hover:-translate-x-3 duration-700 transition-transform">
                                    Benefits
                                </a>
                            </motion.li>
                            <motion.li
                                variants={fadeDown}>
                                <a href="#testimonial" 
                                    className="text-base inline-block md:text-lg font-inter hover:text-cylan-1 text-white font-normal leading-tight hover:-translate-x-3 duration-700 transition-transform">
                                    Features
                                </a>
                            </motion.li>

                            <motion.li
                                variants={fadeDown}>
                                <a href="#pricing" 
                                     className="text-base inline-block md:text-lg font-inter hover:text-cylan-1 text-white font-normal leading-tight hover:-translate-x-3 duration-700 transition-transform">
                                    Pricing
                                </a>
                            </motion.li>

                            <motion.li
                                variants={fadeDown}>
                                <a href="#faq" 
                                     className="text-base inline-block md:text-lg font-inter hover:text-cylan-1 text-white font-normal leading-tight hover:-translate-x-3 duration-700 transition-transform">
                                    FAQs
                                </a>
                            </motion.li>
                        </ul>
                    </motion.div>

                    {/*============== Pages ==============*/}
                     <motion.div
                        initial="hidden"
                        whileInView="visible"
                        variants={containerVariants}
                        viewport={{amount: 0.2}}>
                        <motion.h4 
                            variants={fadeUp}
                            className="text-lg md:text-2xl font-inter text-white font-medium leading-6.5 tracking-[-0.4px] mb-8">
                            Pages

                        </motion.h4>
                        <ul className="space-y-8">
                            <motion.li
                                variants={fadeDown}>
                                <a href="#" 
                                    className="text-base inline-block md:text-lg font-inter hover:text-cylan-1 text-white font-normal leading-tight hover:-translate-x-3 duration-700 transition-transform">
                                   Schedule a Demo
                                </a>
                            </motion.li>
                        </ul>
                    </motion.div>
                   

                    {/*============== Others ==============*/}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        variants={containerVariants}
                        viewport={{amount: 0.2}}
                        className="md:justify-self-end xl:justify-self-start">
                        <motion.h4 
                            variants={fadeUp}
                            className="text-lg md:text-2xl font-inter text-white font-medium leading-6.5 tracking-[-0.4px] mb-8">
                            Others

                        </motion.h4>
                        <ul className="space-y-8">
                            <motion.li
                                variants={fadeDown}>
                                <a href="#support"                                  
                                    className="text-base inline-block md:text-lg font-inter hover:text-cylan-1 text-white font-normal leading-tight hover:-translate-x-3 duration-700 transition-transform">
                                   Support
                                </a>
                            </motion.li>
                            <motion.li
                                variants={fadeDown}>
                                <a href="#clients" 
                                    className="text-base inline-block md:text-lg font-inter hover:text-cylan-1 text-white font-normal leading-tight hover:-translate-x-3 duration-700 transition-transform">
                                    Clients
                                </a>
                            </motion.li>

                          
                        </ul>
                    </motion.div>
                   
                </div>

                {/*============== Bottom Section ==============*/}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    variants={scaleUp}
                    viewport={{amount: 0.2}}
                     className="text-center pt-16">
                    <p className="text-sm md:text-base text-white font-normal font-inter leading-relaxed">
                        &copy; {currentYear} RNN Studio. All Rights Reserved.
                    </p>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;