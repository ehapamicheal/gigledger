"use client";

import { motion, AnimatePresence } from "framer-motion";
import { personasData, timeSheetWords } from "@/data/data";
import { fadeUp, slideLeft, flipX, flipY, zoomInLeft } from "@/animations";
import Link from "next/link";
import { useState, useEffect } from "react";



const TimeSheetSystem = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    // Continuous highlight cycling
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % timeSheetWords.length);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // Helper to get persona styles based on ID or name
    const getPersonaStyles = (id: string) => {
        switch (id) {
            case "employee":
                return { bgColor: "bg-[#E6F5F2]", offset: "" };
            case "vendor":
                return { bgColor: "bg-[#FDE7E7]", offset: "translate-y-12 mb-8 md:mb-10" };
            case "freelancer":
                return { bgColor: "bg-[#F7F7E1]", offset: "-translate-y-12" };
            case "consultant":
                return { bgColor: "bg-[#E7F0FD]", offset: "" };
            default:
                return { bgColor: "bg-gray-100", offset: "" };
        }
    };

    return (
        <section className="bg-white py-15 md:py-24 px-5 overflow-hidden">
            <div className="max-w-7xl md:mx-auto md:w-[85%]">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-6 items-center">
                    {/*============= Left Content =============*/}
                    <div className="flex flex-col gap-10">
                        <motion.h1 
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ amount: 0.2 }}
                            variants={fadeUp}
                            className="text-3xl ms:text-4xl md:text-5xl lg:text-[57px] flex flex-wrap items-center justify-center lg:justify-start font-inter font-semibold tracking-[-0.6px] leading text-dark-blue1 pointer-events-none">
                            {timeSheetWords.map((word, i) => (
                                <span key={i} className="relative inline-block px-4 py-2">
                                    <AnimatePresence>
                                        {activeIndex === i && (
                                            <motion.span
                                                layoutId="activeHighlight"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                                className={`absolute inset-0 rounded-full z-3 ${i % 2 === 0 ? "bg-grey-2" : "bg-wine-2"}`}
                                            />
                                        )}
                                    </AnimatePresence>
                                    <span className="relative z-10">{word}</span>
                                </span>
                            ))}
                        </motion.h1>

                        <div className="space-y-6 overflow-hidden">
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ amount: 0.2 }}
                                variants={zoomInLeft}
                            >
                                <Link
                                href="/sign-up"
                                className="bg-gray-900 px-8 py-3 rounded-full items-center gap-2 border-2 border-white inline-flex relative overflow-hidden transition-all duration-300 ease-in-out before:content-[''] before:absolute before:inset-0 before:bg-cylan-1 before:scale-x-0 before:origin-center before:transition-transform before:duration-500 before:z-0 hover:before:scale-x-100 active:scale-90 group"
                                >
                                <span className="w-2 h-2 bg-white rounded-full animate-pulse group-hover:bg-dark-blue1 transition-colors duration-300" />
                                <p className="group-hover:text-dark-blue1 text-white relative font-semibold text-sm md:text-base font-inter">
                                    Start 14-day free trial
                                </p>
                                </Link>
                            </motion.div>
                
                            <motion.p 
                                 initial="hidden"
                                whileInView="visible"
                                viewport={{ amount: 0.2 }}
                                variants={slideLeft}
                                className="text-grey-1 leading-relaxed font-normal text-sm md:text-base font-inter">
                                *No credit card required
                            </motion.p>
                        </div>
                    </div>

                    {/*============= Right Content - Persona Cards =============*/}
                    <div className="grid grid-cols-2 gap-y-7 ms:gap-y-10 md:gap-y-15 gap-x-4 ms:gap-x-6 sm:gap-x-10 md:gap-x-18 lg:pt-20">
                        {personasData.map((persona, idx) => {
                            const { bgColor, offset } = getPersonaStyles(persona.id);

                            return (
                                <motion.div
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ amount: 0.2 }}
                                    variants={idx % 2 === 0 ? flipY : flipX}
                                    key={persona.id}
                                    className={`relative w-full ${offset}`}>
                                    <div
                                        className={`relative rounded-3xl w-full overflow-hidden aspect-square ${bgColor}`}
                                    >
                                        <img
                                            src={persona.image}
                                            alt={persona.name}
                                            className="absolute top-0 left-0 w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                                        />

                                        {/* Label */}
                                        <div className="absolute left-2 ms:left-4 bottom-4 z-20">
                                            <span className="bg-white text-dark-blue1 text-xs md:text-sm font-semibold px-4 py-2 rounded-full shadow-md">
                                                {persona.name}
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TimeSheetSystem;