"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pricingData } from "@/data/data";
import { containerVariants, fadeUp, slideRight, zoomCard, zoomInLeft } from "@/animations";
import { FiCheck } from "react-icons/fi";
import Link from "next/link";

const Pricing = () => {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <div className="bg-white py-15 md:py-24 px-5 md:px-0">
            <div className="md:mx-auto md:w-[85%] max-w-7xl flex flex-col justify-center items-center overflow-hidden">
                {/*============== Header ==============*/}
                <motion.h2
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ amount: 0.2 }}
                    variants={slideRight}
                    className="text-3xl md:text-4xl lg:text-[47px] font-inter font-medium text-dark-blue1 leading-tight tracking-tight mb-13 text-center"
                >
                    Plans and Pricing
                </motion.h2>

                {/*============== Toggle Switch ==============*/}
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ amount: 0.2 }}
                    variants={zoomInLeft}
                    className="flex items-center gap-6 mb-16 relative">
                    <span className={`text-base md:text-lg font-medium transition-colors ${!isYearly ? "text-dark-blue1" : "text-dark-blue1/70"}`}>Monthly</span>

                    <label className="relative inline-block w-[3.5em] h-[2em] cursor-pointer">
                        <input
                            type="checkbox"
                            checked={isYearly}
                            onChange={() => setIsYearly(!isYearly)}
                            className="opacity-0 w-0 h-0 peer"
                        />

                        <span className="absolute inset-0 rounded-[30px] bg-white border border-dark-blue1 transition-all duration-400 peer-checked:bg-dark-blue1"></span>

                        <span className="absolute left-[0.27em] bottom-[0.25em] w-[1.5em] h-[1.5em] rounded-full bg-dark-blue1 transition-all duration-400 peer-checked:translate-x-[1.4em] peer-checked:bg-white"></span>
                    </label>



                    <span className={`text-base md:text-lg font-medium transition-colors ${isYearly ? "text-dark-blue1" : "text-dark-blue1/70"}`}>Yearly</span>

                    {/*============== Discount Badge ===========*/}
                    <div className="absolute -top-8 -right-2 bg-yellow-1 text-dark-blue1 text-[10px] font-medium font-inter px-2 py-1 rounded-full">
                        Save 30%
                    </div>
                </motion.div>

                {/*============== Pricing Cards ==============*/}
                <div className="w-full border border-light-cylan-1 rounded-[30px] overflow-hidden flex flex-col md:flex-row">
                    {pricingData.map((plan, idx) => (
                        <div key={plan.id} className={`flex-1 py-10 flex flex-col items-center text-center ${idx === 0 ? "border-b md:border-b-0 md:border-r border-light-cylan-1" : ""}`}>
                            <div className="px-3 md:px-8 lg:px-16 w-full flex flex-col items-center">
                                <motion.div
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ amount: 0.2 }}
                                    variants={containerVariants}
                                    className="mb-12 w-full flex flex-col items-center">
                                    <motion.h3
                                        variants={fadeUp}
                                        className="text-2xl md:text-[29px] font-inter font-medium leading-relaxed tracking-[-0.6px] text-dark-blue1 mb-4">
                                        {plan.name}
                                    </motion.h3>

                                    {/*============= Price Pill =============*/}
                                    <div className={`inline-block px-6 py-2 text-sm md:text-base rounded-full font-medium font-inter mb-6 whitespace-nowrap ${plan.id === "starter" ? "bg-light-gray1 text-dark-blue1" : "bg-wine-2 text-dark-blue1"
                                        }`}>
                                        ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}/ month
                                    </div>

                                    <motion.div
                                        variants={zoomInLeft}>
                                        <Link
                                            href="/sign-up"
                                            className="relative z-5 inline-block px-5 md:px-8 py-2.5 text-sm md:text-base font-inter font-medium tracking-[-0.32px] leading-tight text-dark-blue1 border-2 border-dark-blue1 rounded-full overflow-hidden transition-all duration-300 ease-in-out before:content-[''] before:absolute before:inset-0 before:bg-cylan-1 before:opacity-0 before:scale-x-0 before:transition-all before:duration-500 before:origin-center before:z-[-1] hover:before:opacity-100 hover:before:scale-x-100 active:scale-90"
                                        >
                                            {plan.buttonText}
                                        </Link>
                                    </motion.div>
                                </motion.div>
                            </div>

                            {/*============= Divider Line (Spans full width) =============*/}
                            <div className="w-full h-px bg-light-cylan-1/50 mb-12 hidden md:block" />

                            {/*============= Features List =============*/}
                            <div className="px-3 md:px-8 lg:px-16 w-full flex items-center justify-center">
                                <div className="flex items-center justify-center flex-col">
                                    <motion.ul
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ amount: 0.2 }}
                                        variants={containerVariants}
                                        className="space-y-4 w-full flex flex-col items-start">
                                        {plan.features.map((feature, fIdx) => (
                                            <motion.li
                                                variants={zoomCard}
                                                custom={fIdx}
                                                key={fIdx}
                                                className="flex items-center gap-2">
                                                <FiCheck className="text-dark-blue1 shrink-0 text-xl" />
                                                <span className="text-sm md:text-base font-inter font-medium text-dark-blue1">{feature}</span>
                                            </motion.li>
                                        ))}
                                    </motion.ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Pricing;