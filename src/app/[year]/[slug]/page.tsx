"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { getArticle } from "@/lib/articles";

export default function ArticlePage() {
  const params = useParams();
  const year = params.year as string;
  const slug = params.slug as string;
  const article = getArticle(year, slug);

  if (!article) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-8">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-neutral-400 mb-8">아티클을 찾을 수 없습니다.</p>
        <Link href="/" className="text-white underline hover:no-underline">
          홈으로 돌아가기
        </Link>
      </main>
    );
  }

  // 마크다운 간단 파싱 (## 헤더, ### 서브헤더, 리스트 등)
  const renderContent = (content: string) => {
    const lines = content.trim().split("\n");
    const elements: React.ReactNode[] = [];
    let listItems: string[] = [];
    let orderedListItems: string[] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`ul-${elements.length}`} className="list-disc list-inside mb-6 space-y-2 text-neutral-300">
            {listItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        );
        listItems = [];
      }
      if (orderedListItems.length > 0) {
        elements.push(
          <ol key={`ol-${elements.length}`} className="list-decimal list-inside mb-6 space-y-2 text-neutral-300">
            {orderedListItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        );
        orderedListItems = [];
      }
    };

    lines.forEach((line, index) => {
      const trimmedLine = line.trim();

      if (trimmedLine.startsWith("### ")) {
        flushList();
        elements.push(
          <h3 key={index} className="text-xl font-semibold mt-8 mb-4 text-white">
            {trimmedLine.replace("### ", "")}
          </h3>
        );
      } else if (trimmedLine.startsWith("## ")) {
        flushList();
        elements.push(
          <h2 key={index} className="text-2xl font-bold mt-10 mb-4 text-white">
            {trimmedLine.replace("## ", "")}
          </h2>
        );
      } else if (trimmedLine.startsWith("- ")) {
        listItems.push(trimmedLine.replace("- ", ""));
      } else if (/^\d+\.\s/.test(trimmedLine)) {
        orderedListItems.push(trimmedLine.replace(/^\d+\.\s/, ""));
      } else if (trimmedLine === "") {
        flushList();
      } else {
        flushList();
        elements.push(
          <p key={index} className="text-neutral-300 leading-relaxed mb-4">
            {trimmedLine}
          </p>
        );
      }
    });

    flushList();
    return elements;
  };

  return (
    <motion.main
      className="min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* 히어로 섹션 */}
      <div className="relative h-[50vh] min-h-[400px] flex items-end">
        {/* 배경 */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-neutral-950">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[20rem] font-bold opacity-5">{article.title[0]}</span>
          </div>
        </div>

        {/* 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent" />

        {/* 콘텐츠 */}
        <div className="relative z-10 max-w-4xl mx-auto px-8 pb-12 w-full">
          <Link
            href={`/${year}`}
            className="text-neutral-500 hover:text-white transition-colors mb-6 inline-block"
          >
            &larr; {year} 아티클 목록
          </Link>

          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {article.title}
          </motion.h1>

          <motion.p
            className="text-xl text-neutral-400 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {article.subtitle}
          </motion.p>

          <motion.p
            className="text-neutral-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {article.date}
          </motion.p>
        </div>
      </div>

      {/* 본문 */}
      <motion.article
        className="max-w-4xl mx-auto px-8 py-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <div className="prose prose-invert prose-lg max-w-none">
          {renderContent(article.content)}
        </div>
      </motion.article>

      {/* 하단 네비게이션 */}
      <footer className="max-w-4xl mx-auto px-8 pb-16">
        <div className="border-t border-neutral-800 pt-8 flex justify-between items-center">
          <Link
            href={`/${year}`}
            className="text-neutral-400 hover:text-white transition-colors"
          >
            &larr; 목록으로
          </Link>
          <Link
            href="/"
            className="text-neutral-400 hover:text-white transition-colors"
          >
            홈으로
          </Link>
        </div>
      </footer>
    </motion.main>
  );
}
