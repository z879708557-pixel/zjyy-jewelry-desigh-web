import React, { useState, useRef } from 'react';
import { Download, Mail, Phone, MapPin, Award, BookOpen, Briefcase, Zap, ShieldCheck, Upload, Trash2 } from 'lucide-react';
import { PERSONAL_INFO, EDUCATIONS, WORK_EXPERIENCES, SKILL_TREE, RESEARCH_PROJECTS } from '../data';

interface AboutProps {
  uploadedPortrait?: string | null;
  setUploadedPortrait?: React.Dispatch<React.SetStateAction<string | null>>;
}

export const About: React.FC<AboutProps> = ({
  uploadedPortrait: externalPortrait,
  setUploadedPortrait: setExternalPortrait,
}) => {

  const [internalPortrait, setInternalPortrait] = useState<string | null>(() => {
    try {
      return localStorage.getItem('uploaded-designer-portrait');
    } catch (e) {
      return null;
    }
  });

  const uploadedPortrait = externalPortrait !== undefined ? externalPortrait : internalPortrait;
  const setUploadedPortrait = (val: string | null | ((prev: string | null) => string | null)) => {
    if (setExternalPortrait) {
      setExternalPortrait(val);
    } else {
      setInternalPortrait(val);
    }
  };

  const [isDraggingPortrait, setIsDraggingPortrait] = useState(false);
  const portraitInputRef = useRef<HTMLInputElement>(null);

  const processPortraitFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('请选择有效的图片文件！');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setUploadedPortrait(result);
        try {
          localStorage.setItem('uploaded-designer-portrait', result);
        } catch (err) {
          console.warn('LocalStorage quota exceeded or unavailable:', err);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadCV = () => {
    // Generate a beautiful print view or download feedback message
    alert('张骏钰莹的《珠宝首饰设计师高级简历.pdf》已准备就绪。由于当前处于演示环境，已为您将简历数据整理在页面中，您可以直接使用页面中的简历信息或直接打印本页面。');
  };

  return (
    <section className="relative w-full py-24 bg-white animate-fadeIn">
      <div className="max-w-[1700px] mx-auto px-6 md:px-12">
        
        {/* Curatorial Header */}
        <div className="max-w-3xl border-b border-stone-200 pb-10 mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-[1px] w-8 bg-amber-700" />
            <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-amber-800">
              Biography & Competency
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-sans text-stone-900 font-semibold tracking-tight">
            关于我 • 职业履历
          </h1>
          <p className="text-stone-400 text-sm mt-3 font-sans tracking-wide leading-relaxed">
            融合 GIC 珠宝鉴定专家视角与极简东方设计哲学，专注于通过数字化精密建模（Rhino/JewelCAD）与前沿硬金、古法工艺结合，打通创意到电商销售千万级爆款的全链路。
          </p>
        </div>

        {/* Biography Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20 items-start mb-24">
          
          {/* Left Column: Portrait Drawing & Quick Metadata */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            
            {/* Elegant Portrait Vector (Artistic Workplace Style) / Upload Area */}
            <div 
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingPortrait(true);
              }}
              onDragLeave={() => setIsDraggingPortrait(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingPortrait(false);
                const file = e.dataTransfer.files?.[0];
                if (file) {
                  processPortraitFile(file);
                }
              }}
              className={`aspect-[4/5] rounded-2xl relative flex flex-col justify-between overflow-hidden shadow-inner group/portrait transition-all duration-300 ${
                uploadedPortrait 
                  ? 'bg-transparent border-none' 
                  : `bg-stone-50 border p-8 ${
                      isDraggingPortrait 
                        ? 'border-amber-500 bg-amber-50/30 scale-[1.01]' 
                        : 'border-stone-200/50'
                    }`
              }`}
            >
              <input 
                type="file" 
                ref={portraitInputRef} 
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) processPortraitFile(file);
                }} 
                accept="image/*" 
                className="hidden" 
              />

              {uploadedPortrait ? (
                <div className="relative z-10 w-full h-full flex flex-col justify-between group-hover/portrait:brightness-95 transition-all">
                  <img 
                    src={uploadedPortrait} 
                    alt="Uploaded Portrait" 
                    className="w-full h-full object-cover rounded-2xl absolute inset-0 z-0"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Top & Bottom Gradient Overlay for readability of overlay elements */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/55 via-stone-950/10 to-stone-950/30 z-0" />

                  {/* Header inside portrait block */}
                  <div className="relative z-10 p-6 flex justify-between items-start">
                    <div className="flex flex-col">
                      <span className="text-[20px] font-semibold text-white tracking-wider drop-shadow-md">张骏钰莹</span>
                      <span className="text-[10px] font-mono tracking-widest text-stone-200 mt-0.5 drop-shadow-sm">JUNYUYING ZHANG</span>
                    </div>
                    <span className="px-2 py-0.5 border border-white/40 text-stone-100 font-mono text-[9px] uppercase tracking-widest rounded bg-black/20 backdrop-blur-xs drop-shadow-sm">
                      EST. 2000
                    </span>
                  </div>

                  {/* Actions on hover */}
                  <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover/portrait:opacity-100 transition-opacity duration-300 z-20">
                    <button 
                      onClick={() => portraitInputRef.current?.click()}
                      className="px-4 py-2 bg-white hover:bg-amber-50 text-stone-900 text-xs font-semibold uppercase tracking-wider rounded-full shadow-md flex items-center gap-1.5 transition-all duration-200 cursor-pointer border border-stone-200"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>更换照片</span>
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setUploadedPortrait(null);
                        try {
                          localStorage.removeItem('uploaded-designer-portrait');
                        } catch (err) {}
                      }}
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold uppercase tracking-wider rounded-full shadow-md flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>恢复原样</span>
                    </button>
                  </div>

                  {/* Bottom bio markers inside portrait frame */}
                  <div className="relative z-10 p-6 pt-4 flex justify-between items-center text-xs text-stone-200 font-sans border-t border-white/10">
                    <span className="flex items-center gap-1 drop-shadow-sm font-medium">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      杭州 / 武汉
                    </span>
                    <span className="drop-shadow-sm font-medium">中共党员 • 26岁 • 汉族</span>
                  </div>
                </div>
              ) : (
                <>
                  <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-45" />
                  
                  {/* Header inside portrait block */}
                  <div className="relative z-10 flex justify-between items-start w-full">
                    <div className="flex flex-col">
                      <span className="text-[20px] font-semibold text-stone-900 tracking-wider">张骏钰莹</span>
                      <span className="text-[10px] font-mono tracking-widest text-stone-400 mt-0.5">JUNYUYING ZHANG</span>
                    </div>
                    <span className="px-2 py-0.5 border border-stone-300 text-stone-500 font-mono text-[9px] uppercase tracking-widest rounded">
                      EST. 2000
                    </span>
                  </div>

                  {/* Artistic CAD Line drawing of workbench (Loupe, Gems, Sketchbook) */}
                  <div className="relative z-10 flex-grow flex items-center justify-center py-6 w-full">
                    <svg viewBox="0 0 400 320" className="w-full h-full max-h-[220px] text-stone-300">
                      {/* Jeweler Loupe */}
                      <circle cx="200" cy="140" r="38" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      <circle cx="200" cy="140" r="44" fill="none" stroke="currentColor" strokeWidth="0.8" />
                      <path d="M 235 165 L 275 205 M 238 171 L 281 214" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="255" y="185" width="28" height="28" rx="4" transform="rotate(45, 269, 199)" fill="none" stroke="currentColor" strokeWidth="1" />
                      
                      {/* Faceted Gemstone drawing floating out of Loupe */}
                      <polygon points="200,90 225,115 215,145 185,145 175,115" fill="none" stroke="#D9B775" strokeWidth="1.2" />
                      <line x1="200" y1="90" x2="200" y2="145" stroke="#D9B775" strokeWidth="0.5" />
                      <line x1="225" y1="115" x2="175" y2="115" stroke="#D9B775" strokeWidth="0.5" />

                      {/* Technical rulers & Drafting grid */}
                      <line x1="80" y1="260" x2="320" y2="260" stroke="currentColor" strokeWidth="1" />
                      {[...Array(25)].map((_, i) => (
                        <line key={i} x1={80 + i * 10} y1="255" x2={80 + i * 10} y2="260" stroke="currentColor" strokeWidth="0.6" />
                      ))}
                      
                      {/* Handwritten branding */}
                      <path d="M 110 210 Q 150 190 200 215 T 290 200" fill="none" stroke="#D9B775" strokeWidth="0.8" opacity="0.4" />
                    </svg>

                    {/* Interactive Hover prompt */}
                    <div 
                      onClick={() => portraitInputRef.current?.click()}
                      className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-white/95 backdrop-blur-sm rounded-2xl border border-stone-200 opacity-0 group-hover/portrait:opacity-100 transition-opacity duration-300 cursor-pointer text-center"
                    >
                      <Upload className="w-8 h-8 text-amber-700 mb-2 animate-pulse" />
                      <p className="text-xs font-semibold text-stone-800 tracking-wider uppercase mb-1">插入形象照 / 生活照</p>
                      <p className="text-[10px] text-stone-500">点击或将图片文件拖拽至此处上传</p>
                    </div>
                  </div>

                  {/* Bottom bio markers inside portrait frame */}
                  <div className="relative z-10 border-t border-stone-200/60 pt-4 flex justify-between items-center text-xs text-stone-500 font-sans w-full">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-700" />
                      杭州 / 武汉
                    </span>
                    <span>中共党员 • 26岁 • 汉族</span>
                  </div>
                </>
              )}

              {/* Drag active overlay */}
              {isDraggingPortrait && (
                <div className="absolute inset-0 bg-amber-50/95 backdrop-blur-sm border-2 border-dashed border-amber-500 flex flex-col items-center justify-center gap-2 z-30 rounded-2xl">
                  <Upload className="w-10 h-10 text-amber-700 animate-bounce" />
                  <span className="text-xs font-semibold text-amber-800 tracking-widest uppercase">
                    松开鼠标上传个人形象照
                  </span>
                </div>
              )}
            </div>

            {/* Quick Contact Block */}
            <div className="bg-stone-50 border border-stone-200/40 rounded-xl p-6 space-y-4 font-sans text-stone-600 text-[14px]">
              <h4 className="text-xs uppercase font-mono tracking-widest text-stone-400 mb-2">直接联系渠道</h4>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-700" />
                <span>商务邮箱：879708557@qq.com (欢迎交流)</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-700" />
                <span>联系电话：15623315952 (微信同号)</span>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="w-4 h-4 text-amber-700" />
                <span>微信号码：zjyy879708557 (添加请备注)</span>
              </div>
            </div>

            {/* Resume Download Action */}
            <button
              onClick={handleDownloadCV}
              className="w-full py-4 bg-stone-900 hover:bg-amber-800 text-white text-[13px] tracking-widest uppercase font-semibold rounded-full flex items-center justify-center gap-2.5 transition-all duration-300 shadow-md cursor-pointer"
            >
              <Download className="w-4 h-4" />
              下载完整版作品简历 (PDF)
            </button>
          </div>

          {/* Right Column: Key Stats & Career Story */}
          <div className="lg:col-span-7 flex flex-col justify-between h-full">
            
            {/* Huge Stat Grid (不要像模板网站，数字极显) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 border-b border-stone-100 pb-10">
              <div className="flex flex-col">
                <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">PROFESSIONAL</span>
                <span className="text-3xl md:text-4xl font-sans font-bold text-stone-900 mt-1">7年</span>
                <span className="text-stone-500 text-xs mt-1.5 font-sans">珠宝首饰学术深耕</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">ACCOLADES</span>
                <span className="text-3xl md:text-4xl font-sans font-bold text-stone-900 mt-1">20+项</span>
                <span className="text-stone-500 text-xs mt-1.5 font-sans">展赛冠亚军等大奖</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">COMMERCIAL</span>
                <span className="text-3xl md:text-4xl font-sans font-bold text-stone-900 mt-1">千万级</span>
                <span className="text-stone-500 text-xs mt-1.5 font-sans">爆款单系列累计销量</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">LICENSE</span>
                <span className="text-3xl md:text-4xl font-sans font-bold text-stone-900 mt-1">GIC</span>
                <span className="text-stone-500 text-xs mt-1.5 font-sans">国家珠宝鉴定师执照</span>
              </div>
            </div>

            {/* Narrative Story */}
            <div className="space-y-6">
              <h3 className="text-xl font-sans font-semibold text-stone-900 tracking-tight flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-700" />
                设计历程与商业难题破局
              </h3>
              
              <div className="text-stone-600 text-[14px] md:text-[15px] leading-relaxed font-sans space-y-4 tracking-wide">
                <p>
                  作为一名拥有7年专业珠宝学术底蕴的“地大珠宝人”，我的作品始终坚守<strong>“极简设计，高精落地”</strong>的理念。在航民首饰担任黄金珠宝设计师期间，我主要面对的一个核心挑战是：<strong>如何让高克重的传统黄金，转化为符合年轻消费群体审美的日常极简首饰？</strong>
                </p>
                <p>
                  在《忆梦春秋》系列黄金研发中，我通过解构春秋战国玉璜、青铜器等沉重的纹样，仅提炼精髓云纹作为边缘衬托。主体采用<strong>5D硬金中空薄壁工艺</strong>，将吊坠克重控制在合理的1-2g，表面叠加<strong>微米级手工精细拉砂</strong>，使其散发如温玉般高级柔和的哑光质感，而非黄金惯有的俗气反光。这一创新成功引爆线上电商品牌，上新仅15天便爆销数百万，验证了“极简国潮”的商业生命力。
                </p>
                <p>
                  除主笔草图与数字3D起版外，我深度兼任<strong>产品助理</strong>职责。长期深入铸金工厂车间，全程盯紧打样、蜡模收缩修正、脱蜡熔铸和打磨全流程。我运用 <strong>GIC 珠宝鉴定师</strong> 的专业能力，提前介入排除工厂样品中由于配比或砂眼导致的重大成色隐患，规避了多次线上大批量上新后的售后争议。
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Roadmap Timeline Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 border-t border-stone-200 pt-16 mb-24">
          
          {/* Education Road */}
          <div className="space-y-8">
            <h3 className="text-lg uppercase font-mono tracking-widest text-stone-400 flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-amber-700" />
              教育学术背景
            </h3>
            <div className="space-y-8 relative pl-6 border-l border-stone-100">
              {EDUCATIONS.map((edu, idx) => (
                <div key={idx} className="relative space-y-2">
                  {/* Bullet */}
                  <div className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-amber-700 border-2 border-white" />
                  <span className="text-[11px] font-mono text-stone-400 block">{edu.period}</span>
                  <h4 className="text-[17px] font-semibold text-stone-900">{edu.school}</h4>
                  <p className="text-stone-600 text-sm font-medium">{edu.degree} | {edu.rank}</p>
                  
                  <ul className="space-y-1.5 mt-3">
                    {edu.honors.map((hon, hIdx) => (
                      <li key={hIdx} className="text-stone-500 text-xs flex items-center gap-1.5">
                        <span className="h-1 w-1 bg-amber-600 rounded-full" />
                        {hon}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Work / Practical Road */}
          <div className="space-y-8">
            <h3 className="text-lg uppercase font-mono tracking-widest text-stone-400 flex items-center gap-2.5">
              <Briefcase className="w-5 h-5 text-amber-700" />
              工作经历与重点项目
            </h3>
            <div className="space-y-8 relative pl-6 border-l border-stone-100">
              {WORK_EXPERIENCES.map((work, idx) => (
                <div key={idx} className="relative space-y-2">
                  {/* Bullet */}
                  <div className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-stone-900 border-2 border-white" />
                  <span className="text-[11px] font-mono text-stone-400 block">{work.period}</span>
                  <h4 className="text-[17px] font-semibold text-stone-900">{work.company}</h4>
                  <p className="text-stone-600 text-sm font-medium">{work.role}</p>
                  
                  <ul className="space-y-2 mt-4">
                    {work.highlights.map((hil, hIdx) => (
                      <li key={hIdx} className="text-stone-500 text-xs leading-relaxed font-sans">
                        {hil}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Patent & Laboratory Research Projects (增强职业信任感) */}
        <div className="border-t border-stone-200 pt-16 mb-24">
          <h3 className="text-lg uppercase font-mono tracking-widest text-stone-400 mb-8">研发专利与国家基金课题</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {RESEARCH_PROJECTS.map((rp, idx) => (
              <div key={idx} className="bg-stone-50/50 border border-stone-200/40 rounded-2xl p-6 md:p-8 space-y-3 shadow-inner">
                <div className="flex justify-between items-center">
                  <span className="px-2.5 py-1 bg-amber-50 rounded text-amber-900 font-sans font-semibold text-xs border border-amber-200/30">
                    {rp.type}
                  </span>
                  <span className="text-[10px] font-mono tracking-widest text-stone-400">{rp.role}</span>
                </div>
                <h4 className="text-lg font-sans font-semibold text-stone-900">{rp.title}</h4>
                <p className="text-stone-500 text-xs leading-relaxed font-sans">{rp.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Tree (Bento Grid) */}
        <div className="border-t border-stone-200 pt-16">
          <h3 className="text-lg uppercase font-mono tracking-widest text-stone-400 mb-8">
            专业技能与知识矩阵
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-stone-50 border border-stone-100 p-6 rounded-xl space-y-4">
              <h4 className="text-stone-900 font-semibold text-sm border-b border-stone-200/60 pb-3">
                {SKILL_TREE.gemology.title}
              </h4>
              <ul className="space-y-2.5">
                {SKILL_TREE.gemology.items.map((item, idx) => (
                  <li key={idx} className="text-stone-500 text-xs font-sans flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-stone-50 border border-stone-100 p-6 rounded-xl space-y-4">
              <h4 className="text-stone-900 font-semibold text-sm border-b border-stone-200/60 pb-3">
                {SKILL_TREE.software.title}
              </h4>
              <ul className="space-y-2.5">
                {SKILL_TREE.software.items.map((item, idx) => (
                  <li key={idx} className="text-stone-500 text-xs font-sans flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-stone-900" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-stone-50 border border-stone-100 p-6 rounded-xl space-y-4">
              <h4 className="text-stone-900 font-semibold text-sm border-b border-stone-200/60 pb-3">
                {SKILL_TREE.craftsmanship.title}
              </h4>
              <ul className="space-y-2.5">
                {SKILL_TREE.craftsmanship.items.map((item, idx) => (
                  <li key={idx} className="text-stone-500 text-xs font-sans flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
