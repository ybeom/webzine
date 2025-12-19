"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { getArticlesByYear, getYears } from "@/lib/articles";
import KnollingItem from "@/components/KnollingItem";

export default function YearPage() {
  const params = useParams();
  const year = params.year as string;
  const articles = getArticlesByYear(year);
  const years = getYears();

  if (articles.length === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-8">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-neutral-400 mb-8">해당 연도의 아티클이 없습니다.</p>
        <Link href="/" className="text-white underline hover:no-underline">
          홈으로 돌아가기
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-amber-100">
      {/* 헤더 */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 p-6 flex items-center justify-between bg-gradient-to-b from-amber-100 via-amber-100/80 to-transparent"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-amber-900 hover:text-amber-700 transition-colors"
          >
            &larr; Back
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-amber-900">
            {year}
          </h1>
        </div>

        {/* 연도 네비게이션 */}
        <div className="flex gap-2">
          {years.map((y) => (
            <Link
              key={y}
              href={`/${y}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                y === year
                  ? "bg-amber-900 text-amber-100 shadow-lg"
                  : "bg-amber-200 text-amber-800 hover:bg-amber-300"
              }`}
            >
              {y}
            </Link>
          ))}
        </div>
      </motion.header>

      {/* Knolling 캔버스 */}
      <div className="relative w-full min-h-screen pt-24 pb-12">
        {/* 배경 텍스처 */}
        <div className="absolute inset-0 opacity-30">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(120,53,15,0.3) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* 아이템 개수 표시 */}
        <motion.div
          className="absolute bottom-6 right-6 text-amber-800/60 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {articles.length}개의 아티클
        </motion.div>

        {/* 물건들 (Knolling 배치) */}
        <div className="relative w-full h-[80vh] max-w-6xl mx-auto">
          {articles.map((article, index) => (
            <KnollingItem key={article.slug} article={article} index={index} />
          ))}
        </div>

        {/* 안내 텍스트 */}
        <motion.p
          className="text-center text-amber-800/50 mt-8 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          물건을 클릭하면 아티클로 이동합니다
        </motion.p>
      </div>
    </main>
  );
}
