import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  children: React.ReactNode;
  id: string;
}

export const SectionWrapper: React.FC<Props> = ({ children, id }) => {
  return (
    <motion.div
      key={id}
      id={id}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.96 }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number] // Custom cubic-bezier(0.16, 1, 0.3, 1)
      }}
      className="section-container"
      style={{ width: '100%' }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerContainer: React.FC<{ children: React.ReactNode; className?: string; style?: React.CSSProperties }> = ({ children, className, style }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04 // Stagger entry sequentially by 0.04 seconds
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className={className}
      style={{ ...style }}
    >
      {children}
    </motion.div>
  );
};

interface ItemProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const StaggerItem: React.FC<ItemProps> = ({ children, className, style }) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 25, scale: 0.97 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
      }
    }
  };

  return (
    <motion.div variants={itemVariants} className={className} style={{ ...style }}>
      {children}
    </motion.div>
  );
};
