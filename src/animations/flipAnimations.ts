import { Variants } from "framer-motion";

export const flipX: Variants = {
  hidden: { opacity: 0, rotateX: -90 },
  visible: { opacity: 1, rotateX: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

export const flipY: Variants = {
  hidden: { opacity: 0, rotateY: -90 },
  visible: { opacity: 1, rotateY: 0, transition: { duration: 0.8, ease: "easeOut" } },
};
