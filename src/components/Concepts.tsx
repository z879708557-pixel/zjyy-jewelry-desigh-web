import React, { useState } from 'react';
import { Award, Compass, Heart, BookOpen, ZoomIn, X, ChevronRight, Minimize2 } from 'lucide-react';
import { CONCEPTS } from '../data';
import { Concept } from '../types';
import { JewelryIllustration } from './JewelryIllustration';

export const Concepts: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="relative w-full py-24 bg-stone-50/50">
      <div className="max-w-[1700px] mx-auto px-6 md:px-12">
        
        {/* Curatorial Header */}
        <div className="max-w-3xl border-b border-stone-200 pb-10 mb-20">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-[1px] w-8 bg-amber-700" />
            <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-amber-800">
              Artistic Ceiling & Exhibition
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-sans text-stone-900 font-semibold tracking-tight">
            竞赛概念与高定艺术
          </h1>
          <p className="text-stone-400 text-sm mt-3 font-sans tracking-wide leading-relaxed">
            突破商业克制与金属成色束缚，将高级定制珠宝视为雕塑与叙事媒介。
            收录斩获世界顶级珠宝大奖 <strong>HRD Design Awards 亚军</strong>、TTF生肖赛、培育钻石赛等多项标志性先锋之作。
          </p>
        </div>

        {/* Vertical Editorial Sections Block */}
        <div className="space-y-32">
          {CONCEPTS.map((concept: Concept, index: number) => {
            const isEven = index % 2 === 0;

            return (
              <article 
                key={concept.id} 
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20 items-center pb-24 border-b border-stone-200/50 last:border-0"
              >
                
                {/* 1. Illustration Block (Split layout depending on index parity for reading rhythm) */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'} relative group`}>
                  
                  {/* Backdrop glowing art aura */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-stone-200/20 via-transparent to-amber-100/10 rounded-2xl" />
                  
                  {/* Main Art Card */}
                  <div className="relative aspect-square bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden p-8 flex items-center justify-center">
                    <JewelryIllustration id={concept.image} className="w-full h-full object-contain" />
                    
                    {/* Hover Magnifying glass indicator */}
                    <button 
                      onClick={() => setSelectedImage(concept.image)}
                      className="absolute bottom-6 right-6 p-3 bg-stone-900/90 hover:bg-stone-950 backdrop-blur text-white rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg cursor-pointer flex items-center gap-1 text-[11px] tracking-wider uppercase font-semibold"
                    >
                      <ZoomIn className="w-4 h-4" />
                      <span>查看大图</span>
                    </button>
                  </div>

                  {/* Tiny Technical Annotation Badge */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md border border-stone-100 px-3.5 py-1.5 rounded-md shadow-sm text-[10px] font-mono tracking-widest text-stone-400">
                    EXHIBIT_SLIDE_{index + 1}
                  </div>
                </div>

                {/* 2. Text Editorial Column */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'} flex flex-col`}>
                  
                  {/* Accolade Banner (Very prominent) */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200/50 rounded-lg text-amber-900 font-sans font-semibold text-[13px] md:text-[14px] leading-relaxed tracking-wide mb-6 shadow-sm self-start">
                    <Award className="w-5 h-5 text-amber-700 flex-shrink-0" />
                    <span>{concept.award}</span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-sans font-semibold text-stone-900 tracking-tight mb-6">
                    {concept.title}
                  </h2>

                  {/* Moodboard & Inspiration */}
                  <div className="mb-6 bg-white border border-stone-200/50 p-6 rounded-xl shadow-sm">
                    <h4 className="text-xs uppercase font-mono tracking-widest text-stone-400 mb-2 flex items-center gap-2">
                      <Compass className="w-4 h-4 text-amber-700" />
                      灵感叙事
                    </h4>
                    <p className="text-stone-600 text-xs md:text-sm leading-relaxed font-sans italic">
                      {concept.灵感来源}
                    </p>
                  </div>

                  {/* Art Direction Detail Description */}
                  <div className="space-y-4">
                    <h4 className="text-xs uppercase font-mono tracking-widest text-stone-400 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-amber-700" />
                      设计阐述与材质推演
                    </h4>
                    <p className="text-stone-600 text-sm md:text-[14px] leading-relaxed font-sans tracking-wide">
                      {concept.designDesc}
                    </p>
                  </div>

                  {/* Process highlight footer */}
                  <div className="flex items-center gap-6 mt-8 pt-6 border-t border-stone-200/40 text-stone-400 font-mono text-[10px] tracking-widest uppercase">
                    <span>Category: Couture Art</span>
                    <span>•</span>
                    <span>Resolution: 3D High Render</span>
                  </div>

                </div>

              </article>
            );
          })}
        </div>

        {/* Full-Screen Gallery Image Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 bg-stone-950/95 backdrop-blur-md z-50 flex flex-col justify-center items-center p-6 animate-fadeIn">
            {/* Close trigger */}
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/25 rounded-full text-white transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Curatorial Caption */}
            <div className="absolute top-6 left-6 text-white max-w-md hidden md:block">
              <span className="text-[10px] font-mono tracking-[0.3em] text-amber-500 uppercase">Interactive Drawing Focus</span>
              <h3 className="text-lg font-sans font-medium mt-1">
                {CONCEPTS.find(c => c.image === selectedImage)?.title || '高定首饰设计大图'}
              </h3>
            </div>

            {/* Giant Centered Canvas Drawing */}
            <div className="w-full max-w-[650px] aspect-square rounded-2xl bg-white/5 border border-white/10 p-12 flex items-center justify-center relative">
              <JewelryIllustration id={selectedImage} className="w-full h-full object-contain" />
            </div>

            {/* Guide footer */}
            <div className="mt-8 text-stone-500 text-xs font-mono tracking-widest uppercase flex items-center gap-1.5">
              <Minimize2 className="w-4 h-4" />
              <span>点击任意处或按右上角 [X] 返回展厅</span>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
