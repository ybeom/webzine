"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Article } from "@/lib/articles";

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const [isFlipping, setIsFlipping] = useState(false);
  const router = useRouter();

  const handleClick = () => {
    setIsFlipping(true);
  };

  return (
    <>
      {/* 카드 */}
      <motion.div
        className="relative w-full aspect-[3/4] cursor-pointer perspective-1000"
        onClick={handleClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="relative w-full h-full rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-neutral-600 transition-colors">
          {/* 썸네일 이미지 (플레이스홀더) */}
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center">
            <span className="text-6xl opacity-30">{article.title[0]}</span>
          </div>

          {/* 오버레이 정보 */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
            <h3 className="text-xl font-bold mb-2 line-clamp-2">
              {article.title}
            </h3>
            <p className="text-neutral-400 text-sm line-clamp-2">
              {article.subtitle}
            </p>
            <p className="text-neutral-500 text-xs mt-3">{article.date}</p>
          </div>
        </div>
      </motion.div>

      {/* 플립 애니메이션 오버레이 */}
      <AnimatePresence>
        {isFlipping && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="w-full h-full bg-neutral-950 flex items-center justify-center"
              initial={{ rotateY: 0 }}
              animate={{ rotateY: 180 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              onAnimationComplete={() => {
                router.push(`/${article.year}/${article.slug}`);
              }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* 앞면 - 카드 */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ backfaceVisibility: "hidden" }}
              >
                <div className="w-64 aspect-[3/4] rounded-2xl bg-neutral-900 flex items-center justify-center">
                  <span className="text-8xl opacity-30">{article.title[0]}</span>
                </div>
              </div>

              {/* 뒷면 - 제목 */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <div className="text-center p-8">
                  <h2 className="text-4xl md:text-6xl font-bold mb-4">
                    {article.title}
                  </h2>
                  <p className="text-neutral-400 text-xl">{article.subtitle}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
