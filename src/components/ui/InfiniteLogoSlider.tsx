"use client";

import { motion } from "framer-motion";
import { ClientLogo } from "@/types/clientLogo";


interface LogoCardProps {
  logo: ClientLogo;
  className?: string;  
  imageClassName?: string;  
}

const LogoCard = ({
  logo,
  className = "",
  imageClassName = "",
}: LogoCardProps) => (
  <div
    className={`flex items-center justify-center bg-white px-6 py-3 rounded-full shadow-sm whitespace-nowrap min-w-max border border-gray-100 mx-4 ${className}`}
  >
    <img
      src={logo.icon}
      alt="company"
      className={`${imageClassName}`}
    />
  </div>
);

interface InfiniteLogoSliderProps {
  items: ClientLogo[];
  reverse?: boolean;
  duration?: number;

  cardClassName?: string;        // controls padding / spacing
  imageClassName?: string;       // controls logo size
}

export const InfiniteLogoSlider = ({
  items,
  reverse = false,
  duration = 30,
  cardClassName = "",
  imageClassName = "",
}: InfiniteLogoSliderProps) => {
  return (
    <div className="flex overflow-hidden relative w-full group">
      <motion.div
        initial={{ x: reverse ? "-50%" : "0%" }}
        animate={{ x: reverse ? "0%" : "-50%" }}
        transition={{
          duration: duration,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex"
      >
        {[...items, ...items].map((logo, idx) => (
          <LogoCard
            key={idx}
            logo={logo}
            className={cardClassName}
            imageClassName={imageClassName}
          />
        ))}
      </motion.div>

      <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-primary z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l from-primary z-10 pointer-events-none" />
    </div>
  );
};