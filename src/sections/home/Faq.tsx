"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { faqData } from "@/data/data";
import { fadeUp, slideRight, slideLeft, zoomIn, shake, containerVariants } from "@/animations";
import { Mail } from 'lucide-react';
import { HiOutlinePhone } from "react-icons/hi";
import FaqItem from "@/components/ui/FaqItem";

const Faq = () => {
    const [openId, setOpenId] = useState<number | null>(1);

    return (
        <section className="bg-gray-1 py-15 lg:py-24 px-5 md:px-0">
            <div className="md:mx-auto md:w-[85%] max-w-7xl grid lg:grid-cols-2 gap-10 md:gap-15 lg:gap-19 overflow-hidden">
                {/*============== Left Side: Info ==============*/}
                <div className="w-full ">
                    <motion.h2
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ amount: 0.2 }}
                        variants={fadeUp}
                        className="text-3xl text-center lg:text-left md:text-4xl lg:text-[47px] font-inter font-medium text-dark-blue1 leading-tight tracking-tight mb-14"
                    >
                        Most common question asked by customers
                    </motion.h2>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ amount: 0.2 }}
                        variants={containerVariants}
                        className="space-y-8">
                        <motion.p
                            variants={slideRight}
                            className="text-dark-blue1 text-base md:text-lg leading-relaxed font-normal font-inter tracking-[-0.4px]">
                            For sales related enquiry
                        </motion.p>

                        <div className="space-y-6">
                            <motion.div
                                variants={zoomIn}
                                className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-cylan-1 flex items-center justify-center">
                                    <Mail className="text-xl text-dark-blue1" />
                                </div>
                                <span className="text-base md:text-lg font-inter text-dark-blue1 font-normal leading-tight break-all whitespace-normal">support@gigledger.com</span>
                            </motion.div>

                            <motion.div
                                variants={slideRight}
                                className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-grey-2 flex items-center justify-center">
                                    <motion.span
                                        animate="visible"
                                        variants={shake}>
                                        <HiOutlinePhone className="text-xl text-dark-blue1" />
                                    </motion.span>
                                </div>
                                <span className="text-base md:text-lg font-inter text-dark-blue1 font-normal leading-tight">123-456-7890</span>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/*============== Right Side: Accordion ==============*/}
                <div className="w-full">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ amount: 0.2 }}
                        variants={slideLeft}
                        className="space-y-10"
                    >
                        {faqData.map((item) => (
                            <FaqItem
                                key={item.id}
                                item={item}
                                isOpen={openId === item.id}
                                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                            />
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Faq;
