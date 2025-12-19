"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { getYears } from "@/lib/articles";

export default function Home() {
  const years = getYears();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      {/* 타이틀 */}
      <motion.h1
        className="text-6xl md:text-8xl font-bold mb-4 tracking-tight"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        WEBZINE
      </motion.h1>

      <motion.p
        className="text-neutral-400 text-lg mb-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        Explore articles by year
      </motion.p>

      {/* 연도 버튼들 */}
      <motion.div
        className="flex flex-wrap gap-6 justify-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        {years.map((year, index) => (
          <Link key={year} href={`/${year}`}>
            <motion.div
              className="group relative w-40 h-40 md:w-48 md:h-48 bg-neutral-900 rounded-2xl flex items-center justify-center cursor-pointer overflow-hidden border border-neutral-800 hover:border-neutral-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
            >
              {/* 배경 그라데이션 효과 */}
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-800/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* 연도 텍스트 */}
              <span className="text-4xl md:text-5xl font-bold text-white group-hover:text-neutral-200 transition-colors">
                {year}
              </span>

              {/* 하단 라인 애니메이션 */}
              <div className="absolute bottom-0 left-0 h-1 bg-white w-0 group-hover:w-full transition-all duration-300" />
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </main>
  );
}
