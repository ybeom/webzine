export interface ArticlePosition {
  x: number; // 퍼센트 (0-100)
  y: number; // 퍼센트 (0-100)
  rotation: number; // 각도 (-30 ~ 30)
  scale: number; // 크기 (0.8 ~ 1.2)
  width: number; // 너비 (픽셀)
}

export interface Article {
  slug: string;
  year: string;
  title: string;
  subtitle: string;
  thumbnail: string;
  content: string;
  date: string;
  // Knolling 레이아웃용 위치 정보
  position: ArticlePosition;
  // 물건 형태 (아이콘/이모지로 표현)
  itemType: string;
}

// 샘플 데이터
export const articles: Article[] = [
  {
    slug: "first-article",
    year: "2024",
    title: "첫 번째 아티클",
    subtitle: "웹진의 시작을 알리는 글",
    thumbnail: "/images/sample1.jpg",
    position: { x: 8, y: 5, rotation: -3, scale: 1, width: 160 },
    itemType: "book",
    content: `
## 서론

이것은 첫 번째 아티클입니다. 웹진의 시작을 알리는 의미 있는 글이 될 것입니다.

## 본론

웹진은 웹과 매거진의 합성어로, 인터넷을 통해 발행되는 전자 잡지를 의미합니다. 전통적인 인쇄 매체와 달리, 웹진은 멀티미디어 콘텐츠를 자유롭게 활용할 수 있다는 장점이 있습니다.

### 웹진의 장점

- 실시간 업데이트 가능
- 멀티미디어 콘텐츠 활용
- 독자와의 상호작용
- 환경 친화적

## 결론

앞으로 다양한 주제의 아티클을 통해 독자 여러분과 소통하겠습니다.
    `,
    date: "2024-03-15",
  },
  {
    slug: "second-article",
    year: "2024",
    title: "두 번째 아티클",
    subtitle: "봄의 시작과 함께",
    thumbnail: "/images/sample2.jpg",
    position: { x: 55, y: 8, rotation: 5, scale: 0.9, width: 140 },
    itemType: "flower",
    content: `
## 봄이 왔습니다

따스한 햇살이 비추는 계절, 봄이 찾아왔습니다.

## 새로운 시작

봄은 언제나 새로운 시작을 의미합니다. 자연이 깨어나듯, 우리도 새로운 도전을 시작해볼까요?

### 봄에 하고 싶은 것들

1. 벚꽃 구경하기
2. 새로운 취미 시작하기
3. 봄맞이 대청소
4. 가벼운 산책

## 마무리

이번 봄, 여러분은 어떤 새로운 시작을 계획하고 계신가요?
    `,
    date: "2024-04-01",
  },
  {
    slug: "third-article",
    year: "2024",
    title: "세 번째 아티클",
    subtitle: "디자인 트렌드 2024",
    thumbnail: "/images/sample3.jpg",
    position: { x: 30, y: 45, rotation: -8, scale: 1.1, width: 180 },
    itemType: "palette",
    content: `
## 2024 디자인 트렌드

올해 주목해야 할 디자인 트렌드를 살펴봅니다.

## 주요 트렌드

### 1. 미니멀리즘의 진화

단순함을 넘어 의미 있는 미니멀리즘이 부상하고 있습니다.

### 2. 다크 모드 최적화

다크 모드가 기본이 되면서, 이에 최적화된 디자인이 중요해졌습니다.

### 3. 마이크로 인터랙션

작은 애니메이션과 피드백이 사용자 경험을 풍부하게 만듭니다.

## 결론

트렌드를 따르되, 본질을 잃지 않는 디자인을 추구해야 합니다.
    `,
    date: "2024-05-20",
  },
  {
    slug: "welcome-2025",
    year: "2025",
    title: "2025년을 맞이하며",
    subtitle: "새해 첫 아티클",
    thumbnail: "/images/sample4.jpg",
    position: { x: 15, y: 20, rotation: 12, scale: 1, width: 150 },
    itemType: "calendar",
    content: `
## 새해 인사

2025년 새해가 밝았습니다. 독자 여러분, 새해 복 많이 받으세요!

## 2025년 계획

올해는 더욱 다양하고 깊이 있는 콘텐츠로 찾아뵙겠습니다.

### 새로운 시도

- 인터뷰 시리즈 연재
- 독자 참여 코너 신설
- 월간 테마 특집

## 함께 만들어가요

웹진은 독자 여러분과 함께 만들어갑니다. 많은 관심 부탁드립니다.
    `,
    date: "2025-01-01",
  },
  {
    slug: "tech-trends",
    year: "2025",
    title: "2025 기술 전망",
    subtitle: "올해 주목할 기술들",
    thumbnail: "/images/sample5.jpg",
    position: { x: 60, y: 50, rotation: -5, scale: 1.05, width: 170 },
    itemType: "chip",
    content: `
## 2025년 기술 트렌드

올해 주목해야 할 기술 트렌드를 정리했습니다.

## AI의 일상화

인공지능이 더욱 일상에 스며들고 있습니다.

### 생성형 AI

- 텍스트 생성
- 이미지 생성
- 코드 작성 보조

### 개인화 AI 비서

개인 맞춤형 AI 비서가 보편화되고 있습니다.

## 지속가능한 기술

환경을 고려한 기술 발전이 중요해지고 있습니다.

## 마무리

기술은 도구입니다. 어떻게 활용하느냐가 중요합니다.
    `,
    date: "2025-02-15",
  },
];

// 물건 타입별 스타일 정보
export const itemStyles: Record<string, { bg: string; icon: string; shape: string }> = {
  book: { bg: "from-amber-800 to-amber-950", icon: "📚", shape: "rounded-sm" },
  flower: { bg: "from-pink-400 to-rose-600", icon: "🌸", shape: "rounded-full" },
  palette: { bg: "from-violet-500 to-purple-700", icon: "🎨", shape: "rounded-xl" },
  calendar: { bg: "from-red-500 to-red-700", icon: "📅", shape: "rounded-md" },
  chip: { bg: "from-emerald-400 to-teal-600", icon: "💻", shape: "rounded-lg" },
  camera: { bg: "from-gray-700 to-gray-900", icon: "📷", shape: "rounded-md" },
  music: { bg: "from-orange-400 to-amber-600", icon: "🎵", shape: "rounded-full" },
  pen: { bg: "from-blue-500 to-indigo-700", icon: "✏️", shape: "rounded-sm" },
};

// 연도 목록 가져오기
export function getYears(): string[] {
  const years = [...new Set(articles.map((a) => a.year))];
  return years.sort((a, b) => b.localeCompare(a)); // 최신순
}

// 특정 연도의 아티클 가져오기
export function getArticlesByYear(year: string): Article[] {
  return articles.filter((a) => a.year === year);
}

// 특정 아티클 가져오기
export function getArticle(year: string, slug: string): Article | undefined {
  return articles.find((a) => a.year === year && a.slug === slug);
}

// 모든 아티클의 [year, slug] 조합 가져오기 (정적 생성용)
export function getAllArticlePaths(): { year: string; slug: string }[] {
  return articles.map((a) => ({ year: a.year, slug: a.slug }));
}
