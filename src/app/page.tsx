'use client';

import NavBar from "@/components/navBar";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const nameVariants = {
  hidden: { width: 0 },
  visible: {
    width: "fit-content",
    transition: {
      duration: 1.5,
      ease: "easeOut" as const,
    },
  },
};

export default function Home() {
  const name = "Pedro Loureiro";

  return (
    <div className="flex bg-slate-900 text-slate-200 min-h-screen">
      <NavBar />
      <main className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl space-y-8"
        >

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden mx-auto shadow-lg border-4 border-blue-500"
          >
            <Image
              src="/profile.png"
              alt="Foto de Pedro Henrique"
              width={192}
              height={192}
              priority
              className="object-cover w-full h-full"
            />
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-extrabold text-white leading-tight"
          >
            Olá, eu sou{" "}
            <span className="relative text-blue-400 inline-block overflow-hidden whitespace-nowrap">
              <motion.span
                variants={nameVariants}
                initial="hidden"
                animate="visible"
              >
                {name}
              </motion.span>
              <motion.span
                aria-hidden="true"
                className="inline-block bg-blue-400 ml-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: 0.8,
                  delay: nameVariants.visible.transition.duration,
                }}
                style={{ width: "0.1em" }}
              >
                &nbsp;
              </motion.span>
            </span>
            .
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-slate-400 font-light"
          >
            Um desenvolvedor apaixonado por criar experiências digitais e
            soluções eficientes. Bem-vindo ao meu portfólio.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row justify-center gap-4 mt-8"
          >
            <Link href="/projetos">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-blue-500 text-white font-bold rounded-full shadow-lg hover:bg-blue-600 transition-colors duration-200"
              >
                Ver Projetos
              </motion.button>
            </Link>
            <Link href="/curriculo">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-transparent text-blue-400 border border-blue-400 font-bold rounded-full shadow-lg hover:bg-blue-400 hover:text-slate-900 transition-colors duration-200"
              >
                Ver Currículo
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
