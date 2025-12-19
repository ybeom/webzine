"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Article, itemStyles } from "@/lib/articles";

interface KnollingItemProps {
  article: Article;
  index: number;
}

export default function KnollingItem({ article, index }: KnollingItemProps) {
  const [isFlipping, setIsFlipping] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const router = useRouter();

  const style = itemStyles[article.itemType] || itemStyles.book;

  const handleClick = () => {
    setIsFlipping(true);
  };

  return (
    <>
      {/* 물건 아이템 */}
      <motion.div
        className="absolute cursor-pointer"
        style={{
          left: `${article.position.x}%`,
          top: `${article.position.y}%`,
          width: article.position.width,
        }}
        initial={{ opacity: 0, scale: 0, rotate: article.position.rotation }}
        animate={{
          opacity: 1,
          scale: article.position.scale,
          rotate: article.position.rotation,
        }}
        transition={{
          duration: 0.5,
          delay: 0.2 + index * 0.1,
          type: "spring",
          stiffness: 200,
        }}
        whileHover={{
          scale: article.position.scale * 1.1,
          rotate: 0,
          zIndex: 50,
        }}
        onClick={handleClick}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        {/* 그림자 */}
        <div
          className={`absolute inset-0 bg-black/30 blur-lg translate-y-2 ${style.shape}`}
        />

        {/* 메인 아이템 */}
        <div
          className={`relative aspect-square bg-gradient-to-br ${style.bg} ${style.shape} overflow-hidden shadow-xl flex items-center justify-center`}
        >
          {/* 아이콘 */}
          <span className="text-5xl opacity-80 select-none">{style.icon}</span>

          {/* 번호 라벨 (이미지처럼) */}
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-white text-black text-xs font-bold rounded flex items-center justify-center shadow-md">
            {index + 1}
          </div>
        </div>

        {/* 호버 시 제목 표시 */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 mt-3 bg-black/90 backdrop-blur-sm px-4 py-2 rounded-lg whitespace-nowrap z-50"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-white text-sm font-medium">{article.title}</p>
              <p className="text-neutral-400 text-xs">{article.subtitle}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* 플립 전환 애니메이션 */}
      <AnimatePresence>
        {isFlipping && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            {/* 배경 */}
            <motion.div
              className="absolute inset-0 bg-neutral-950"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />

            {/* 플립 컨테이너 */}
            <motion.div
              className="relative w-64 h-64"
              initial={{ scale: 1, rotateY: 0 }}
              animate={{ scale: [1, 1.5, 3], rotateY: 180 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              onAnimationComplete={() => {
                router.push(`/${article.year}/${article.slug}`);
              }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* 앞면 - 아이템 */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${style.bg} ${style.shape} flex items-center justify-center`}
                style={{ backfaceVisibility: "hidden" }}
              >
                <span className="text-8xl">{style.icon}</span>
              </div>

              {/* 뒷면 - 제목 */}
              <div
                className="absolute inset-0 bg-neutral-900 rounded-2xl flex items-center justify-center p-6"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {article.title}
                  </h2>
                  <p className="text-neutral-400 text-sm">{article.subtitle}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
