import { motion } from 'framer-motion';
import { animationVariants } from '../../../shared/constants/animationVariants.js';

export default function StaggerContainer({ children, className = '' }) {
  return <motion.div className={className} variants={animationVariants.stagger}>{children}</motion.div>;
}
