import { Variants } from "framer-motion";

export const zoomIn: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

export const zoomOut: Variants = {
  hidden: { opacity: 0, scale: 1.5 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

export const zoomInUp: Variants = {
  hidden: { opacity: 0, scale: 0.5, y: 50 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export const zoomInDown: Variants = {
  hidden: { opacity: 0, scale: 0.5, y: -50 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export const zoomInLeft: Variants = {
  hidden: { opacity: 0, scale: 0.5, x: 50 },
  visible: { opacity: 1, scale: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export const zoomInRight: Variants = {
  hidden: { opacity: 0, scale: 0.5, x: -50 },
  visible: { opacity: 1, scale: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export const zoomCard: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay: i * 0.1,
      ease: "easeOut",
    },
  }),
};