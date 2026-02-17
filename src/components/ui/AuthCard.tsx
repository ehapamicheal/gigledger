"use client";

import Link from 'next/link';
import { IoArrowBackOutline } from 'react-icons/io5';
import { ReactNode } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { bounceIn, fadeUp, rotateInUpLeft, slideRight, zoomInRight } from '@/animations';

interface AuthCardProps {
    icon: ReactNode;
    title: string;
    subtitle: string;
    children: ReactNode;
    backToLink?: string;
    backToText?: string;
}

const AuthCard = ({
    icon,
    title,
    subtitle,
    children,
    backToLink,
    backToText = "Sign In"
}: AuthCardProps) => {
    return (
        <div className="mx-auto max-w-7xl flex flex-col items-center justify-center pt-3 md:pt-5 xl:pt-7 pb-4 h-full">
            <div className="w-full max-w-108 flex flex-col items-center justify-center">
                {/*============= Logo =============*/}
                <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={bounceIn}
                    className="mb-10 w-fit">
                    <Link href="/" className="w-fit">
                        <Image src="/svgs/gigledger-logo.svg" 
                            width={120}
                            height={21}
                            alt="Gigledger logo" 
                            className="hidden md:block h-auto w-auto"
                            priority
                        />

                        <img 
                            src="/svgs/gigledger-logo.svg"  
                            alt="Gigledger logo" 
                            className="md:hidden w-28 h-auto"
                        />
                    </Link>
                </motion.div>

                {/* Icon Circle */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={rotateInUpLeft}
                    className="w-16 h-16 md:h-20 md:w-20 rounded-full bg-gray-2/50 flex items-center justify-center mb-6">
                    <span className="text-gray-4">
                        {icon}
                    </span>
                </motion.div>

                {/* Title & Subtitle */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={zoomInRight}
                    className="text-center space-y-2 mb-8">
                    <h2 className="text-2xl md:text-3xl lg:text-[32px] font-inter font-medium text-dark-blue1">
                        {title}
                    </h2>
                    <p className="text-grey-1 text-sm md:text-base font-inter font-normal leading-relaxed">
                        {subtitle}
                    </p>
                </motion.div>

                {/* Form Content */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeUp}
                    className="w-full mb-8">
                    {children}
                </motion.div>

                {/* Back Link (Optional) */}
                {backToLink && (
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={slideRight}
                    >
                        <Link
                            href={backToLink}
                            className="flex items-center gap-2 text-grey-1 hover:text-primary transition-colors font-inter text-sm md:text-base"
                        >
                            <IoArrowBackOutline size={18} />
                            Back to <span className="text-primary font-medium">{backToText}</span>
                        </Link>
                    </motion.div>
                )}

            
            </div>
        </div>
    );
};

export default AuthCard;