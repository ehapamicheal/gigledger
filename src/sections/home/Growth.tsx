"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { containerVariants, expand, fadeUp, slideLeft, zoomIn } from "@/animations";
import { IoPlaySharp, IoClose } from "react-icons/io5";


const Growth = () => {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <div className="bg-gray-1 py-15 md:py-24 px-5 md:px-0">
            <div className="md:mx-auto md:w-[85%] max-w-7xl flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                {/*============= Left Content =============*/}
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ amount: 0.2 }}
                    variants={containerVariants}
                    className="flex-1 space-y-11">
                    {/* Badge */}
                    <motion.div 
                        variants={fadeUp}
                        className="inline-flex items-center gap-2 bg-white px-4 py-3 rounded-full">
                        <span className="w-8 h-8 bg-yellow-1 rounded-full flex items-center justify-center">
                            <FiArrowUpRight className="text-dark-blue1 animate-bounce" size={14} />
                        </span>
                        <span className="text-dark-blue1 font-inter font-medium text-sm">
                            85% Growth
                        </span>
                    </motion.div>

                    {/* Quote */}
                    <motion.h2
                        variants={zoomIn}
                        className="text-dark-blue1 text-3xl md:text-4xl xl:text-[45px] font-inter font-medium tracking-[-1px] leading-tight"
                    >
                       “Gigledger saved us so much time and money. It’s a Game-changer!”
                    </motion.h2>

                    {/* Author & Brand */}
                    <motion.div 
                        variants={slideLeft}
                        className="space-y-6">
                        <div>
                            <h4 className="text-dark-blue1 font-inter font-medium text-lg md:text-2xl tracking-[-0.44px]">Linda Smith</h4>
                            <p className="text-dark-blue1 font-inter font-normal leading-relaxed text-sm md:text-base">Managing Director</p>
                        </div>

                        <div className="">
                           <img 
                                src="/svgs/drip.svg"
                                alt="drip logo"
                            />
                        </div>
                    </motion.div>
                </motion.div>

                {/*============= Right Video/Image Container =============*/}
                <div className="flex-1 w-full relative aspect-4/3 sm:aspect-[4/3.5] lg:aspect-square">
                    <AnimatePresence mode="wait">
                        {!isPlaying ? (
                            <motion.div
                                key="image"
                                initial="hidden"
                                whileInView="visible"
                                variants={expand}
                                exit={{ opacity: 0 }}
                                className="relative w-full h-full"
                            >
                                <Image
                                    src="/images/img-4.png"
                                    alt="Growth success story"
                                    fill
                                    className="object-cover rounded-[3rem] shadow-2xl"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                />

                                {/* ============== Play Button Overlay ==============*/}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <motion.button type="button"
                                         onClick={() => setIsPlaying(true)}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="w-16 h-16 md:w-20 md:h-20 bg-white cursor-pointer group rounded-full flex items-center justify-center shadow-xl text-dark-blue1 z-10"
                                    >
                                        <IoPlaySharp size={30} className="text-dark-blue1 group-hover:text-primary" />
                                    </motion.button>
                                </div>
                            </motion.div>
                        ) : (
                             <motion.div
                                key="video"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="relative w-full h-full"
                            >
                                <div className="w-full h-full rounded-[3rem] overflow-hidden shadow-2xl bg-black">
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        src={`https://www.youtube.com/embed/FeLNpX1GljM?autoplay=1`}
                                        title="Investing vs Saving"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                        className="w-full h-full"
                                    ></iframe>
                                </div>

                                {/*============= Close/Reset Button =============*/}
                                <button type="button"
                                    onClick={() => setIsPlaying(false)}
                                    className="absolute -top-1 -right-3 cursor-pointer group bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors z-20"
                                >
                                   <IoClose className="text-dark-blue1 text-xl group-hover:rotate-90 transition duration-500 group-hover:text-primary"  />
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Growth;