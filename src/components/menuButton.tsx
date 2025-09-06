'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { IconMenu2, IconX } from '@tabler/icons-react';

interface MenuButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

const MenuButton = ({ isOpen, onClick }: MenuButtonProps) => {
  return (
    <motion.button
      onClick={onClick}
      className="fixed z-50 top-4 left-4 p-2 bg-slate-800 rounded-full shadow-lg lg:hidden"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <motion.div
        key={isOpen ? 'open' : 'closed'}
        initial={{ rotate: isOpen ? 0 : 90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={{ rotate: -90, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {isOpen ? <IconX size={24} className="text-white" /> : <IconMenu2 size={24} className="text-white" />}
      </motion.div>
    </motion.button>
  );
};

export default MenuButton;