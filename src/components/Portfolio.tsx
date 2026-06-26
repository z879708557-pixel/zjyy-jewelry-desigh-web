import React, { useState, useEffect } from 'react';
import { Tag, Sparkles, ShoppingBag, Layers, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { JewelryIllustration } from './JewelryIllustration';

interface PortfolioProps {
  initialTag?: string;
  onSelectProject: (id: string) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ initialTag = 'all', onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState(initialTag);

  // Sync activeFilter with prop changes (e.g. from hero click)
  useEffect(() => {
    setActiveFilter(initialTag);
  }, [initialTag]);

  const filterCategories = [
    { id: 'all', label: '全部作品' },
    { id: 'heritage', label: '古韵金' },
    { id: 'modern', label: '时尚金' },
    { id: 'bullion', label: '投资金' },
    { id: 'trendy', label: '潮流配饰' },
  ];

  const filteredProjects = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  return (
    <section className="relative w-full py-24 bg-white">
      <div className="max-w-[1700px] mx-auto px-6 md:px-12">
        
        {/* Editorial Title Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-stone-200/60 pb-8 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-8 bg-amber-700" />
              <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-amber-800">
                Commercial Collections
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-sans text-stone-900 font-semibold tracking-tight">
              商业设计作品集
            </h2>
            <p className="text-stone-400 text-sm mt-3 font-sans tracking-wide leading-relaxed">
              立足商业落地，连接中国优秀传统技艺与现代消费美学。主笔爆款上新15天销售额突破千万，用数据和工艺验证设计实力。
            </p>
          </div>
          
          <div className="text-right mt-6 md:mt-0 font-mono text-xs text-stone-400 tracking-widest uppercase">
            Showing {filteredProjects.length} of {PROJECTS.length} products
          </div>
        </div>

        {/* Filter Tags Bar */}
        <div className="flex flex-wrap items-center gap-3.5 mb-12 border-b border-stone-100 pb-6">
          {filterCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveFilter(cat.id);
                // Also update query parameters manually to reflect in location
                const url = new URL(window.location.href);
                if (cat.id === 'all') {
                  url.searchParams.delete('tag');
                } else {
                  url.searchParams.set('tag', cat.id);
                }
                window.history.pushState({}, '', url.toString());
              }}
              className={`px-6 py-2.5 text-[12px] tracking-widest uppercase font-semibold transition-all duration-300 rounded-full cursor-pointer border ${
                activeFilter === cat.id
                  ? 'bg-stone-950 text-white border-stone-950 shadow-sm'
                  : 'bg-stone-50 text-stone-600 border-stone-200/50 hover:bg-stone-100/80 hover:text-stone-950 hover:border-stone-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Adaptive Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12 animate-fadeIn">
          {filteredProjects.map((project: Project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project.id)}
              className="group cursor-pointer flex flex-col bg-stone-50/20 border border-stone-100 rounded-xl overflow-hidden transition-all duration-500 hover:border-stone-200/80 hover:shadow-lg hover:shadow-stone-200/20 p-4"
            >
              {/* Product Visual */}
              <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-stone-50 flex items-center justify-center mb-6">
                <JewelryIllustration id={project.images[0]} className="w-full h-full object-contain transform transition-transform duration-700 group-hover:scale-105" />
                
                {/* Image Overlay on Hover */}
                <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                  <div className="px-5 py-3 bg-white/95 backdrop-blur shadow-md rounded-full flex items-center gap-1.5 text-xs text-stone-900 font-bold tracking-widest uppercase transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    查看设计详情
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Hot Sale Badge */}
                {project.salesInfo?.volume && (
                  <div className="absolute top-4 left-4 bg-amber-50/95 backdrop-blur border border-amber-200 px-3 py-1 text-[10px] text-amber-900 font-mono font-semibold tracking-wider rounded">
                    HOT: {project.salesInfo.volume}
                  </div>
                )}
              </div>

              {/* Product Metadata */}
              <div className="flex flex-col flex-grow px-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono tracking-widest text-stone-400 uppercase">
                    {project.series}系列 • {project.launchTime}
                  </span>
                  
                  {project.salesInfo?.amount && (
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      {project.salesInfo.amount}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-sans text-stone-900 font-medium group-hover:text-amber-800 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-stone-500 text-xs mt-3 leading-relaxed font-sans line-clamp-2">
                  {project.description}
                </p>

                {/* Craftsmanship Tags */}
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-50 border border-stone-200/50 rounded text-[10px] text-stone-500 font-medium tracking-wide"
                    >
                      {idx === 0 && <Layers className="w-2.5 h-2.5 text-amber-700" />}
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Zero state feedback */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-stone-50 rounded-xl border border-dashed border-stone-200">
            <p className="text-stone-400 text-sm tracking-wide">该类作品正在整理设计稿，敬请期待。</p>
          </div>
        )}

      </div>
    </section>
  );
};
