import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, Award, Compass, Heart, Layers, ArrowUpRight, ShieldCheck, Mail, Phone, Upload, Trash2, Image } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { ProjectDetail } from './components/ProjectDetail';
import { Concepts } from './components/Concepts';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { PERSONAL_INFO } from './data';
import { JewelryIllustration } from './components/JewelryIllustration';

// Helper to compress image and avoid LocalStorage quota limit
const compressImage = (file: File, callback: (base64: string) => void) => {
  if (!file.type.startsWith('image/')) {
    alert('请选择有效的图片文件！');
    return;
  }
  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;
      
      const maxDim = 1024;
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.75);
        callback(compressedBase64);
      } else {
        callback(event.target?.result as string);
      }
    };
    img.src = event.target?.result as string;
  };
  reader.readAsDataURL(file);
};

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [portfolioTag, setPortfolioTag] = useState<string>('all');

  const [bentoImage1, setBentoImage1] = useState<string | null>(() => {
    try {
      return localStorage.getItem('bento-image-heritage');
    } catch (e) {
      return null;
    }
  });
  const [bentoImage2, setBentoImage2] = useState<string | null>(() => {
    try {
      return localStorage.getItem('bento-image-modern');
    } catch (e) {
      return null;
    }
  });
  const [bentoImage3, setBentoImage3] = useState<string | null>(() => {
    try {
      return localStorage.getItem('bento-image-exhibition');
    } catch (e) {
      return null;
    }
  });

  const [isDraggingBento1, setIsDraggingBento1] = useState(false);
  const [isDraggingBento2, setIsDraggingBento2] = useState(false);
  const [isDraggingBento3, setIsDraggingBento3] = useState(false);

  const [uploadedPortrait, setUploadedPortrait] = useState<string | null>(() => {
    try {
      return localStorage.getItem('uploaded-designer-portrait');
    } catch (e) {
      return null;
    }
  });
  const [isDraggingMiniPortrait, setIsDraggingMiniPortrait] = useState(false);
  const miniPortraitInputRef = useRef<HTMLInputElement>(null);

  const handleMiniPortraitUpload = (file: File) => {
    compressImage(file, (compressedBase64) => {
      setUploadedPortrait(compressedBase64);
      try { 
        localStorage.setItem('uploaded-designer-portrait', compressedBase64); 
      } catch (err) {
        console.warn('LocalStorage quota exceeded:', err);
      }
    });
  };

  const fileInputRef1 = useRef<HTMLInputElement>(null);
  const fileInputRef2 = useRef<HTMLInputElement>(null);
  const fileInputRef3 = useRef<HTMLInputElement>(null);

  const handleBentoUpload = (index: number, file: File) => {
    compressImage(file, (compressedBase64) => {
      if (index === 1) {
        setBentoImage1(compressedBase64);
        try { 
          localStorage.setItem('bento-image-heritage', compressedBase64); 
        } catch (err) {
          console.warn('LocalStorage quota exceeded:', err);
        }
      } else if (index === 2) {
        setBentoImage2(compressedBase64);
        try { 
          localStorage.setItem('bento-image-modern', compressedBase64); 
        } catch (err) {
          console.warn('LocalStorage quota exceeded:', err);
        }
      } else if (index === 3) {
        setBentoImage3(compressedBase64);
        try { 
          localStorage.setItem('bento-image-exhibition', compressedBase64); 
        } catch (err) {
          console.warn('LocalStorage quota exceeded:', err);
        }
      }
    });
  };

  // Parse location hash and search parameters for seamless routing
  useEffect(() => {
    const handleUrlSync = () => {
      const hash = window.location.hash || '';
      const searchParams = new URLSearchParams(window.location.search);
      const tagParam = searchParams.get('tag') || 'all';
      setPortfolioTag(tagParam);

      if (hash.startsWith('#portfolio/')) {
        const projId = hash.replace('#portfolio/', '');
        setSelectedProjectId(projId);
        setCurrentView('portfolio');
      } else if (hash === '#portfolio') {
        setSelectedProjectId(null);
        setCurrentView('portfolio');
      } else if (hash === '#concepts') {
        setSelectedProjectId(null);
        setCurrentView('concepts');
      } else if (hash === '#about') {
        setSelectedProjectId(null);
        setCurrentView('about');
      } else if (hash === '#contact') {
        setSelectedProjectId(null);
        setCurrentView('contact');
      } else {
        setSelectedProjectId(null);
        setCurrentView('home');
      }
    };

    // Execute on mount
    handleUrlSync();

    // Listen to changes
    window.addEventListener('hashchange', handleUrlSync);
    window.addEventListener('popstate', handleUrlSync);
    return () => {
      window.removeEventListener('hashchange', handleUrlSync);
      window.removeEventListener('popstate', handleUrlSync);
    };
  }, []);

  // Safe navigation helper that updates window state
  const handleNavigate = (view: string, queryParams?: string) => {
    if (view === 'home') {
      window.history.pushState({}, '', '/');
    } else {
      let url = `/#${view}`;
      if (queryParams) {
        url = `/?${queryParams}#${view}`;
      } else {
        // preserve current search if navigating within portfolio or home
        if (view === 'portfolio') {
          const currentSearch = window.location.search;
          url = `/${currentSearch}#portfolio`;
        } else {
          url = `/#${view}`;
        }
      }
      window.history.pushState({}, '', url);
    }
    // Trigger update for all navigation changes
    window.dispatchEvent(new Event('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (id: string) => {
    window.location.hash = `portfolio/${id}`;
  };

  const handleBackToPortfolio = () => {
    window.location.hash = `portfolio`;
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 font-sans flex flex-col justify-between selection:bg-amber-100 selection:text-amber-900 antialiased">
      
      {/* Premium Navigation Header */}
      <Header currentView={currentView} onNavigate={handleNavigate} />

      {/* Main Dynamic Viewport */}
      <main className="flex-grow">
        
        {currentView === 'home' && (
          <div className="animate-fadeIn">
            {/* 1. Fullscreen slideshow Hero Section */}
            <Hero onNavigate={handleNavigate} />

            {/* 2. Featured Collections Bento Grid (精选系列卡片) */}
            <section className="py-24 bg-white border-t border-stone-100">
              <div className="max-w-[1700px] mx-auto px-6 md:px-12">
                
                {/* Section title */}
                <div className="max-w-2xl mb-16">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="h-[1px] w-8 bg-amber-700" />
                    <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-amber-800">
                      Curated Categories
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-sans font-semibold text-stone-900 tracking-tight">
                    精选系列门类
                  </h2>
                  <p className="text-stone-400 text-sm mt-3 font-sans">
                    涵盖商业黄金制品、轻奢时尚配饰及高定展览艺术，打通传统工艺与新世代多巴胺穿搭美学。
                  </p>
                </div>

                {/* 3 cards bento grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Hidden inputs moved outside individual cards with click propagation stopped to prevent card navigations */}
                  <input 
                    type="file" 
                    ref={fileInputRef1} 
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleBentoUpload(1, file);
                    }} 
                    onClick={(e) => e.stopPropagation()}
                    accept="image/*" 
                    className="hidden" 
                  />
                  <input 
                    type="file" 
                    ref={fileInputRef2} 
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleBentoUpload(2, file);
                    }} 
                    onClick={(e) => e.stopPropagation()}
                    accept="image/*" 
                    className="hidden" 
                  />
                  <input 
                    type="file" 
                    ref={fileInputRef3} 
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleBentoUpload(3, file);
                    }} 
                    onClick={(e) => e.stopPropagation()}
                    accept="image/*" 
                    className="hidden" 
                  />
                  
                  {/* Card 1: Heritage Gold (古韵金) */}
                  <div 
                    onClick={() => handleNavigate('portfolio', 'tag=heritage')}
                    onDragOver={(e) => { e.preventDefault(); setIsDraggingBento1(true); }}
                    onDragLeave={() => setIsDraggingBento1(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDraggingBento1(false);
                      const file = e.dataTransfer.files?.[0];
                      if (file) handleBentoUpload(1, file);
                    }}
                    style={bentoImage1 ? { backgroundImage: `url(${bentoImage1})` } : undefined}
                    className={`group relative cursor-pointer p-8 rounded-2xl flex flex-col justify-between aspect-[4/5] transition-all duration-500 overflow-hidden ${
                      bentoImage1 
                        ? 'bg-cover bg-center border-none' 
                        : `bg-stone-50 border border-stone-200/40 hover:border-stone-300 hover:shadow-lg hover:shadow-stone-200/30 ${
                            isDraggingBento1 ? 'border-amber-500 bg-amber-50/20' : ''
                          }`
                    }`}
                  >
                    {bentoImage1 && (
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/30 via-transparent to-stone-950/15 z-0 group-hover:brightness-95 transition-all duration-300" />
                    )}

                    {/* Drag active overlay */}
                    {isDraggingBento1 && (
                      <div className="absolute inset-0 bg-amber-50/95 backdrop-blur-xs border-2 border-dashed border-amber-500 flex flex-col items-center justify-center gap-1 z-30">
                        <Upload className="w-8 h-8 text-amber-700 animate-bounce" />
                        <span className="text-[10px] font-semibold text-amber-800 tracking-wider">松开上传代表作</span>
                      </div>
                    )}

                    {/* Card Content Header */}
                    <div className="space-y-4 relative z-10">
                      <div className="flex justify-between items-center">
                        <span className={`text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded ${
                          bentoImage1 
                            ? 'text-amber-300 bg-black/40 border border-amber-500/30 backdrop-blur-xs' 
                            : 'text-amber-800 bg-amber-50 border border-amber-200/50'
                        }`}>
                          古韵足金系列
                        </span>
                        
                        {/* Hover action toolbar for image uploaded - responsive to both hover on desktop and visible on touch devices */}
                        {bentoImage1 && (
                          <div className="flex gap-1.5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 z-20">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                fileInputRef1.current?.click();
                              }}
                              className="p-1.5 bg-white hover:bg-amber-50 text-stone-800 rounded-lg shadow-md transition-colors cursor-pointer"
                              title="更换代表作"
                            >
                              <Upload className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setBentoImage1(null);
                                try { localStorage.removeItem('bento-image-heritage'); } catch (err) {}
                              }}
                              className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-md transition-colors cursor-pointer"
                              title="删除代表作"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>

                      <h3 className={`text-2xl font-sans font-semibold mt-2 ${
                        bentoImage1 ? 'text-white drop-shadow-md' : 'text-stone-900'
                      }`}>
                        古法黄金 & 国风美学
                      </h3>
                      <p className={`text-xs leading-relaxed font-sans ${
                        bentoImage1 ? 'text-stone-200/90 drop-shadow-xs' : 'text-stone-500'
                      }`}>
                        探索传统古法錾砂、花丝拉线、低温珐琅等多色叠烧的匠心工艺。重塑东方古典器型，完美融入当代生活方式。
                      </p>
                    </div>

                    {/* Card Footer */}
                    <div className="flex items-center justify-between mt-8 relative z-10">
                      <span className={`text-xs font-semibold uppercase tracking-wider transition-colors ${
                        bentoImage1 
                          ? 'text-amber-300 group-hover:text-amber-200' 
                          : 'text-stone-900 group-hover:text-amber-800'
                      }`}>
                        浏览古韵金作品 →
                      </span>
                      
                      {bentoImage1 ? (
                        <div className="h-14 w-14 bg-black/40 backdrop-blur-xs rounded-full flex items-center justify-center shadow-sm border border-white/10">
                          <Layers className="w-5 h-5 text-amber-300" />
                        </div>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            fileInputRef1.current?.click();
                          }}
                          className="h-14 w-14 bg-amber-50 hover:bg-amber-100 text-amber-700 rounded-full flex items-center justify-center shadow-sm border border-amber-200/50 transition-all duration-300 cursor-pointer group/icon z-20"
                          title="上传代表作品底图"
                        >
                          <Upload className="w-5 h-5 transition-transform duration-300 group-hover/icon:scale-110" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Card 2: Fashion Gold (时尚金) */}
                  <div 
                    onClick={() => handleNavigate('portfolio', 'tag=modern')}
                    onDragOver={(e) => { e.preventDefault(); setIsDraggingBento2(true); }}
                    onDragLeave={() => setIsDraggingBento2(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDraggingBento2(false);
                      const file = e.dataTransfer.files?.[0];
                      if (file) handleBentoUpload(2, file);
                    }}
                    style={bentoImage2 ? { backgroundImage: `url(${bentoImage2})` } : undefined}
                    className={`group relative cursor-pointer p-8 rounded-2xl flex flex-col justify-between aspect-[4/5] transition-all duration-500 overflow-hidden ${
                      bentoImage2 
                        ? 'bg-cover bg-center border-none' 
                        : `bg-stone-50 border border-stone-200/40 hover:border-stone-300 hover:shadow-lg hover:shadow-stone-200/30 ${
                            isDraggingBento2 ? 'border-amber-500 bg-amber-50/20' : ''
                          }`
                    }`}
                  >
                    {bentoImage2 && (
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/30 via-transparent to-stone-950/15 z-0 group-hover:brightness-95 transition-all duration-300" />
                    )}

                    {/* Drag active overlay */}
                    {isDraggingBento2 && (
                      <div className="absolute inset-0 bg-amber-50/95 backdrop-blur-xs border-2 border-dashed border-amber-500 flex flex-col items-center justify-center gap-1 z-30">
                        <Upload className="w-8 h-8 text-amber-700 animate-bounce" />
                        <span className="text-[10px] font-semibold text-amber-800 tracking-wider">松开上传代表作</span>
                      </div>
                    )}

                    {/* Card Content Header */}
                    <div className="space-y-4 relative z-10">
                      <div className="flex justify-between items-center">
                        <span className={`text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded ${
                          bentoImage2 
                            ? 'text-amber-300 bg-black/40 border border-amber-500/30 backdrop-blur-xs' 
                            : 'text-stone-500 bg-stone-100 border border-stone-200'
                        }`}>
                          时尚足金系列
                        </span>
                        
                        {/* Hover action toolbar for image uploaded - responsive to both hover on desktop and visible on touch devices */}
                        {bentoImage2 && (
                          <div className="flex gap-1.5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 z-20">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                fileInputRef2.current?.click();
                              }}
                              className="p-1.5 bg-white hover:bg-amber-50 text-stone-800 rounded-lg shadow-md transition-colors cursor-pointer"
                              title="更换代表作"
                            >
                              <Upload className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setBentoImage2(null);
                                try { localStorage.removeItem('bento-image-modern'); } catch (err) {}
                              }}
                              className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-md transition-colors cursor-pointer"
                              title="删除代表作"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>

                      <h3 className={`text-2xl font-sans font-semibold mt-2 ${
                        bentoImage2 ? 'text-white drop-shadow-md' : 'text-stone-900'
                      }`}>
                        时尚黄金 & 现代轻奢
                      </h3>
                      <p className={`text-xs leading-relaxed font-sans ${
                        bentoImage2 ? 'text-stone-200/90 drop-shadow-xs' : 'text-stone-500'
                      }`}>
                        探索极简 ins 风、法式浪漫、莫比乌斯环等符合当代审美的时尚金饰。结合轻克重、镜面高抛光等工艺，满足日常通勤多场景穿搭。
                      </p>
                    </div>

                    {/* Card Footer */}
                    <div className="flex items-center justify-between mt-8 relative z-10">
                      <span className={`text-xs font-semibold uppercase tracking-wider transition-colors ${
                        bentoImage2 
                          ? 'text-amber-300 group-hover:text-amber-200' 
                          : 'text-stone-900 group-hover:text-amber-800'
                      }`}>
                        浏览时尚金作品 →
                      </span>
                      
                      {bentoImage2 ? (
                        <div className="h-14 w-14 bg-black/40 backdrop-blur-xs rounded-full flex items-center justify-center shadow-sm border border-white/10">
                          <Sparkles className="w-5 h-5 text-amber-300" />
                        </div>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            fileInputRef2.current?.click();
                          }}
                          className="h-14 w-14 bg-amber-50 hover:bg-amber-100 text-amber-700 rounded-full flex items-center justify-center shadow-sm border border-amber-200/50 transition-all duration-300 cursor-pointer group/icon z-20"
                          title="上传代表作品底图"
                        >
                          <Sparkles className="w-5 h-5 transition-transform duration-300 group-hover/icon:scale-110" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Card 3: Exhibition Haute Couture */}
                  <div 
                    onClick={() => handleNavigate('concepts')}
                    onDragOver={(e) => { e.preventDefault(); setIsDraggingBento3(true); }}
                    onDragLeave={() => setIsDraggingBento3(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDraggingBento3(false);
                      const file = e.dataTransfer.files?.[0];
                      if (file) handleBentoUpload(3, file);
                    }}
                    style={bentoImage3 ? { backgroundImage: `url(${bentoImage3})` } : undefined}
                    className={`group relative cursor-pointer p-8 rounded-2xl flex flex-col justify-between aspect-[4/5] transition-all duration-500 overflow-hidden ${
                      bentoImage3 
                        ? 'bg-cover bg-center border-none' 
                        : `bg-stone-50 border border-stone-200/40 hover:border-stone-300 hover:shadow-lg hover:shadow-stone-200/30 ${
                            isDraggingBento3 ? 'border-amber-500 bg-amber-50/20' : ''
                          }`
                    }`}
                  >
                    {bentoImage3 && (
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/30 via-transparent to-stone-950/15 z-0 group-hover:brightness-95 transition-all duration-300" />
                    )}

                    {/* Drag active overlay */}
                    {isDraggingBento3 && (
                      <div className="absolute inset-0 bg-amber-50/95 backdrop-blur-xs border-2 border-dashed border-amber-500 flex flex-col items-center justify-center gap-1 z-30">
                        <Upload className="w-8 h-8 text-amber-700 animate-bounce" />
                        <span className="text-[10px] font-semibold text-amber-800 tracking-wider">松开上传代表作</span>
                      </div>
                    )}

                    {/* Card Content Header */}
                    <div className="space-y-4 relative z-10">
                      <div className="flex justify-between items-center">
                        <span className={`text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded ${
                          bentoImage3 
                            ? 'text-amber-300 bg-black/40 border border-amber-500/30 backdrop-blur-xs' 
                            : 'text-amber-700 bg-amber-50/50 border border-amber-200'
                        }`}>
                          高定竞赛殿堂
                        </span>
                        
                        {/* Hover action toolbar for image uploaded - responsive to both hover on desktop and visible on touch devices */}
                        {bentoImage3 && (
                          <div className="flex gap-1.5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 z-20">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                fileInputRef3.current?.click();
                              }}
                              className="p-1.5 bg-white hover:bg-amber-50 text-stone-800 rounded-lg shadow-md transition-colors cursor-pointer"
                              title="更换代表作"
                            >
                              <Upload className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setBentoImage3(null);
                                try { localStorage.removeItem('bento-image-exhibition'); } catch (err) {}
                              }}
                              className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-md transition-colors cursor-pointer"
                              title="删除代表作"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>

                      <h3 className={`text-2xl font-sans font-semibold mt-2 ${
                        bentoImage3 ? 'text-white drop-shadow-md' : 'text-stone-900'
                      }`}>
                        先锋概念 & 艺术展赛
                      </h3>
                      <p className={`text-xs leading-relaxed font-sans ${
                        bentoImage3 ? 'text-stone-200/90 drop-shadow-xs' : 'text-stone-500'
                      }`}>
                        荣获 HRD Design Awards 国际大奖及香港青年设计奖作品。脱离克重束缚，探索高级珠宝的叙事张力。
                      </p>
                    </div>

                    {/* Card Footer */}
                    <div className="flex items-center justify-between mt-8 relative z-10">
                      <span className={`text-xs font-semibold uppercase tracking-wider transition-colors ${
                        bentoImage3 
                          ? 'text-amber-300 group-hover:text-amber-200' 
                          : 'text-stone-900 group-hover:text-amber-800'
                      }`}>
                        进入艺术展厅 →
                      </span>
                      
                      {bentoImage3 ? (
                        <div className="h-14 w-14 bg-black/40 backdrop-blur-xs rounded-full flex items-center justify-center shadow-sm border border-white/10">
                          <Award className="w-5 h-5 text-amber-300" />
                        </div>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            fileInputRef3.current?.click();
                          }}
                          className="h-14 w-14 bg-amber-50 hover:bg-amber-100 text-amber-700 rounded-full flex items-center justify-center shadow-sm border border-amber-200/50 transition-all duration-300 cursor-pointer group/icon z-20"
                          title="上传代表作品底图"
                        >
                          <Award className="w-5 h-5 transition-transform duration-300 group-hover/icon:scale-110" />
                        </button>
                      )}
                    </div>
                  </div>

                </div>

              </div>
            </section>


            {/* 3. Mini About Block (个人经历极简预览) */}
            <section className="py-24 bg-stone-50/50 border-t border-stone-100">
              <div className="max-w-[1700px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                
                {/* Left Column: Styled Workspace Silhouette / Syncable Designer Portrait */}
                <div className="lg:col-span-5 relative">
                  <input 
                    type="file" 
                    ref={miniPortraitInputRef} 
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleMiniPortraitUpload(file);
                    }} 
                    onClick={(e) => e.stopPropagation()}
                    accept="image/*" 
                    className="hidden" 
                  />

                  <div 
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDraggingMiniPortrait(true);
                    }}
                    onDragLeave={() => setIsDraggingMiniPortrait(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDraggingMiniPortrait(false);
                      const file = e.dataTransfer.files?.[0];
                      if (file) handleMiniPortraitUpload(file);
                    }}
                    style={uploadedPortrait ? { backgroundImage: `url(${uploadedPortrait})` } : undefined}
                    className={`aspect-[4/3] rounded-2xl relative flex flex-col justify-between overflow-hidden shadow-inner transition-all duration-500 group/miniportrait ${
                      uploadedPortrait 
                        ? 'bg-cover bg-center border-none' 
                        : `bg-white border border-stone-200 p-6 ${
                            isDraggingMiniPortrait ? 'border-amber-500 bg-amber-50/20' : ''
                          }`
                    }`}
                  >
                    {/* Grid Overlay for the blueprint view */}
                    {!uploadedPortrait && (
                      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1.5px,transparent_1.5px)] [background-size:20px_20px] opacity-45 z-0" />
                    )}

                    {/* Drag active overlay */}
                    {isDraggingMiniPortrait && (
                      <div className="absolute inset-0 bg-amber-50/95 backdrop-blur-xs border-2 border-dashed border-amber-500 flex flex-col items-center justify-center gap-1.5 z-30">
                        <Upload className="w-8 h-8 text-amber-700 animate-bounce" />
                        <span className="text-[11px] font-semibold text-amber-800 tracking-wider">松开鼠标上传设计师头像</span>
                      </div>
                    )}

                    {uploadedPortrait ? (
                      /* Minimal hovering control panel on top of the bright clean portrait */
                      <div className="absolute top-4 right-4 z-20 flex gap-1.5 opacity-0 group-hover/miniportrait:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            miniPortraitInputRef.current?.click();
                          }}
                          className="p-2 bg-white/95 hover:bg-white text-stone-800 rounded-lg shadow-md transition-colors cursor-pointer border border-stone-100"
                          title="更换头像"
                        >
                          <Upload className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setUploadedPortrait(null);
                            try { localStorage.removeItem('uploaded-designer-portrait'); } catch (err) {}
                          }}
                          className="p-2 bg-red-600/90 hover:bg-red-600 text-white rounded-lg shadow-md transition-colors cursor-pointer"
                          title="删除头像并恢复原样"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      /* When no portrait uploaded, show the blueprint drafting layout */
                      <>
                        {/* Header: Displays status dynamically */}
                        <div className="relative z-10 flex justify-between items-center border-b pb-3 border-stone-100">
                          <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">STUDIO WORKSPACE DETAIL</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              miniPortraitInputRef.current?.click();
                            }}
                            className="px-2.5 py-1 bg-amber-100 hover:bg-amber-200 text-amber-900 text-[10px] font-semibold rounded-lg shadow-xs flex items-center gap-1 transition-all border border-amber-200 cursor-pointer"
                            title="上传设计师头像"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>上传头像</span>
                          </button>
                        </div>

                        {/* Body: Illustration */}
                        <div className="relative z-10 flex-grow flex items-center justify-center py-4">
                          <svg viewBox="0 0 400 200" className="w-full h-full text-stone-300">
                            {/* Ring sketch and measurements */}
                            <circle cx="200" cy="100" r="45" fill="none" stroke="currentColor" strokeWidth="1.5" />
                            <circle cx="200" cy="100" r="38" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3,3" />
                            {/* Solitaire Diamond setting */}
                            <polygon points="180,55 220,55 200,30" fill="none" stroke="url(#richGold)" strokeWidth="1.5" />
                            {/* Drafting caliper lines */}
                            <line x1="140" y1="100" x2="260" y2="100" stroke="#B38A3A" strokeWidth="0.8" strokeDasharray="5,3" />
                            <text x="200" y="118" textAnchor="middle" fill="#B38A3A" fontSize="9" fontFamily="monospace">D: 16.50 mm</text>
                          </svg>
                        </div>

                        {/* Footer */}
                        <div className="relative z-10 flex justify-between items-center text-xs font-mono pt-3 border-t border-stone-100">
                          <span className="text-stone-400">DRAFTING SCALE: 2:1</span>
                          <span className="text-stone-400">航民首饰打样台实记</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Right Column: Mini Bio (100字以内) + Navigation triggers */}
                <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                  <div className="flex items-center gap-2">
                    <span className="h-[1px] w-6 bg-amber-700" />
                    <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-amber-800">
                      Mini Profile
                    </span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-sans font-semibold text-stone-900 tracking-tight">
                    地大设计学硕士 • GIC珠宝鉴定师
                  </h2>
                  
                  {/* Strict 100 character bio constraint */}
                  <p className="text-stone-600 text-sm md:text-base leading-relaxed font-sans max-w-xl">
                    专注古法錾錾、5D硬金等传统工艺的年轻化首饰重塑。曾主笔航民首饰线上王牌《忆梦春秋》等爆款系列，创造销售额破千万、累计销量超五千件实绩。兼备精准打样把关、GIC资质宝石风控与三维建模技能。
                  </p>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <button
                      onClick={() => handleNavigate('about')}
                      className="px-6 py-3 bg-stone-900 hover:bg-amber-800 text-white text-xs font-semibold uppercase tracking-widest rounded-full transition-all duration-300 cursor-pointer shadow-sm"
                    >
                      查看完整简历
                    </button>
                    <button
                      onClick={() => handleNavigate('contact')}
                      className="px-6 py-3 bg-white border border-stone-200 hover:border-stone-400 text-stone-800 text-xs font-semibold uppercase tracking-widest rounded-full transition-all duration-300 cursor-pointer"
                    >
                      与我取得联系
                    </button>
                  </div>
                </div>

              </div>
            </section>
          </div>
        )}

        {/* 3. Commercial portfolio view */}
        {currentView === 'portfolio' && (
          <div className="animate-fadeIn">
            {selectedProjectId ? (
              <ProjectDetail 
                projectId={selectedProjectId} 
                onBack={handleBackToPortfolio} 
                onNavigateToProject={handleSelectProject} 
              />
            ) : (
              <Portfolio 
                initialTag={portfolioTag} 
                onSelectProject={handleSelectProject} 
              />
            )}
          </div>
        )}

        {/* 4. Concepts gallery view */}
        {currentView === 'concepts' && (
          <div className="animate-fadeIn">
            <Concepts />
          </div>
        )}

        {/* 5. About & Biography view */}
        {currentView === 'about' && (
          <div className="animate-fadeIn">
            <About 
              uploadedPortrait={uploadedPortrait}
              setUploadedPortrait={setUploadedPortrait}
            />
          </div>
        )}

        {/* 6. Contact bottom section view */}
        {currentView === 'contact' && (
          <div className="animate-fadeIn">
            <Contact />
          </div>
        )}

      </main>

      {/* Exquisite Minimalist Footer */}
      <footer className="border-t border-stone-100 bg-white py-12">
        <div className="max-w-[1700px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <p className="text-stone-800 font-semibold tracking-widest text-[14px]">
              张骏钰莹 • JUNYUYING ZHANG
            </p>
            <p className="text-[10px] text-stone-400 uppercase tracking-widest font-mono mt-1">
              Jewelry & Product Designer • GIC Gemologist
            </p>
          </div>
          
          <div className="text-stone-400 text-[11px] font-mono tracking-widest uppercase">
            © 2026 JUNYUYING ZHANG. All Rights Reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}
