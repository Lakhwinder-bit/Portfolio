export const animationVariants = {
  fadeUp: { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } },
  fadeIn: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  slideLeft: { hidden: { opacity: 0, x: -24 }, visible: { opacity: 1, x: 0 } },
  slideRight: { hidden: { opacity: 0, x: 24 }, visible: { opacity: 1, x: 0 } },
  scaleIn: { hidden: { opacity: 0, scale: .96 }, visible: { opacity: 1, scale: 1 } },
  stagger: { hidden: {}, visible: { transition: { staggerChildren: .12 } } },
  staggerItem: { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } },
};

export const motionTransition = { duration: .55, ease: [.22, 1, .36, 1] };
