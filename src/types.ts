export interface Project {
  id: string;
  title: string;
  series: string; // e.g. 《忆梦春秋》
  category: 'heritage' | 'modern' | 'trendy' | 'bullion'; // 古法/国风, 5D硬金/现代, 潮流/可爱, 投资金条
  tags: string[]; // e.g. ['5D硬金', '錾刻', '低温珐琅']
  salesInfo?: {
    days?: number;
    amount?: string; // e.g. "超百万"
    volume?: string; // e.g. "1700+件"
    totalSales?: string; // e.g. "总销售额超千万"
  };
  description: string;
  details: string; // Paragraphs
  material: string; // e.g. "足金 / 珐琅 / 檀木"
  craft: string; // e.g. "古法錾刻 / 5D无氰拉丝"
  client: string; // e.g. "航民首饰"
  launchTime: string; // e.g. "2024.08"
  images: string[]; // Mock or high-fidelity SVGs / generated image names
  sketches?: string[]; // Sketch placeholder SVGs or descriptions
}

export interface Concept {
  id: string;
  title: string;
  award: string; // e.g. "2022 国际钻石首饰设计大赛 亚军"
  awardLevel: string; // "Gold", "Silver", "Bronze", "Honor"
  灵感来源: string;
  designDesc: string;
  image: string;
}

export interface Education {
  school: string;
  period: string;
  degree: string;
  rank: string;
  honors: string[];
}

export interface WorkExperience {
  company: string;
  period: string;
  role: string;
  highlights: string[];
}

export interface Award {
  title: string;
  award: string;
  year: string;
}
