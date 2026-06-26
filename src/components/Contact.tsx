import React, { useState } from 'react';
import { Mail, Copy, Check, MessageSquare, Phone, MapPin, Sparkles, Send, Globe } from 'lucide-react';
import { JewelryIllustration } from './JewelryIllustration';

export const Contact: React.FC = () => {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const contactDetails = {
    email: '879708557@qq.com',
    wechat: 'zjyy879708557',
    phone: '15623315952',
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2500);
  };

  return (
    <section className="relative w-full min-h-screen bg-white flex flex-col justify-center animate-fadeIn">
      {/* Editorial Grid matching Page 23 structure */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen w-full">
        
        {/* Left Half: Pure Minimalist Contact Cards */}
        <div className="lg:col-span-6 flex flex-col justify-center py-20 px-6 md:px-16 xl:px-24 bg-white relative z-10">
          
          <div className="max-w-xl w-full mx-auto space-y-12">
            
            {/* Elegant Header */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="h-[1.5px] w-8 bg-amber-700" />
                <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-amber-800 font-semibold">
                  Get in Touch
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-sans tracking-tight font-bold text-stone-900 uppercase">
                Thanks
              </h1>
              <p className="text-stone-400 text-sm mt-3 leading-relaxed font-sans">
                欢迎商业合作、品牌主理人交流、设计项目委托或全职设计岗位内推。
                秉持匠心设计，真诚期待与您共同探索珠宝设计的无限商业价值与美学天花板。
              </p>
            </div>

            {/* Interactive Channels List */}
            <div className="space-y-5 font-sans">
              
              {/* Email channel */}
              <div className="group flex items-center justify-between p-4 bg-stone-50 hover:bg-stone-100/50 rounded-xl border border-stone-200/50 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center border border-stone-200">
                    <Mail className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-mono tracking-widest text-stone-400">商务合作邮箱</p>
                    <p className="text-stone-800 text-[15px] font-semibold mt-0.5">{contactDetails.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(contactDetails.email, 'email')}
                  className="p-2.5 bg-white hover:bg-stone-900 hover:text-white rounded-lg border border-stone-200 cursor-pointer transition-all text-stone-500 shadow-sm"
                  title="复制邮箱地址"
                >
                  {copiedText === 'email' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* WeChat channel */}
              <div className="group flex items-center justify-between p-4 bg-stone-50 hover:bg-stone-100/50 rounded-xl border border-stone-200/50 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center border border-stone-200">
                    <MessageSquare className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-mono tracking-widest text-stone-400">微信客服渠道</p>
                    <p className="text-stone-800 text-[15px] font-semibold mt-0.5">{contactDetails.wechat}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(contactDetails.wechat, 'wechat')}
                  className="p-2.5 bg-white hover:bg-stone-900 hover:text-white rounded-lg border border-stone-200 cursor-pointer transition-all text-stone-500 shadow-sm"
                  title="复制微信号码"
                >
                  {copiedText === 'wechat' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone channel */}
              <div className="group flex items-center justify-between p-4 bg-stone-50 hover:bg-stone-100/50 rounded-xl border border-stone-200/50 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center border border-stone-200">
                    <Phone className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-mono tracking-widest text-stone-400">移动服务电话</p>
                    <p className="text-stone-800 text-[15px] font-semibold mt-0.5">{contactDetails.phone}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(contactDetails.phone, 'phone')}
                  className="p-2.5 bg-white hover:bg-stone-900 hover:text-white rounded-lg border border-stone-200 cursor-pointer transition-all text-stone-500 shadow-sm"
                  title="复制联系电话"
                >
                  {copiedText === 'phone' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

            </div>

            {/* Simulated QR codes placeholder matching PDF precisely */}
            <div className="grid grid-cols-2 gap-6 bg-stone-50/50 border border-stone-200/30 p-6 rounded-2xl">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-white border border-stone-200 rounded-lg flex items-center justify-center p-2 relative shadow-sm">
                  {/* Elegant geometric QR placeholder */}
                  <svg viewBox="0 0 100 100" className="w-full h-full text-stone-800">
                    <rect x="5" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="3" />
                    <rect x="70" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="3" />
                    <rect x="5" y="70" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="3" />
                    <rect x="12" y="12" width="11" height="11" fill="currentColor" />
                    <rect x="77" y="12" width="11" height="11" fill="currentColor" />
                    <rect x="12" y="77" width="11" height="11" fill="currentColor" />
                    {/* Random patterns */}
                    <path d="M 40 10 L 40 30 M 50 15 L 60 15 M 45 45 L 55 45 M 10 45 L 30 45 M 70 45 L 90 45 M 45 70 L 45 90 M 75 75 L 85 85" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="text-[10px] font-mono tracking-widest text-stone-400 mt-3 uppercase">添加微信好友</span>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-white border border-stone-200 rounded-lg flex items-center justify-center p-2 relative shadow-sm">
                  {/* Elegant vector for Xiaohongshu / portfolio logo placeholder */}
                  <div className="flex flex-col items-center justify-center h-full">
                    <span className="text-[14px] font-sans font-bold text-stone-800">小红书</span>
                    <span className="text-[9px] font-mono tracking-widest text-stone-400 mt-0.5">RED BOOK</span>
                    <Sparkles className="w-4 h-4 text-amber-600 mt-2 animate-pulse" />
                  </div>
                </div>
                <span className="text-[10px] font-mono tracking-widest text-stone-400 mt-3 uppercase">搜索小红书：张骏钰莹</span>
              </div>
            </div>

            {/* Social channels bottom layout */}
            <div className="flex items-center gap-4 text-xs font-mono tracking-widest text-stone-400 uppercase">
              <span>Behance</span>
              <span>•</span>
              <span>Zcool (站酷)</span>
              <span>•</span>
              <span>GIC Gemologist Association</span>
            </div>

            {/* Global notification toast inside view */}
            {copiedText && (
              <div className="fixed bottom-8 left-8 z-50 bg-stone-900 text-white text-xs font-mono tracking-wider uppercase px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-slideUp">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>已成功复制 {copiedText === 'email' ? '邮箱' : copiedText === 'wechat' ? '微信' : '手机号'} 到剪贴板</span>
              </div>
            )}

          </div>

        </div>

        {/* Right Half: Immersive Crimson Art Banner matching Page 23 exactly */}
        <div className="lg:col-span-6 bg-[#4A1616] relative flex flex-col justify-center items-center py-20 px-8 border-l border-stone-900 overflow-hidden shadow-inner">
          
          {/* Subtle oriental screen pattern overlay in dark crimson */}
          <div className="absolute inset-0 bg-[radial-gradient(#5C1D1D_2px,transparent_2px)] [background-size:24px_24px] opacity-60" />
          
          {/* Floating Gold Sparkle Dust */}
          <div className="absolute top-1/4 left-1/3 w-1.5 h-1.5 bg-amber-200/45 rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-amber-100/35 rounded-full animate-ping duration-[3s]" />
          
          <div className="relative z-10 w-full max-w-[460px] flex flex-col items-center text-center space-y-8">
            
            {/* The signature centerpiece: Warring States crescent golden pendant */}
            <div className="w-full aspect-square max-w-[340px] relative bg-transparent flex items-center justify-center">
              <JewelryIllustration id="yimy_huang" className="w-full h-full object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)]" />
            </div>

            {/* Poetry typography matching page 23 precisely */}
            <div className="space-y-3 pt-6 border-t border-amber-500/20 w-full">
              <p className="text-[12px] tracking-[0.4em] font-sans text-amber-200/80 uppercase font-medium">
                DREAMING OF THE PAST • 忆梦春秋
              </p>
              <h3 className="text-xl md:text-2xl font-serif text-amber-100 tracking-wider">
                古法纹饰錾金再现，云纹舒卷，兽面威仪。
              </h3>
              <p className="text-xs text-amber-200/40 tracking-widest font-mono">
                ALL DESIGNS COPYRIGHTED BY JUNYUYING ZHANG.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
