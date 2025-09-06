'use client';

import { IconWindowMinimize, IconSquares, IconX } from "@tabler/icons-react";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <header className="bg-slate-900 border-b border-slate-700 shadow-md">
      <nav className="flex justify-end p-2 md:p-3">
        <ul className="flex items-center gap-2 md:gap-3">
          <motion.li
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center justify-center w-6 h-6 rounded-full bg-rose-500 text-rose-500 hover:text-white transition-colors duration-200 cursor-pointer"
          >
            <IconX size={14} className="opacity-0 hover:opacity-100 transition-opacity duration-200" />
          </motion.li>
          <motion.li
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center justify-center w-6 h-6 rounded-full bg-amber-400 text-amber-400 hover:text-white transition-colors duration-200 cursor-pointer"
          >
            <IconWindowMinimize size={14} className="opacity-0 hover:opacity-100 transition-opacity duration-200" />
          </motion.li>
          <motion.li
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500 text-emerald-500 hover:text-white transition-colors duration-200 cursor-pointer"
          >
            <IconSquares size={14} className="opacity-0 hover:opacity-100 transition-opacity duration-200" />
          </motion.li>
        </ul>
      </nav>
    </header>
  );
}