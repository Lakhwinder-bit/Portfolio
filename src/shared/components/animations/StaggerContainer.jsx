import { motion, useReducedMotion } from 'framer-motion';
import { animationVariants } from '../../../shared/constants/animationVariants.js';

export default function StaggerContainer({ children, className = '' }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} variants={animationVariants.stagger} initial={reduceMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: .2 }}>{children}</motion.div>;
}
