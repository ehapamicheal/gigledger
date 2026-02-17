"use client";

import { motion } from "framer-motion";
import Link from "next/link";


interface ComingSoonProps {
  title?: string;
  linkPath?: string;
  linkText?: string;
}

const ComingSoon = ({
  title = "This page", 
  linkPath, 
  linkText 
}: ComingSoonProps ) => {
  return (
    <div className="min-h-[90vh] px-3 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-xl w-full text-center bg-white border border-black/10 rounded-[20px] p-10 shadow-sm"
      >
        <h1 className="text-2xl md:text-3xl font-inter font-semibold text-black mb-3">
          {title}
        </h1>

        <p className="text-grey-6 text-base md:text-lg mb-6 font-inter">
          This page is currently under development.
        </p>

        <span className="inline-block font-inter px-6 py-3 rounded-[15px] bg-primary/10 text-primary font-medium">
          Coming Soon
        </span>

        {linkPath && linkText && (
          <div className="mt-6">
            <Link 
              href={linkPath}
              className="font-inter text-dark-blue1 font-medium no-underline hover:underline hover:text-primary duration-300 transition-colors"
            >
              {linkText}
            </Link>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ComingSoon;