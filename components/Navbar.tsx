import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = `fixed w-full z-50 transition-all duration-300 ${
    scrolled || isOpen ? 'bg-white/90 backdrop-blur-md border-b border-slate-200 py-3' : 'bg-transparent py-5'
  }`;

  return (
    <nav className={navClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
              <span className="text-white font-bold text-lg">/</span>
            </div>
            <span className="text-2xl font-bold tracking-tighter text-slate-900">
              CODE<span className="text-primary">.JP</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/courses" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">カリキュラム</Link>
            <Link to="/courses" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">作品紹介</Link>
            <Link to="/#pricing" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">料金プラン</Link>
            <Link to="/#faq" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">よくある質問</Link>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-sm font-medium text-slate-600 hover:text-primary">ログイン</button>
            <Link 
              to="/booking" 
              className="px-5 py-2.5 text-sm font-bold text-white bg-primary rounded-full hover:bg-primary-hover transition-all shadow-lg shadow-primary/20 flex items-center gap-1"
            >
              無料カウンセリング
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 shadow-xl">
          <div className="px-4 pt-4 pb-6 space-y-2">
            <Link to="/courses" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md">カリキュラム</Link>
            <Link to="/courses" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md">作品紹介</Link>
            <Link to="/#pricing" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md">料金プラン</Link>
            <div className="border-t border-slate-100 my-2 pt-2">
              <Link to="/booking" onClick={() => setIsOpen(false)} className="flex items-center justify-between w-full px-4 py-3 text-base font-bold text-white bg-primary rounded-lg mt-4">
                無料カウンセリング
                <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;