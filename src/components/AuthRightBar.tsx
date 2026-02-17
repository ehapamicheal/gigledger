"use client";


import { InfiniteLogoSlider } from '@/components/ui/InfiniteLogoSlider';
import { clientsWorldWide } from '@/data/data';
import { motion } from 'framer-motion';
import { fadeUp } from '@/animations';

const AuthRightBar = () => {
  return (
    <div className="hidden lg:flex flex-col h-full bg-primary rounded-[30px] px-12 py-10 space-y-5">
        {/*============= Content Section =============*/}
        <div className="flex flex-col h-full">
            <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-white space-y-4"
            >
            <h2 className="text-4xl md:text-3xl font-inter font-medium leading-tight tracking-tight">
                The easiest way to manage freelancers
            </h2>
            <p className="text-white/80 text-lg font-inter font-normal">
                Enter your details to access your account
            </p>
            </motion.div>

            {/*============= Image Container =============*/}
            <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative overflow-hidden mt-auto w-full"
            >
            <img
                src="/images/img-1.png"
                alt="Dashboard illustration"
                className="h-60 w-full"
            />

            <div className="absolute bottom-0 inset-x-0 left-0 w-full h-4 blur-md bg-linear-to-br from-primary via-primary to-primary z-10 pointer-events-none" />
            </motion.div>

            {/*============= Logos Section =============*/}
            <div className="mt-auto space-y-4 overflow-hidden">
                <InfiniteLogoSlider 
                    items={clientsWorldWide} 
                    cardClassName="px-2 py-1 mx-2"
                    imageClassName="h-5"
                />
                <InfiniteLogoSlider 
                    items={clientsWorldWide} 
                    cardClassName="px-2 py-1 mx-2"
                    imageClassName="h-5"
                    reverse
                />
            </div>
        </div>
    </div>
  );
};

export default AuthRightBar;