import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Award, ArrowUpRight } from 'lucide-react';
import { JewelryIllustration } from './JewelryIllustration';

interface HeroProps {
  onNavigate: (view: string, queryParams?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: '忆梦春秋 系列',
      subtitle: '古法錾刻 • 国风素金',
      desc: '提炼战国时期古朴礼器纹饰，以传统哑光錾刻拉砂技法，重塑东方极简黄金之美。上新15天销售额突破千万。',
      category: 'heritage',
      illustrationId: 'yimy_huang',
      tag: 'Heritage & Chinese',
    },
    {
      title: '丝绒系列 • 金穗',
      subtitle: '5D硬金 • 现代几何',
      desc: '饱满金穗抽象解构，搭载5D无氰微米拉丝质感，爪镶马眼切割锆石。演绎都市高智感轻奢配饰。',
      category: 'modern',
      illustrationId: '穗_ring',
      tag: 'Modern & 5D Gold',
    },
    {
      title: '扎基拉姆 & 绿度母',
      subtitle: '潮流配饰 • 多巴胺穿搭',
      desc: '将传统佛家微雕塑融入多功能文玩桶珠、路路通制式。南红绿松撞色编绳，点燃新世代国潮多巴胺。',
      category: 'trendy',
      illustrationId: 'beads_zjl',
      tag: 'Trendy & Pop',
    },
    {
      title: '《飞鸟与果实》',
      subtitle: 'HRD国际大奖 • 艺术高定',
      desc: '以泰戈尔《飞鸟集》爱与生机为灵感。猛犸象牙雕羽搭配18K金枕形坦桑石与璀璨钻石，荣获全球设计总亚军。',
      category: 'concepts',
      illustrationId: 'concept_bird_pin',
      tag: 'HRD Award & Haute',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative w-full min-h-screen bg-stone-50 overflow-hidden flex flex-col justify-center pt-24 pb-16">
      {/* Cinematic Ambient Shimmer Canvas in Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-50/40 via-stone-50 to-white pointer-events-none" />
      
      {/* Fine high-resolution micro-grain noise overlay */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none" 
        style={{ 
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' 
        }} 
      />

      {/* Elegant overhead gallery lighting spotlight effect */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[700px] pointer-events-none blur-3xl opacity-80" 
        style={{ 
          background: 'radial-gradient(circle, rgba(251,243,219,0.4) 0%, rgba(255,255,255,0) 70%)' 
        }} 
      />

      {/* Decorative Thin Minimal Grid Lines */}
      <div className="absolute inset-y-0 left-1/4 w-[1px] bg-stone-200/40 hidden lg:block" />
      <div className="absolute inset-y-0 right-1/4 w-[1px] bg-stone-200/40 hidden lg:block" />
      <div className="absolute bottom-24 left-12 right-12 h-[1px] bg-stone-200/30 hidden lg:block" />

      {/* Floating Sparkles animation in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-amber-200 rounded-full animate-ping duration-1000" />
        <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-amber-100 rounded-full animate-pulse" />
        <div className="absolute bottom-1/3 left-1/10 w-2.5 h-2.5 bg-amber-200 rounded-full animate-ping" />
      </div>

      <div className="max-w-[1700px] mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10 my-auto">
        
        {/* Left Column: Text Content with Slide transitions */}
        <div className="lg:col-span-5 flex flex-col items-start justify-center">
          
          {/* Tagline */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-200/60 rounded-full text-[11px] text-amber-800 font-mono tracking-widest uppercase mb-6 animate-fadeIn">
            <Sparkles className="w-3.5 h-3.5" />
            <span>JUNYUYING ZHANG • JEWELRY PORTFOLIO</span>
          </div>

          {/* Dynamic Editorial Header */}
          <div className="relative w-full h-[140px] md:h-[180px] overflow-hidden mb-4">
            {slides.map((slide, index) => (
              <div
                key={slide.title}
                className={`absolute inset-0 flex flex-col justify-end transition-all duration-1000 transform ${
                  index === currentSlide 
                    ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' 
                    : 'opacity-0 translate-y-6 scale-95 pointer-events-none'
                }`}
              >
                <p className="text-[13px] tracking-[0.5em] text-amber-700/80 uppercase font-semibold mb-2">
                  {slide.subtitle}
                </p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-sans text-stone-900 tracking-tight font-semibold leading-tight">
                  {slide.title}
                </h1>
              </div>
            ))}
          </div>

          {/* Dynamic Description Paragraph */}
          <div className="relative w-full h-[90px] md:h-[70px] overflow-hidden mb-12">
            {slides.map((slide, index) => (
              <p
                key={slide.title + '_desc'}
                className={`absolute inset-0 text-[14px] md:text-[15px] leading-relaxed text-stone-500 font-sans tracking-wide transition-all duration-1000 ${
                  index === currentSlide 
                    ? 'opacity-100 pointer-events-auto' 
                    : 'opacity-0 pointer-events-none'
                }`}
              >
                {slide.desc}
              </p>
            ))}
          </div>

          {/* Call-to-action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button
              onClick={() => {
                const s = slides[currentSlide];
                if (s.category === 'concepts') {
                  onNavigate('concepts');
                } else {
                  onNavigate('portfolio', `tag=${s.category}`);
                }
              }}
              className="group px-8 py-4 bg-stone-900 hover:bg-amber-800 text-white text-[13px] tracking-widest uppercase font-semibold rounded-full flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer shadow-md shadow-stone-900/10 hover:shadow-lg"
            >
              浏览该系列作品
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="px-8 py-4 bg-white border border-stone-200 hover:border-stone-400 text-stone-800 hover:text-stone-950 text-[13px] tracking-widest uppercase font-semibold rounded-full flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer"
            >
              查看完整经历
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Slide Indicator Dots */}
          <div className="flex items-center space-x-3.5 mt-16">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1.5 transition-all duration-500 cursor-pointer rounded-full ${
                  index === currentSlide ? 'w-10 bg-amber-700' : 'w-2 bg-stone-300 hover:bg-stone-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Right Column: Giant High-fidelity Illustration Showcase (Cinematic Wide Poster) */}
        <div className="lg:col-span-7 relative flex items-center justify-center">
          
          {/* Ambient capsule-shaped rings mimicking the widescreen shape behind the poster */}
          <div className="absolute inset-0 -m-8 border border-dashed border-amber-200/30 rounded-3xl animate-spin duration-[40s] pointer-events-none" />
          <div className="absolute inset-0 -m-4 border border-stone-200/25 rounded-2xl pointer-events-none" />
          
          <div className="w-full max-w-[850px] aspect-[16/10] relative rounded-2xl overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.12)] border border-stone-200/60 bg-stone-50/20 backdrop-blur-xs flex items-center justify-center group/wideframe">
            
            {/* Gallery style spotlight subtle overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-white/10 pointer-events-none z-10" />

            {/* Floating micro indicators (Exhibition Badge) */}
            <div className="absolute top-4 left-6 bg-white/90 backdrop-blur border border-stone-150/80 rounded-full px-3.5 py-1.5 shadow-md text-[10px] font-mono tracking-widest text-stone-400 flex items-center gap-1.5 z-20">
              <Award className="w-3.5 h-3.5 text-amber-600" />
              <span>GIC CERTIFIED BRANDING</span>
            </div>

            {/* Slides artwork render */}
            <div className="w-full h-full relative">
              {slides.map((slide, index) => (
                <div
                  key={slide.title + '_ill'}
                  className={`absolute inset-0 transition-all duration-1000 transform ${
                    index === currentSlide 
                      ? 'opacity-100 scale-100 translate-x-0 pointer-events-auto' 
                      : 'opacity-0 scale-95 translate-x-8 pointer-events-none'
                  }`}
                >
                  <JewelryIllustration 
                    id={slide.illustrationId} 
                    className="w-full h-full object-contain p-4" 
                    aspectClass="aspect-[16/10]"
                  />
                  
                  {/* Floating Sales/Exhibition Badge */}
                  <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-md border border-stone-200/50 px-5 py-3 shadow-xl rounded-xl flex flex-col z-20 transition-all duration-300">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-stone-400">
                      {slide.category === 'concepts' ? 'AWARD WINNER' : 'MARKET LAUNCH'}
                    </span>
                    <span className="text-sm font-semibold text-stone-900 mt-0.5">
                      {slide.category === 'heritage' ? '上新15天破千万' : slide.category === 'modern' ? '5D拉丝工艺款' : slide.category === 'trendy' ? '文玩手串新爆款' : 'HRD 全球亚军'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
