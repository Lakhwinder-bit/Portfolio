import { motion } from 'framer-motion';
import { animationVariants, motionTransition } from '../../../shared/constants/animationVariants.js';

export default function StaggerItem({ children, className = '', as: Element = motion.div }) {
  return <Element className={className} variants={animationVariants.staggerItem} transition={motionTransition}>{children}</Element>;
}
