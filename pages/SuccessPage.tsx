import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Mail, MessageCircle, Code, Home, ExternalLink, ArrowRight } from 'lucide-react';

const SuccessPage: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 relative overflow-hidden bg-slate-50 py-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      
      <div className="max-w-xl w-full text-center space-y-12 relative z-10">
        <div className="flex justify-center mb-8">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-tr from-purple-500 to-primary rounded-full blur opacity-60 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl">
              <CheckCircle size={48} className="text-primary" />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            お申し込み<br className="md:hidden" />ありがとうございました
          </h1>
          <p className="text-slate-500 text-lg max-w-md mx-auto leading-relaxed">
            お申し込みを受け付けました。<br/>これからのプログラミング学習の旅をサポートできることを楽しみにしています。
          </p>
        </div>

        <div className="text-left bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-6 border-b border-slate-100 pb-3">Next Steps / 次のステップ</h2>
          <ul className="space-y-8">
            <li className="flex items-start gap-4 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                <Mail size={24} />
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-slate-900 text-lg">メールを確認する</h3>
                <p className="text-sm text-slate-500 mt-1 mb-3">ログイン情報と初期設定ガイドをお送りしました。迷惑メールフォルダもご確認ください。</p>
                <a href="#" className="inline-flex items-center text-sm font-bold text-primary hover:text-primary-hover transition-colors group/link">
                  メールボックスを開く <ExternalLink size={14} className="ml-1 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                <MessageCircle size={24} />
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-slate-900 text-lg">Slackに参加する</h3>
                <p className="text-sm text-slate-500 mt-1 mb-3">招待リンクからコミュニティに参加して自己紹介しましょう。メンターや同期が待っています。</p>
                <a href="#" className="inline-flex items-center text-sm font-bold text-primary hover:text-primary-hover transition-colors group/link">
                  Slackワークスペースに参加 <ArrowRight size={14} className="ml-1 transition-transform group-hover/link:translate-x-1" />
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                <Code size={24} />
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-slate-900 text-lg">事前学習を開始</h3>
                <p className="text-sm text-slate-500 mt-1 mb-3">ダッシュボードにアクセスして準備モジュールを始めましょう。環境構築の手順もこちらです。</p>
                <Link to="/courses" className="inline-flex items-center text-sm font-bold text-primary hover:text-primary-hover transition-colors group/link">
                  学習ダッシュボードへ移動 <ArrowRight size={14} className="ml-1 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </li>
          </ul>
        </div>

        <div>
          <Link to="/" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-slate-900 hover:bg-slate-800 transition-all rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1">
            <Home size={18} className="mr-2"/> ホームに戻る
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;