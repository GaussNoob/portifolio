'use client';

import { motion } from 'framer-motion';
import { ElementType } from 'react';
import { IconExternalLink } from '@tabler/icons-react';

interface CardProjetoProps {
  titulo: string;
  descricao: string;
  tecnologias?: string[];
  link?: string;
  icone?: ElementType;
}

export default function CardProjeto({
  titulo,
  descricao,
  tecnologias = [],
  link,
  icone: Icon
}: CardProjetoProps) {
  return (
    <motion.div
      className="relative p-6 bg-slate-800 rounded-lg shadow-xl border border-slate-700 overflow-hidden group flex flex-col h-full"
      whileHover={{ scale: 1.05, backgroundColor: '#475569' }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-blue-300 flex items-center gap-3">
          {Icon && <Icon size={24} className="text-slate-400" />}
          {titulo}
        </h3>
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer">
            <IconExternalLink size={24} className="text-slate-400 hover:text-white transition-colors" />
          </a>
        )}
      </div>

      <p className="text-slate-300 mb-4 flex-1">{descricao}</p>

      {tecnologias.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tecnologias.map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 text-sm bg-slate-700 text-slate-300 rounded-full transition-colors duration-200 group-hover:bg-blue-500 group-hover:text-white"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
