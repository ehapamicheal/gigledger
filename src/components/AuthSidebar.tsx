"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeUp, bounceIn, slideLeft } from '@/animations';
import Link from 'next/link';

interface AuthSidebarProps {
  welcomeTitle: string;
  welcomeSubtitle: string;
  children: React.ReactNode;
}

const AuthSidebar = ({ welcomeTitle, welcomeSubtitle, children }: AuthSidebarProps) => {
  return (
    <div className="flex flex-col h-screen bg-white md:px-6 pt-5 md:pt-8 pb-8 w-full">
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

        {/*============= Welcome Text =============*/}
        <div className="mb-7 space-y-1 text-center md:text-start">
            <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-2xl md:text-3xl lg:text-[32px] font-inter font-medium text-dark-blue1"
            >
            {welcomeTitle}
            </motion.h1>
            <motion.p
            initial="hidden"
            animate="visible"
            variants={slideLeft}
            className="text-grey-1 text-sm md:text-base font-inter leading-relaxed font-normal"
            >
            {welcomeSubtitle}
            </motion.p>
        </div>

        {/*============= Form Content =============*/}
        <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex-1 w-full">
            {children}
        </motion.div>
    </div>
  );
};

export default AuthSidebar;