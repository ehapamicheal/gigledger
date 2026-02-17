"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { fadeUp, slideLeft, scaleUp } from "@/animations";
import { streamlineData } from "@/data/data";


const Streamline = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className="bg-white py-20 px-5 md:px-0">
            <div className=" md:mx-auto md:w-[85%] max-w-7xl">
                {/*============== Title ==============*/}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ amount: 0.2 }}
                    variants={fadeUp}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-medium text-dark-blue1 tracking-[-1.2px] leading-tight font-inter">
                        Why you would love Gigledger 
                    </h2>
                    <h2 className="text-3xl md:text-5xl font-medium text-dark-blue1 tracking-[-1.2px] leading-tight font-inter">
                        Software designed to streamline.
                    </h2>
                </motion.div>

                <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12">
                    {/*============== Left: Accordion ==============*/}
                    <div className="w-full lg:w-1/2 space-y-9 overflow-hidden">
                        {streamlineData.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                  <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ amount: 0.2 }}
                                variants={slideLeft}
                                key={item.id}
                                className="lg:max-w-88 lg:w-full border-b border-dark-blue1/30 last:border-b-0 pb-6"
                            >
                                <div
                                    onClick={() => setActiveIndex(index)}
                                    className="flex items-start gap-4 w-full text-left cursor-pointer group"
                                >
                                    {Icon && (
                                    <div>
                                        <Icon className="text-2xl group-hover:text-primary transition-all duration-300" />
                                    </div>
                                    )}

                                    <h3 className="text-lg md:text-xl leading-tight tracking-[-0.4px] font-medium transition-colors duration-300 text-dark-blue1 group-hover:text-primary">
                                        {item.title}
                                    </h3>
                                </div>

                                <AnimatePresence>
                                    {activeIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="mt-4 text-grey-1 font-inter font-normal leading-relaxed text-sm md:text-base">
                                                {item.description}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                            )
                        })}
                    </div> 

                    

                    {/*============== Right: Image ==============*/}
                    <motion.div
                         initial="hidden"
                        whileInView="visible"
                        viewport={{ amount: 0.2 }}
                        variants={scaleUp}
                        className="w-full lg:w-1/2 relative flex justify-center lg:justify-end"
                    >
                        <div className="relative w-75 h-75 md:w-110 md:h-110 aspect-square rounded-full overflow-hidden">
                            <Image
                                src="/images/img-2.png"
                                alt="Streamline Design"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 300px, 500px"
                                priority
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Streamline;