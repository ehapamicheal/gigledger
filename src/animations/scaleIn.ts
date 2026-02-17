import { Variants } from "framer-motion";

export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.4, ease: "easeOut" },
    },
};

export const scaleUp: Variants = {
    hidden: {opacity: 0, scale: 0.8  },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.8, },
    },
};