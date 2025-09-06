'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface CardCursoProps {
  titulo: string;
  instituicao: string;
  descricao: string;
  tecnologias: string[];
}

export default function CardCurso({ titulo, instituicao, descricao, tecnologias }: CardCursoProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, backgroundColor: '#334155' }}
      transition={{ duration: 0.2 }}
      className="p-4 rounded-lg bg-slate-800 border border-slate-700 cursor-pointer group"
    >
      <h3 className="text-xl font-bold text-blue-300">{titulo}</h3>
      <p className="text-sm text-slate-400 italic mb-2">{instituicao}</p>
      <p className="mt-2 text-slate-300 mb-4">{descricao}</p>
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
    </motion.div>
  );
}