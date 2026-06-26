import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: '首页', id: 'home' },
    { label: '商业作品', id: 'portfolio' },
    { label: '艺术与概念', id: 'concepts' },
    { label: '关于我', id: 'about' },
    { label: '与我联系', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md border-stone-200/60 py-4 shadow-sm'
          : 'bg-white/10 backdrop-blur-sm border-transparent py-6'
      }`}
    >
      <div className="max-w-[1700px] mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex flex-col items-start text-left cursor-pointer group"
        >
          <span className="text-xl font-bold tracking-[0.25em] text-stone-900 font-sans transition-all duration-300 group-hover:text-amber-700">
            JUNYUYING.Z
          </span>
          <span className="text-[9px] tracking-[0.4em] text-stone-500 uppercase mt-0.5">
            Jewelry Design
          </span>
        </button>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-12">
          {navItems.slice(0, 4).map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-[14px] font-medium tracking-widest cursor-pointer relative py-2 transition-colors duration-300 ${
                currentView === item.id
                  ? 'text-stone-900'
                  : 'text-stone-500 hover:text-stone-950'
              }`}
            >
              {item.label}
              {currentView === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-amber-600/80 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Contact Button */}
        <div className="hidden md:block">
          <button
            onClick={() => handleNavClick('contact')}
            className={`flex items-center gap-1.5 px-6 py-2.5 text-[12px] uppercase font-semibold tracking-widest rounded-full transition-all duration-500 cursor-pointer ${
              currentView === 'contact'
                ? 'bg-stone-900 text-white shadow-md'
                : 'bg-stone-100 hover:bg-stone-900 hover:text-white text-stone-800'
            }`}
          >
            与我联系
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-stone-800 focus:outline-none p-1"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden fixed top-[72px] left-0 w-full h-[calc(100vh-72px)] bg-white/95 backdrop-blur-lg z-40 flex flex-col justify-between py-12 px-8 border-t border-stone-100 animate-fadeIn">
          <div className="flex flex-col space-y-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left text-2xl font-medium tracking-widest cursor-pointer py-2 ${
                  currentView === item.id
                    ? 'text-amber-800 border-l-2 border-amber-700 pl-4 font-semibold'
                    : 'text-stone-600 pl-4'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="border-t border-stone-200/60 pt-8 flex flex-col space-y-4">
            <p className="text-stone-500 text-xs tracking-wider uppercase font-mono">
              张骏钰莹 • JUNYUYING ZHANG
            </p>
            <div className="text-stone-400 text-sm font-sans space-y-1">
              <p>Email: 879708557@qq.com</p>
              <p>Phone: 15623315952</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
