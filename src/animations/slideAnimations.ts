import { Variants } from "framer-motion";

export const slideUp: Variants = {
  hidden: { y: 100 },
  visible: { y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export const slideDown: Variants = {
  hidden: { y: -100 },
  visible: { y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export const slideLeft: Variants = {
  hidden: {opacity: 0, x: -80 },
  visible: {opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export const slideRight: Variants = {
  hidden: {opacity: 0, x: 80 },
  visible: {opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};