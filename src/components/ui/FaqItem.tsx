"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";
import clsx from "clsx";

interface FaqItemProps {
    item: {
        id: number;
        title: string;
        description: string;
    };
    isOpen: boolean;
    onClick: () => void;
}

const FaqItem = ({ item, isOpen, onClick }: FaqItemProps) => {
    return (
        <div className="border-b border-b-dark-blue1/20 pb-8 last:border-0">
            <div
                onClick={onClick}
                className="w-full flex items-start 2xl:items-center justify-between gap-4 group cursor-pointer"
            >
                <h3 className="text-base md:text-lg text-dark-blue1 group-hover:text-cylan-2 font-medium transition-colors duration-300">
                    {item.title}
                </h3>
                <div>
                    <FiChevronDown
                        className={clsx("text-2xl duration-500 transition-all",
                            isOpen ? "text-cylan-2 rotate-180" : "text-dark-blue1 rotate-0"
                        )}
                    />
                </div>
            </div>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <p className="mt-4 text-grey-1 font-inter font-normal leading-relaxed text-sm md:text-base">
                            {item.description}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default FaqItem;