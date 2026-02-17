"use client";


import Image from "next/image";
import { motion } from "framer-motion";
import { containerVariants, expandVertical, fadeUp, slideLeft, zoomInRight } from "@/animations";
import { automationData } from "@/data/data";


const Automation = () => {
    return (
        <div className="bg-white py-15 md:py-24 px-5 md:px-0">
            <div className="md:mx-auto md:w-[85%] max-w-7xl flex flex-col lg:flex-row items-start gap-16 lg:gap-24">

                {/*============= Left Sticky Image =============*/}
                <div className="flex-1 w-full lg:sticky lg:top-30 2xl:top-32 lg:self-start">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ amount: 0.2 }}
                        variants={expandVertical}
                        className="relative aspect-square w-full rounded-[30px] overflow-hidden flex items-center justify-center"
                    >
                        <div className="relative w-full h-full">
                            <Image
                                src="/images/img-3.png"
                                alt="Automation illustration"
                                fill
                                className="object-contain"
                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                priority
                            />
                        </div>
                    </motion.div>
                </div>

                {/*============= Right Scrolling Content =============*/}
                <div className="flex-1 space-y-15 md:space-y-20 lg:space-y-36 lg:pt-13">
                    {automationData.map((item) => (
                        <motion.div
                            key={item.id}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ amount: 0.2 }}
                            variants={containerVariants}
                            className="space-y-6"
                        >
                            {/*============ Category Badge ============*/}
                            <motion.div
                                variants={fadeUp}
                                className="inline-block"
                            >
                                <span className="bg-dark-blue1 text-white text-[10px] md:text-xs font-medium font-inter tracking-[1.04px] px-3 py-1.5 rounded-full uppercase">
                                    {item.category}
                                </span>
                            </motion.div>

                            {/*============ Title ============*/}
                            <motion.h3
                                variants={slideLeft}
                                className="text-dark-blue1 text-3xl md:text-4xl lg:text-[45px] font-inter font-medium tracking-[-1px] leading-tight"
                            >
                                {item.title}
                            </motion.h3>

                            {/*============ Description ============*/}
                            <motion.p
                                variants={zoomInRight}
                                className="text-grey-1 font-inter font-normal leading-relaxed text-base md:text-lg"
                            >
                                {item.description}
                            </motion.p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default Automation;