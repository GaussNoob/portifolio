import React, { ElementType } from 'react';
import { motion } from 'framer-motion';
interface CardHabilidadeProps {
  icone: ElementType;
  texto: string;
}

export default function CardHabilidade({ icone: Icon, texto }: CardHabilidadeProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05, backgroundColor: '#475569' }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-2 bg-slate-700 text-slate-200 px-4 py-2 rounded-full text-sm font-medium transition-transform duration-200 cursor-pointer"
    >
      <Icon size={20} className="text-white" /> {texto}
    </motion.span>
  );
}
