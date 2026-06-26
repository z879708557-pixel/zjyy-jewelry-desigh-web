import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Layers, FileText, CheckCircle, Sliders, Cpu, Compass, Upload, Trash2, Sparkles, Scale } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { JewelryIllustration } from './JewelryIllustration';

interface ProjectDetailProps {
  projectId: string;
  onBack: () => void;
  onNavigateToProject: (id: string) => void;
}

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
      
      // Max 1024px to ensure high quality while staying extremely compact (~50KB-120KB)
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

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ projectId, onBack, onNavigateToProject }) => {
  const [activeTab, setActiveTab] = useState<'blueprint' | 'craft' | 'scene'>('blueprint');

  const [uploadedBlueprint, setUploadedBlueprint] = useState<string | null>(() => {
    try {
      return localStorage.getItem(`uploaded-blueprint-${projectId}`);
    } catch (e) {
      return null;
    }
  });
  const [isDraggingBlueprint, setIsDraggingBlueprint] = useState(false);
  const blueprintInputRef = useRef<HTMLInputElement>(null);

  // States and refs for 3 detail slots under main preview
  const [activeSlot, setActiveSlot] = useState<0 | 1 | 2>(0);

  const [img1, setImg1] = useState<string | null>(() => {
    try {
      return localStorage.getItem(`uploaded-detail1-${projectId}`);
    } catch (e) {
      return null;
    }
  });
  const [img2, setImg2] = useState<string | null>(() => {
    try {
      return localStorage.getItem(`uploaded-detail2-${projectId}`);
    } catch (e) {
      return null;
    }
  });
  const [img3, setImg3] = useState<string | null>(() => {
    try {
      return localStorage.getItem(`uploaded-detail3-${projectId}`);
    } catch (e) {
      return null;
    }
  });

  // Sync state variables whenever the projectId changes
  useEffect(() => {
    try {
      setUploadedBlueprint(localStorage.getItem(`uploaded-blueprint-${projectId}`));
    } catch (e) {
      setUploadedBlueprint(null);
    }
    try {
      setImg1(localStorage.getItem(`uploaded-detail1-${projectId}`));
    } catch (e) {
      setImg1(null);
    }
    try {
      setImg2(localStorage.getItem(`uploaded-detail2-${projectId}`));
    } catch (e) {
      setImg2(null);
    }
    try {
      setImg3(localStorage.getItem(`uploaded-detail3-${projectId}`));
    } catch (e) {
      setImg3(null);
    }
  }, [projectId]);

  const [isDragging1, setIsDragging1] = useState(false);
  const [isDragging2, setIsDragging2] = useState(false);
  const [isDragging3, setIsDragging3] = useState(false);

  const detailInputRef1 = useRef<HTMLInputElement>(null);
  const detailInputRef2 = useRef<HTMLInputElement>(null);
  const detailInputRef3 = useRef<HTMLInputElement>(null);

  const handleSlotUpload = (slotIndex: 1 | 2 | 3, file: File) => {
    compressImage(file, (compressedBase64) => {
      if (slotIndex === 1) {
        setImg1(compressedBase64);
        try {
          localStorage.setItem(`uploaded-detail1-${projectId}`, compressedBase64);
        } catch (err) {
          console.warn('LocalStorage quota exceeded:', err);
        }
      } else if (slotIndex === 2) {
        setImg2(compressedBase64);
        try {
          localStorage.setItem(`uploaded-detail2-${projectId}`, compressedBase64);
        } catch (err) {
          console.warn('LocalStorage quota exceeded:', err);
        }
      } else if (slotIndex === 3) {
        setImg3(compressedBase64);
        try {
          localStorage.setItem(`uploaded-detail3-${projectId}`, compressedBase64);
        } catch (err) {
          console.warn('LocalStorage quota exceeded:', err);
        }
      }
    });
  };

  const processBlueprintFile = (file: File) => {
    compressImage(file, (compressedBase64) => {
      setUploadedBlueprint(compressedBase64);
      try {
        localStorage.setItem(`uploaded-blueprint-${projectId}`, compressedBase64);
      } catch (err) {
        console.warn('LocalStorage quota exceeded or unavailable:', err);
      }
    });
  };

  const currentIndex = PROJECTS.findIndex(p => p.id === projectId);
  if (currentIndex === -1) {
    return (
      <div className="py-24 text-center">
        <p className="text-stone-500">作品未找到。</p>
        <button onClick={onBack} className="text-amber-800 mt-4 underline">返回列表</button>
      </div>
    );
  }

  const project = PROJECTS[currentIndex];

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    onNavigateToProject(PROJECTS[prevIdx].id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % PROJECTS.length;
    onNavigateToProject(PROJECTS[nextIdx].id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <article className="relative w-full py-24 bg-white animate-fadeIn">
      <div className="max-w-[1700px] mx-auto px-6 md:px-12">
        
        {/* Back Button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 group text-stone-500 hover:text-stone-900 text-xs font-semibold uppercase tracking-widest cursor-pointer mb-12"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          返回商业作品集
        </button>

        {/* Master Details Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start mb-24">
          
          {/* Left Column: Huge High-fidelity View */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="w-full aspect-square relative bg-stone-50 rounded-2xl overflow-hidden border border-stone-100 p-3 md:p-5 flex items-center justify-center">
              {activeSlot === 0 ? (
                img1 ? (
                  <img src={img1} className="w-full h-full object-contain animate-fadeIn" alt="Main View" referrerPolicy="no-referrer" />
                ) : (
                  <JewelryIllustration id={project.images[0]} className="w-full h-full object-contain animate-fadeIn" />
                )
              ) : activeSlot === 1 ? (
                img2 ? (
                  <img src={img2} className="w-full h-full object-contain animate-fadeIn" alt="Reverse View" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-4">
                    <svg viewBox="0 0 400 400" className="w-4/5 h-4/5 text-stone-300">
                      <circle cx="200" cy="200" r="100" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6,3" />
                      <text x="200" y="205" textAnchor="middle" fill="#C4A05E" fontSize="14" fontFamily="monospace" letterSpacing="1">REVERSE CAD</text>
                    </svg>
                  </div>
                )
              ) : (
                img3 ? (
                  <img src={img3} className="w-full h-full object-contain animate-fadeIn" alt="Side View" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-4">
                    <svg viewBox="0 0 400 400" className="w-4/5 h-4/5 text-stone-300">
                      <path d="M 120 150 Q 180 150 200 200 T 280 250" fill="none" stroke="currentColor" strokeWidth="2" />
                      <line x1="200" y1="130" x2="200" y2="270" stroke="#E0E0E0" strokeWidth="1" strokeDasharray="4,4" />
                      <text x="200" y="300" textAnchor="middle" fill="#9E9E9E" fontSize="11" fontFamily="monospace">SIDE PROFILE</text>
                    </svg>
                  </div>
                )
              )}
            </div>
            
            {/* Gallery Mini Previews (Illustrating Multi-angle or Side Views) */}
            <div className="grid grid-cols-3 gap-4">
              
              {/* Slot 1: First/Main Image */}
              <div
                onClick={() => setActiveSlot(0)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging1(true);
                }}
                onDragLeave={() => setIsDragging1(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging1(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) handleSlotUpload(1, file);
                }}
                className={`aspect-square bg-stone-50/50 rounded-lg p-3 border transition-all duration-300 relative group/thumb flex items-center justify-center cursor-pointer ${
                  activeSlot === 0 ? 'border-amber-500 shadow-sm ring-1 ring-amber-500/25' : 'border-stone-100 hover:border-stone-300'
                }`}
              >
                <input 
                  type="file" 
                  ref={detailInputRef1} 
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleSlotUpload(1, file);
                  }}
                  accept="image/*"
                  className="hidden"
                />

                {/* Drag active overlay */}
                {isDragging1 && (
                  <div className="absolute inset-0 bg-amber-50/90 backdrop-blur-xs border border-dashed border-amber-500 rounded-lg flex items-center justify-center z-30">
                    <Upload className="w-4 h-4 text-amber-600 animate-bounce" />
                  </div>
                )}

                {img1 ? (
                  <>
                    <img src={img1} className="w-full h-full object-contain rounded-md" alt="Slot 1" referrerPolicy="no-referrer" />
                    {/* Tiny hover overlay for edit/reset */}
                    <div className="absolute top-1.5 right-1.5 flex gap-1 z-20 opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          detailInputRef1.current?.click();
                        }}
                        className="p-1 bg-white hover:bg-amber-50 text-stone-800 rounded shadow-xs border border-stone-100 cursor-pointer"
                        title="更换图片"
                      >
                        <Upload className="w-3 h-3" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setImg1(null);
                          try { localStorage.removeItem(`uploaded-detail1-${projectId}`); } catch (err) {}
                        }}
                        className="p-1 bg-red-600 hover:bg-red-700 text-white rounded shadow-xs cursor-pointer"
                        title="删除并恢复原样"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <JewelryIllustration id={project.images[0]} className="w-full h-full object-contain opacity-80" />
                    {/* Hover Upload Button */}
                    <div className="absolute inset-0 bg-stone-900/5 backdrop-blur-2xs opacity-0 group-hover/thumb:opacity-100 flex items-center justify-center transition-all duration-300 rounded-lg">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          detailInputRef1.current?.click();
                        }}
                        className="p-1.5 bg-white/95 text-stone-800 hover:text-amber-800 rounded-full shadow-md cursor-pointer border border-stone-100"
                        title="上传图片"
                      >
                        <Upload className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Slot 2: Middle Image */}
              <div
                onClick={() => setActiveSlot(1)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging2(true);
                }}
                onDragLeave={() => setIsDragging2(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging2(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) handleSlotUpload(2, file);
                }}
                className={`aspect-square bg-stone-50/50 rounded-lg p-3 border transition-all duration-300 relative group/thumb flex items-center justify-center cursor-pointer ${
                  activeSlot === 1 ? 'border-amber-500 shadow-sm ring-1 ring-amber-500/25' : 'border-stone-100 hover:border-stone-300'
                }`}
              >
                <input 
                  type="file" 
                  ref={detailInputRef2} 
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleSlotUpload(2, file);
                  }}
                  accept="image/*"
                  className="hidden"
                />

                {/* Drag active overlay */}
                {isDragging2 && (
                  <div className="absolute inset-0 bg-amber-50/90 backdrop-blur-xs border border-dashed border-amber-500 rounded-lg flex items-center justify-center z-30">
                    <Upload className="w-4 h-4 text-amber-600 animate-bounce" />
                  </div>
                )}

                {img2 ? (
                  <>
                    <img src={img2} className="w-full h-full object-contain rounded-md" alt="Slot 2" referrerPolicy="no-referrer" />
                    {/* Tiny hover overlay for edit/reset */}
                    <div className="absolute top-1.5 right-1.5 flex gap-1 z-20 opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          detailInputRef2.current?.click();
                        }}
                        className="p-1 bg-white hover:bg-amber-50 text-stone-800 rounded shadow-xs border border-stone-100 cursor-pointer"
                        title="更换图片"
                      >
                        <Upload className="w-3 h-3" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setImg2(null);
                          try { localStorage.removeItem(`uploaded-detail2-${projectId}`); } catch (err) {}
                        }}
                        className="p-1 bg-red-600 hover:bg-red-700 text-white rounded shadow-xs cursor-pointer"
                        title="删除并恢复原样"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Simulated reverse/back engraving view */}
                    <svg viewBox="0 0 400 400" className="w-full h-full text-stone-300/80">
                      <circle cx="200" cy="200" r="100" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6,3" />
                      <text x="200" y="205" textAnchor="middle" fill="#C4A05E" fontSize="16" fontFamily="monospace" letterSpacing="1">REVERSE CAD</text>
                    </svg>
                    {/* Hover Upload Button */}
                    <div className="absolute inset-0 bg-stone-900/5 backdrop-blur-2xs opacity-0 group-hover/thumb:opacity-100 flex items-center justify-center transition-all duration-300 rounded-lg">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          detailInputRef2.current?.click();
                        }}
                        className="p-1.5 bg-white/95 text-stone-800 hover:text-amber-800 rounded-full shadow-md cursor-pointer border border-stone-100"
                        title="上传图片"
                      >
                        <Upload className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Slot 3: Right Image */}
              <div
                onClick={() => setActiveSlot(2)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging3(true);
                }}
                onDragLeave={() => setIsDragging3(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging3(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) handleSlotUpload(3, file);
                }}
                className={`aspect-square bg-stone-50/50 rounded-lg p-3 border transition-all duration-300 relative group/thumb flex items-center justify-center cursor-pointer ${
                  activeSlot === 2 ? 'border-amber-500 shadow-sm ring-1 ring-amber-500/25' : 'border-stone-100 hover:border-stone-300'
                }`}
              >
                <input 
                  type="file" 
                  ref={detailInputRef3} 
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleSlotUpload(3, file);
                  }}
                  accept="image/*"
                  className="hidden"
                />

                {/* Drag active overlay */}
                {isDragging3 && (
                  <div className="absolute inset-0 bg-amber-50/90 backdrop-blur-xs border border-dashed border-amber-500 rounded-lg flex items-center justify-center z-30">
                    <Upload className="w-4 h-4 text-amber-600 animate-bounce" />
                  </div>
                )}

                {img3 ? (
                  <>
                    <img src={img3} className="w-full h-full object-contain rounded-md" alt="Slot 3" referrerPolicy="no-referrer" />
                    {/* Tiny hover overlay for edit/reset */}
                    <div className="absolute top-1.5 right-1.5 flex gap-1 z-20 opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          detailInputRef3.current?.click();
                        }}
                        className="p-1 bg-white hover:bg-amber-50 text-stone-800 rounded shadow-xs border border-stone-100 cursor-pointer"
                        title="更换图片"
                      >
                        <Upload className="w-3 h-3" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setImg3(null);
                          try { localStorage.removeItem(`uploaded-detail3-${projectId}`); } catch (err) {}
                        }}
                        className="p-1 bg-red-600 hover:bg-red-700 text-white rounded shadow-xs cursor-pointer"
                        title="删除并恢复原样"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Side profile draft */}
                    <svg viewBox="0 0 400 400" className="w-full h-full text-stone-300/80">
                      <path d="M 120 150 Q 180 150 200 200 T 280 250" fill="none" stroke="currentColor" strokeWidth="2" />
                      <line x1="200" y1="130" x2="200" y2="270" stroke="#E0E0E0" strokeWidth="1" strokeDasharray="4,4" />
                      <text x="200" y="300" textAnchor="middle" fill="#9E9E9E" fontSize="14" fontFamily="monospace">SIDE PROFILE</text>
                    </svg>
                    {/* Hover Upload Button */}
                    <div className="absolute inset-0 bg-stone-900/5 backdrop-blur-2xs opacity-0 group-hover/thumb:opacity-100 flex items-center justify-center transition-all duration-300 rounded-lg">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          detailInputRef3.current?.click();
                        }}
                        className="p-1.5 bg-white/95 text-stone-800 hover:text-amber-800 rounded-full shadow-md cursor-pointer border border-stone-100"
                        title="上传图片"
                      >
                        <Upload className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </>
                )}
              </div>

            </div>
          </div>

          {/* Right Column: Spec Card & Design Story */}
          <div className="lg:col-span-5 flex flex-col">
            <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-amber-800 font-semibold mb-3 block">
              {project.series}系列 • 核心主推
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-sans text-stone-900 tracking-tight font-semibold mb-6">
              {project.title}
            </h1>

            {/* Sales performance block */}
            {project.salesInfo && (
              <div className="bg-amber-50/50 border border-amber-200/50 p-5 rounded-xl flex flex-wrap items-center justify-between gap-4 mb-8">
                <div>
                  <p className="text-[10px] uppercase font-mono tracking-widest text-amber-800/80">爆款商业实绩</p>
                  <p className="text-xl font-sans font-bold text-stone-900 mt-1">
                    {project.salesInfo.amount || '旗舰店主推款'}
                  </p>
                </div>
                <div className="h-8 w-[1px] bg-amber-200/50 hidden sm:block" />
                <div>
                  <p className="text-[10px] uppercase font-mono tracking-widest text-amber-800/80">核心销量</p>
                  <p className="text-xl font-sans font-bold text-stone-900 mt-1">
                    {project.salesInfo.volume || '全系列主打'}
                  </p>
                </div>
                <div className="h-8 w-[1px] bg-amber-200/50 hidden sm:block" />
                <div>
                  <p className="text-[10px] uppercase font-mono tracking-widest text-amber-800/80">商业周期</p>
                  <p className="text-xl font-sans font-bold text-stone-900 mt-1">
                    {project.salesInfo.days ? `上新 ${project.salesInfo.days} 天` : '累计超千万'}
                  </p>
                </div>
              </div>
            )}

            {/* Spec Sheet Grid */}
            <div className="bg-stone-50 border border-stone-100 rounded-xl p-6 mb-8 grid grid-cols-2 gap-y-6 gap-x-8">
              <div>
                <p className="text-[10px] uppercase font-mono tracking-widest text-stone-400">客户品牌</p>
                <p className="text-stone-800 text-[14px] font-medium mt-1">{project.client}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-mono tracking-widest text-stone-400">材质配方</p>
                <p className="text-stone-800 text-[14px] font-medium mt-1">{project.material}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-mono tracking-widest text-stone-400">核心工艺</p>
                <p className="text-stone-800 text-[14px] font-medium mt-1">{project.craft}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-mono tracking-widest text-stone-400">上市时间</p>
                <p className="text-stone-800 text-[14px] font-medium mt-1">{project.launchTime}</p>
              </div>
            </div>

            {/* Design Concept Story */}
            <div className="border-t border-stone-100 pt-6">
              <h3 className="text-xs uppercase font-mono tracking-widest text-stone-500 mb-3.5 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-amber-700" />
                设计阐述
              </h3>
              <p className="text-stone-600 text-[14px] md:text-[15px] leading-relaxed font-sans tracking-wide">
                {project.details}
              </p>
            </div>
          </div>
        </div>

        {/* Tab-driven Craft & CAD Exhibition Module (不要像模板网站的核心亮点) */}
        <div className="border-t border-stone-200 pt-16 mb-24">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl md:text-3xl font-sans font-semibold text-stone-900 tracking-tight">
              设计图稿及理念说明
            </h2>
            <p className="text-stone-400 text-sm mt-2">
              通过精密 Rhino 3D 工程建模与驻厂打样把关，解决三维雕塑感足金造型在空心拉丝、蜡样缩水及脱蜡铸造中的开裂难题，保证还原度超98%。
            </p>
          </div>

          {/* Tabs header */}
          <div className="flex border-b border-stone-200 mb-8 overflow-x-auto">
            <button
              onClick={() => setActiveTab('blueprint')}
              className={`pb-4 px-6 text-sm font-semibold tracking-widest uppercase transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'blueprint' 
                  ? 'border-b-2 border-amber-700 text-stone-950' 
                  : 'text-stone-400 hover:text-stone-800'
              }`}
            >
              设计图稿展示
            </button>
            <button
              onClick={() => setActiveTab('craft')}
              className={`pb-4 px-6 text-sm font-semibold tracking-widest uppercase transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'craft' 
                  ? 'border-b-2 border-amber-700 text-stone-950' 
                  : 'text-stone-400 hover:text-stone-800'
              }`}
            >
              理念工艺说明
            </button>
            <button
              onClick={() => setActiveTab('scene')}
              className={`pb-4 px-6 text-sm font-semibold tracking-widest uppercase transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'scene' 
                  ? 'border-b-2 border-amber-700 text-stone-950' 
                  : 'text-stone-400 hover:text-stone-800'
              }`}
            >
              佩戴场景意向
            </button>
          </div>

          {/* Tab content */}
          <div className="bg-stone-50 border border-stone-200/50 rounded-2xl p-6 md:p-12 min-h-[400px] flex items-center justify-center">
            
            {activeTab === 'blueprint' && (
              <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Giant Blueprint CAD Sketch / Upload Area */}
                <div 
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingBlueprint(true);
                  }}
                  onDragLeave={() => setIsDraggingBlueprint(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingBlueprint(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) {
                      processBlueprintFile(file);
                    }
                  }}
                  className={`lg:col-span-8 rounded-xl relative flex flex-col justify-between overflow-hidden transition-all duration-300 group/blueprint ${
                    uploadedBlueprint 
                      ? 'bg-transparent border-none p-0' 
                      : `p-6 border aspect-[16/10] shadow-inner ${
                          isDraggingBlueprint 
                            ? 'bg-amber-950/20 border-amber-500 scale-[1.01]' 
                            : 'bg-stone-950 border-stone-800'
                        }`
                  }`}
                >
                  {/* Grid overlay */}
                  {!uploadedBlueprint && (
                    <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-35" />
                  )}
                  
                  <input 
                    type="file" 
                    ref={blueprintInputRef} 
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) processBlueprintFile(file);
                    }} 
                    accept="image/*" 
                    className="hidden" 
                  />

                  {uploadedBlueprint ? (
                    <div className="relative z-10 w-full h-full flex flex-col justify-between">
                      <div className="w-full flex items-center justify-center">
                        <img 
                          src={uploadedBlueprint} 
                          alt="Uploaded Blueprint" 
                          className="w-full h-auto max-h-[600px] object-contain rounded-lg shadow-sm"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      
                      {/* Action Overlay */}
                      <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover/blueprint:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 rounded-lg z-20">
                        <button 
                          onClick={() => blueprintInputRef.current?.click()}
                          className="px-4 py-2 bg-white hover:bg-amber-50 text-stone-900 text-xs font-semibold uppercase tracking-wider rounded-full shadow-md flex items-center gap-1.5 transition-all duration-200 cursor-pointer border border-stone-200"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>替换图稿</span>
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setUploadedBlueprint(null);
                            try {
                              localStorage.removeItem(`uploaded-blueprint-${projectId}`);
                            } catch (err) {}
                          }}
                          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold uppercase tracking-wider rounded-full shadow-md flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>重置原稿</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Blueprint content (Default CAD Wireframe) */}
                      <div className="relative z-10 flex-grow flex items-center justify-center">
                        <div className="w-2/3 h-2/3 border border-cyan-500/20 rounded relative flex flex-col items-center justify-center group-hover/blueprint:border-cyan-500/40 transition-colors duration-300">
                          
                          {/* Interactive technical lines */}
                          <svg className="w-full h-full text-cyan-400 opacity-80 absolute inset-0" viewBox="0 0 400 240">
                            {/* Center lines */}
                            <line x1="200" y1="0" x2="200" y2="240" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="5,5" opacity="0.4" />
                            <line x1="0" y1="120" x2="400" y2="120" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="5,5" opacity="0.4" />
                            
                            {/* Abstract Wireframe Mesh representing Jewelry detail */}
                            <path 
                              d="M 120 120 C 120 70 280 70 280 120 C 280 170 120 170 120 120 Z" 
                              fill="none" 
                              stroke="#22d3ee" 
                              strokeWidth="1.2" 
                            />
                            <path 
                              d="M 140 120 C 140 90 260 90 260 120 C 260 150 140 150 140 120 Z" 
                              fill="none" 
                              stroke="#06b6d4" 
                              strokeWidth="0.8" 
                              strokeDasharray="3,1" 
                            />
                            {/* Iso Curves */}
                            <path d="M 120 120 Q 200 90 280 120" fill="none" stroke="#0891b2" strokeWidth="0.5" opacity="0.5" />
                            <path d="M 120 120 Q 200 150 280 120" fill="none" stroke="#0891b2" strokeWidth="0.5" opacity="0.5" />
                            
                            {/* Dimensions callouts */}
                            <line x1="120" y1="40" x2="280" y2="40" stroke="#06b6d4" strokeWidth="1" />
                            <line x1="120" y1="35" x2="120" y2="45" stroke="#06b6d4" strokeWidth="1" />
                            <line x1="280" y1="35" x2="280" y2="45" stroke="#06b6d4" strokeWidth="1" />
                            <text x="200" y="32" textAnchor="middle" fill="#22d3ee" fontSize="10" fontFamily="monospace">W: 24.50 mm</text>
                            
                            <line x1="330" y1="70" x2="330" y2="170" stroke="#06b6d4" strokeWidth="1" />
                            <line x1="325" y1="70" x2="335" y2="70" stroke="#06b6d4" strokeWidth="1" />
                            <line x1="325" y1="170" x2="335" y2="170" stroke="#06b6d4" strokeWidth="1" />
                            <text x="355" y="124" textAnchor="middle" fill="#22d3ee" fontSize="10" fontFamily="monospace" transform="rotate(90, 355, 124)">H: 18.20 mm</text>
                            
                            {/* Drafting labels */}
                            <text x="20" y="30" fill="#0891b2" fontSize="9" fontFamily="monospace">RHINO v7 PERSPECTIVE</text>
                            <text x="20" y="220" fill="#0891b2" fontSize="9" fontFamily="monospace">GRID INTERVAL: 1.0mm</text>
                            <text x="380" y="220" textAnchor="end" fill="#0891b2" fontSize="9" fontFamily="monospace">PRECISION: 0.001mm</text>
                          </svg>

                          {/* Interactive Hover prompt */}
                          <div 
                            onClick={() => blueprintInputRef.current?.click()}
                            className="relative z-10 flex flex-col items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm rounded-lg border border-stone-800 opacity-0 group-hover/blueprint:opacity-100 transition-opacity duration-300 cursor-pointer text-center max-w-xs"
                          >
                            <Upload className="w-8 h-8 text-cyan-400 mb-2 animate-pulse" />
                            <p className="text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-1">上传设计图稿</p>
                            <p className="text-[10px] text-stone-400">点击或将图片文件拖拽至此处替换</p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Blueprint metadata */}
                  {!uploadedBlueprint && (
                    <div className="flex justify-between items-center text-stone-500 text-[10px] font-mono border-t border-stone-800 pt-3 relative z-10">
                      <span>CAD-3D WIREFRAME ANALYSIS</span>
                      <span className="text-cyan-400">STATUS: APPROVED FOR CASTING</span>
                    </div>
                  )}

                  {/* Drag active overlay */}
                  {isDraggingBlueprint && (
                    <div className="absolute inset-0 bg-cyan-950/90 backdrop-blur-sm border-2 border-dashed border-cyan-500 flex flex-col items-center justify-center gap-2 z-30">
                      <Upload className="w-10 h-10 text-cyan-400 animate-bounce" />
                      <span className="text-xs font-semibold text-cyan-400 tracking-widest uppercase">
                        松开鼠标上传设计图稿
                      </span>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-4 space-y-6">
                  <div className="flex gap-3">
                    <Sparkles className="w-4 h-4 text-stone-400 mt-1 flex-shrink-0" strokeWidth={1.5} />
                    <div>
                      <h4 className="text-stone-900 font-semibold text-sm">工艺说明</h4>
                      <p className="text-stone-500 text-xs mt-1 leading-relaxed">
                        采用高精度 Rhino 建模与 CNC 精雕起版，结合 5D 无氰电铸黄金工艺，兼顾 999 足金纯度与高硬度，呈现饱满立体的雕塑光泽。
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Scale className="w-4 h-4 text-stone-400 mt-1 flex-shrink-0" strokeWidth={1.5} />
                    <div>
                      <h4 className="text-stone-900 font-semibold text-sm">克重范围</h4>
                      <p className="text-stone-500 text-xs mt-1 leading-relaxed">
                        中空起版工艺在确保硬度的同时大幅减轻自重。根据不同器型与尺寸，克重精准控制在 1.5g 至 12g 之间，极具性价比。
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Compass className="w-4 h-4 text-stone-400 mt-1 flex-shrink-0" strokeWidth={1.5} />
                    <div>
                      <h4 className="text-stone-900 font-semibold text-sm">落地注意点</h4>
                      <p className="text-stone-500 text-xs mt-1 leading-relaxed">
                        由于采用中空电铸结构，排气孔需隐蔽设计；细节雕刻需保持15度以上拔模斜度，确保脱蜡铸造时不发生裂口及崩角。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'craft' && (
              <div className="w-full max-w-4xl space-y-8 font-sans">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 rounded text-amber-900 text-xs font-semibold mb-4">
                      <Sliders className="w-3.5 h-3.5" />
                      5D无氰硬金工艺
                    </div>
                    <p className="text-stone-600 text-[14px] leading-relaxed">
                      传统的3D/5D电铸黄金常采用含氰化物（毒害性）的电镀液。本产品全面采用<strong>无氰电铸制备技术</strong>。在硬度高达120HV-150HV（媲美18K金）的同时，实现纯金999的高纯度，且产品重量相比传统实心金减轻70%，极大降低克重成本。
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 rounded text-amber-900 text-xs font-semibold mb-4">
                      <Compass className="w-3.5 h-3.5" />
                      哑光拉砂与古法錾刻
                    </div>
                    <p className="text-stone-600 text-[14px] leading-relaxed">
                      表面抛光决定了黄金的高级感。我们放弃了贼亮的镜面抛光，转而采用<strong>微米级细密钢丝刷拉砂</strong>。通过多维度手工叠打磨，使其表面漫反射光芒。并在阴阳线结合部采用手工压亮錾刻，让首饰呈现温润厚重的丝缎质感。
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'scene' && (
              <div className="w-full max-w-3xl flex flex-col items-center text-center py-8">
                <div className="w-20 h-20 rounded-full bg-stone-100 flex items-center justify-center mb-6 border border-stone-200">
                  <Cpu className="w-10 h-10 text-amber-700/80 animate-pulse" />
                </div>
                <h3 className="text-lg font-semibold text-stone-900">商业模特佩戴与包装意向</h3>
                <p className="text-stone-500 text-sm max-w-lg mt-3 leading-relaxed">
                  本品设计比例专为中性温婉通勤、新中式国潮旗袍及棉麻ins轻复古穿搭而定调。
                  建议搭配：黑檀、黑胡桃高哑木盒包装，衬有米白色棉麻无酸绒布内衬，凸显简约克制。
                </p>
              </div>
            )}

          </div>
        </div>

        {/* Previous / Next Navigation footer */}
        <div className="flex justify-between items-center border-t border-stone-200 pt-10">
          <button
            onClick={handlePrev}
            className="group flex items-center gap-2 text-stone-500 hover:text-stone-900 text-xs font-semibold uppercase tracking-widest cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            上一篇
          </button>
          
          <button
            onClick={onBack}
            className="text-stone-400 hover:text-stone-800 text-xs font-semibold uppercase tracking-widest cursor-pointer"
          >
            返回作品目录
          </button>

          <button
            onClick={handleNext}
            className="group flex items-center gap-2 text-stone-500 hover:text-stone-900 text-xs font-semibold uppercase tracking-widest cursor-pointer"
          >
            下一篇
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

      </div>
    </article>
  );
};
