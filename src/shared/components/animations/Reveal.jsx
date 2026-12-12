import { motion, useReducedMotion } from "framer-motion";
import {
  animationVariants,
  motionTransition,
} from "../../../shared/constants/animationVariants.js";

export default function Reveal({
  children,
  className,
  delay = 0,
  variant = "fadeUp",
  as: Element = motion.div,
}) {
  const reduceMotion = useReducedMotion();
  const states = animationVariants[variant] || animationVariants.fadeUp;
  return (
    <Element
      className={className}
      variants={states}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      transition={{ ...motionTransition, delay }}
    >
      {children}
    </Element>
  );
}
