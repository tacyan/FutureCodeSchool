import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Instagram, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-bold tracking-tighter text-white mb-4 block">
              CODE.JP
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              世界を変えるエンジニアを育成する、<br />
              プレミアムプログラミングスクール。
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-slate-200">サービス</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/courses" className="hover:text-primary transition-colors">カリキュラム</Link></li>
              <li><Link to="/#pricing" className="hover:text-primary transition-colors">料金プラン</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">就職実績</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">法人研修</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-slate-200">サポート</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/#faq" className="hover:text-primary transition-colors">よくある質問</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">お問い合わせ</a></li>
              <li><Link to="/booking" className="hover:text-primary transition-colors">無料カウンセリング</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-slate-200">会社情報</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-primary transition-colors">会社概要</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">プライバシーポリシー</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">利用規約</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© 2024 CODE.JP Inc. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;