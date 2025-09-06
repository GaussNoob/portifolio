'use client';

import { useState, useMemo } from "react";
import NavBar from "@/components/navBar";
import CardProjeto from "@/components/cardProjeto";
import { motion, AnimatePresence, easeOut } from "framer-motion";
import { projetos, techIcons } from "@/data/projetosData";
import { ElementType } from "react";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

export default function Projetos() {
  const [filtro, setFiltro] = useState<string>('all');

  const todasTecnologias = useMemo(() => {
    const techs = new Set<string>();
    projetos.forEach(projeto => {
      projeto.tecnologias?.forEach(tech => techs.add(tech));
    });
    return Array.from(techs);
  }, []);

  const projetosFiltrados = useMemo(() => {
    if (filtro === 'all') return projetos;
    return projetos.filter(projeto => projeto.tecnologias?.includes(filtro));
  }, [filtro]);

  const handleFiltroClick = (tecnologia: string) => setFiltro(tecnologia);

  return (
    <div className="flex bg-slate-900 text-slate-200 min-h-screen">
      <NavBar />
      <main className="flex-1 p-8 md:p-12 lg:p-16 overflow-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold mb-4 text-blue-400"
        >
          Meus Projetos
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap gap-3 mb-8"
        >
          <button
            onClick={() => handleFiltroClick('all')}
            className={`px-4 py-2 rounded-full font-medium transition-colors duration-200 ${filtro === 'all'
              ? 'bg-blue-500 text-white'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
          >
            Todos
          </button>

          {todasTecnologias.map(tech => (
            <button
              key={tech}
              onClick={() => handleFiltroClick(tech)}
              className={`px-4 py-2 rounded-full font-medium transition-colors duration-200 ${filtro === tech
                ? 'bg-blue-500 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
            >
              {tech}
            </button>
          ))}
        </motion.div>

        <motion.section
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="wait">
            {projetosFiltrados.map((projeto) => {
              const primaryTech = projeto.tecnologias?.[0] || 'default';

              // TIPAGEM SEGURA PARA ÍCONES
              const ProjectIcon: ElementType = techIcons[
                primaryTech as keyof typeof techIcons
              ] || techIcons.default;

              return (
                <motion.div
                  key={projeto.titulo}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <CardProjeto
                    titulo={projeto.titulo}
                    descricao={projeto.descricao}
                    tecnologias={projeto.tecnologias}
                    link={projeto.link}
                    icone={ProjectIcon}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.section>
      </main>
    </div>
  );
}
