'use client';

import { motion } from "framer-motion";
import { IconBrandGithub, IconBrandLinkedin, IconMail, IconArrowNarrowUp } from "@tabler/icons-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const [currentYear, setCurrentYear] = useState(2024);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-slate-900 border-t border-slate-700 p-8 md:p-12 text-slate-400 text-center">
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="flex items-center space-x-6">
          <Link href="https://github.com/GaussNoob" target="_blank" rel="noopener noreferrer">
            <motion.div
              whileHover={{ scale: 1.2, color: '#FFFFFF' }}
              className="transition-colors duration-200"
            >
              <IconBrandGithub size={24} />
            </motion.div>
          </Link>
          <Link href="https://www.linkedin.com/in/pedro-galv%C3%A3o-95a12b239/" target="_blank" rel="noopener noreferrer">
            <motion.div
              whileHover={{ scale: 1.2, color: '#0A66C2' }}
              className="transition-colors duration-200"
            >
              <IconBrandLinkedin size={24} />
            </motion.div>
          </Link>
          <Link href="mailto:galvaoloureiro15@gmail.com">
            <motion.div
              whileHover={{ scale: 1.2, color: '#f59e0b' }}
              className="transition-colors duration-200"
            >
              <IconMail size={24} />
            </motion.div>
          </Link>
        </div>

        <p className="text-sm">
          &copy; {currentYear} Pedro Loureiro. Todos os direitos reservados.
        </p>

        <motion.button
          onClick={handleScrollToTop}
          whileHover={{ scale: 1.1, y: -2 }}
          className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors duration-200 cursor-pointer"
        >
          <span className="font-semibold text-sm">Voltar ao topo</span>
          <IconArrowNarrowUp size={20} />
        </motion.button>
      </div>
    </footer>
  );
}