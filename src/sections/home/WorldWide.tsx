"use client";

import { motion } from "framer-motion";
import { InfiniteLogoSlider } from "@/components/ui/InfiniteLogoSlider";
import { clientsWorldWide } from "@/data/data";
import { zoomIn, zoomInLeft } from "@/animations";
import Link from "next/link";


const WorldWide = () => {
    return (
        <div className="bg-primary py-24 px-5 md:px-0">
            <div className="md:mx-auto md:w-[85%] max-w-7xl">
                {/*============ HEADER ============*/}
                <motion.h2
                   initial="hidden"
                    whileInView="visible"
                    viewport={{ amount: 0.2 }}
                    variants={zoomIn}
                    className="text-white text-3xl md:text-4xl xl:text-[45px] font-inter font-medium text-center mb-16 tracking-[-1px] leading-tight"
                >
                    Trusted by 2000+ Clients Worldwide
                </motion.h2>

                {/*============ LOGO SLIDER ============*/}
                <div className="space-y-10 mb-10 md:mb-13 xl:mb-18 overflow-hidden">
                    <InfiniteLogoSlider items={clientsWorldWide} />
                    <InfiniteLogoSlider items={clientsWorldWide} reverse />
                </div>

                {/*============ CTA BUTTON ============*/}  
                <motion.div 
                     initial="hidden"
                    whileInView="visible"
                    viewport={{ amount: 0.2 }}
                    variants={zoomInLeft}
                    className="flex justify-center">
                    <Link href="/sign-up"
                        className="bg-gray-900 px-8 py-3 rounded-full items-center gap-2 border-2 border-white inline-flex relative overflow-hidden transition-all duration-300 ease-in-out before:content-[''] before:absolute before:inset-0 before:bg-cylan-1 before:scale-x-0 before:origin-center before:transition-transform before:duration-500 before:z-0 hover:before:scale-x-100 active:scale-90 group"
                    >
                        <span className="w-2 h-2 bg-white rounded-full animate-pulse group-hover:bg-dark-blue1 duration-300 transition-colors" />
                        <p className="group-hover:text-dark-blue1 text-white relative font-semibold text-sm md:text-base leading-relaxed tracking-[-0.34px] font-inter">Start 14-day free trial</p>
                    </Link>
                </motion.div>
            </div>
        </div>
    );
};

export default WorldWide;