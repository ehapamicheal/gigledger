"use client";


import { motion } from "framer-motion";
import Image from "next/image";
import { containerVariants, fadeUp, slideRight, zoomInDown } from "@/animations";
import Link from "next/link";


const Hero = () => {
  return (
   <div className="px-5 md:px-0 mt-10 xl:mt-15 md:pt-6 bg-primary">
        <div className="md:mx-auto md:w-[85%] max-w-7xl overflow-hidden">
            {/*============== Top Section: Title and Description ==============*/}
            <div className="flex flex-col mb-10 md:mb-13 xl:mb-24 xl:flex-row xl:justify-between items-start xl:items-start gap-8 overflow-hidden">
                {/*============== Left: Title ==============*/}
                <motion.div
                initial="hidden"
                animate="visible"
                variants={zoomInDown}
                className=""
                >
                <h1 className="text-3xl ms:text-4xl md:text-5xl font-medium font-inter text-white leading-tight tracking-[-0.7px]">
                    An Easy-To-Use <br />
                    <span className="bg-white text-black px-4 md:px-8 py-1 md:py-2 rounded-full inline-block">Timesheet</span> and Invoicing <br />
                    <span className="bg-white text-black px-4 md:px-8 py-1 md:py-2 rounded-full inline-block md:mt-2">Management</span> System <br />
                    for Freelancers
                </h1>
                </motion.div>

                {/*============== Right: Description and CTA ==============*/}
                <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="xl:w-87.5 md:mt-10"
                >
                    <motion.p 
                        variants={slideRight}
                        className="text-base md:text-lg text-light-brand/80 font-medium leading-relaxed">
                        <span className="font-bold text-light-brand">Organize</span> contracts, <span className="font-bold text-light-brand">submit</span> timesheets, automate follow-ups, and <span className="font-bold text-light-brand">generate</span> invoices from one place.
                    </motion.p>

                    <motion.div 
                        variants={fadeUp}
                        className="mt-10">
                        <Link href="/sign-up" className="relative z-10 inline-flex items-center gap-2 bg-white py-3 px-6 rounded-full overflow-hidden transition-all duration-300 ease-in-out before:content-[''] before:absolute before:inset-0 before:bg-cylan-1 before:scale-x-0 before:origin-center before:transition-transform before:duration-500 before:z-0 hover:before:scale-x-100 hover:text-white active:scale-90 group">
                        <span className="relative z-10 w-2 h-2 bg-primary group-hover:bg-black rounded-full animate-pulse"></span>
                        <p className="relative z-10 text-primary group-hover:text-black text-sm md:text-base font-semibold leading-relaxed">Get Started</p>
                        </Link>

                    </motion.div>
                </motion.div>
            </div>

            {/*============== Bottom Section: Main Illustration ==============*/}
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="w-full -mb-5">
                <div className="relative w-full aspect-16/10 md:aspect-video">
                <Image
                    src="/images/img-1.png"
                    alt="Dashboard Preview"
                    fill
                    className="object-contain"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                </div>
            </motion.div>
        </div>
   </div>
  )
}

export default Hero;