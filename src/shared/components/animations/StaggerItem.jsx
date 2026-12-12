import { motion, useReducedMotion } from 'framer-motion';
import { animationVariants, motionTransition } from '../../../shared/constants/animationVariants.js';

export default function StaggerItem({ children, className = '', as: Element = motion.div }) {
  const reduceMotion = useReducedMotion();
  return <Element className={className} variants={animationVariants.staggerItem} initial={reduceMotion ? false : 'hidden'} transition={motionTransition}>{children}</Element>;
}
