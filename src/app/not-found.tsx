'use client';

import Link from "next/link";
import Lottie from "lottie-react";
import animacao from "../../public/animations/404 error.json";
import NavBar from "@/components/navBar";
import { motion } from "framer-motion";

export default function NotFound() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex bg-slate-900 text-slate-200 min-h-screen">
      <NavBar />
      <main className="flex-1 flex flex-col items-center justify-center text-center p-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl space-y-6"
        >
          <motion.div variants={itemVariants} className="flex justify-center">
            <Lottie animationData={animacao} style={{ width: 300, height: 300 }} />
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl font-extrabold text-blue-400 leading-tight"
          >
            Página não encontrada
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-400 font-light"
          >
            A página que você está procurando não existe ou foi movida.
          </motion.p>

          <motion.div variants={itemVariants}>
            <Link href="/" className="px-6 py-3 bg-blue-500 text-white font-bold rounded-full shadow-lg hover:bg-blue-600 transition-colors duration-200">
              Voltar para a página inicial
            </Link>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}