'use client';

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { IconHome, IconCode, IconSchool, IconUser, IconMenu2, IconX } from "@tabler/icons-react";


const navItems = [
  { texto: "Início", url: "/", icone: IconHome },
  { texto: "Projetos", url: "/projetos", icone: IconCode },
  { texto: "Currículo", url: "/curriculo", icone: IconSchool },
];

const navBarVariants: Variants = {
  hidden: { x: "-100%" },
  visible: {
    x: "0%",
    transition: { type: "spring" as const, damping: 30, stiffness: 400 },
  },
  exit: { x: "-100%" },
};

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>

      <button
        onClick={toggleMenu}
        className="fixed top-4 left-4 z-50 p-2 text-slate-200 bg-slate-800 rounded-md md:hidden"
      >
        {isOpen ? <IconX size={24} /> : <IconMenu2 size={24} />}
      </button>


      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            onClick={closeMenu}
            className="fixed inset-0 bg-black z-30 md:hidden"
          />
        )}
      </AnimatePresence>


      <AnimatePresence>
        {isOpen && (
          <motion.nav
            variants={navBarVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed z-40 bg-slate-900 h-screen w-64 p-4 border-r border-slate-700 flex flex-col items-start gap-4 md:hidden"
          >
            <div className="flex items-center gap-3 mb-6 mt-4">
              <IconUser size={28} className="text-blue-400" />
              <span className="text-xl font-bold text-white">Pedro Loureiro</span>
            </div>

            {navItems.map((item) => (
              <Link
                key={item.texto}
                href={item.url}
                onClick={closeMenu}
                className="flex items-center gap-3 px-4 py-3 text-slate-200 w-full hover:bg-slate-700 transition-colors duration-200 rounded-md hover:scale-105"
              >
                <item.icone size={20} className="text-slate-400" />
                <span className="text-sm font-medium">{item.texto}</span>
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <nav className="hidden md:flex flex-col bg-slate-900 h-screen w-64 p-4 border-r border-slate-700 md:flex-shrink-0">
        <div className="flex items-center gap-3 mb-6 mt-4">
          <IconUser size={28} className="text-blue-400" />
          <span className="text-xl font-bold text-white">Pedro Loureiro</span>
        </div>

        {navItems.map((item) => (
          <Link
            key={item.texto}
            href={item.url}
            className="flex items-center gap-3 px-4 py-3 text-slate-200 w-full hover:bg-slate-700 transition-colors duration-200 rounded-md hover:scale-105"
          >
            <item.icone size={20} className="text-slate-400" />
            <span className="text-sm font-medium">{item.texto}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
