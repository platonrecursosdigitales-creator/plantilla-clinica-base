export const calendarSpring = {
  type: "spring" as const,
  stiffness: 260,
  damping: 22,
  mass: 1
};

export const standardEase = [0.22, 1, 0.36, 1] as [number, number, number, number];
export const softEase = [0.16, 1, 0.3, 1] as [number, number, number, number];

export const motionDurations = {
  fast: 0.16,
  normal: 0.32,
  slow: 0.68
};

export const revealVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: motionDurations.slow,
      ease: standardEase
    }
  }
};
