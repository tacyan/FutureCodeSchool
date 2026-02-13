import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Check, Plus, MessageCircle, Code, Briefcase, Zap } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 lg:pt-32 lg:pb-32 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-slate-100 text-xs font-semibold tracking-wide text-slate-600 mb-8 uppercase border border-slate-200">
            Premium Coding Bootcamp
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 tracking-tight leading-[1.1] mb-8">
            未来を、<br className="md:hidden" />コードで描く
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-12 leading-relaxed font-medium">
            未経験から世界で通用するエンジニアへ。<br />
            実践的なカリキュラムと現役プロのメンタリングで、<br className="hidden md:inline"/>あなたのキャリアを加速させます。
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
            <Link to="/booking" className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-bold rounded-lg shadow-neon hover:bg-primary-hover transition-all flex items-center justify-center gap-2 group">
              <span>無料カウンセリング</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="w-full sm:w-auto px-8 py-4 border-2 border-slate-200 text-slate-900 font-bold rounded-lg hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2 bg-white">
              <FileText size={18} />
              <span>資料ダウンロード</span>
            </button>
          </div>
          <div className="mt-16 text-xs text-slate-400 font-medium tracking-widest uppercase">
            卒業生の主な就職先
          </div>
          
          {/* Logos */}
          <div className="mt-8 grid grid-cols-3 md:grid-cols-6 gap-8 items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             {['Google', 'Mercari', 'LINE', 'CyberAgent', 'SoftBank', 'Rakuten'].map((company) => (
               <div key={company} className="flex justify-center items-center font-bold text-xl text-slate-800">
                 {company}
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Learning Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">学習プロセス</h2>
            <p className="text-slate-600">わずか3ステップで、あなたのエンジニアライフが始まります。</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-slate-200 to-transparent z-0"></div>
            
            {[
              { id: '01', title: 'カウンセリング', desc: '専任のキャリアアドバイザーが、あなたの目標や適性をヒアリングし、最適な学習プランを提案します。' },
              { id: '02', title: '入学選考・手続き', desc: '簡単な適性検査と面談を行います。プログラミングの経験は問いません。意欲を重視します。' },
              { id: '03', title: '学習スタート', desc: 'オンライン教材とメンターサポートで学習開始。最短3ヶ月でプロレベルのスキル習得を目指します。' }
            ].map((step) => (
              <div key={step.id} className="relative z-10 group">
                <div className="w-24 h-24 mx-auto bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                  <span className="text-4xl font-black text-primary/20 group-hover:text-primary transition-colors">{step.id}</span>
                </div>
                <h3 className="text-xl font-bold text-center text-slate-900 mb-2">{step.title}</h3>
                <p className="text-center text-slate-500 text-sm leading-relaxed px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Preview */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/3">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 sticky top-32">
                実践重視の<br />カリキュラム
              </h2>
              <p className="text-slate-600 mb-8 sticky top-52">
                基礎から応用、そしてチーム開発まで。現場で即戦力となるための24週間。
              </p>
              <Link to="/courses" className="sticky top-72 inline-flex items-center text-primary font-bold hover:underline">
                詳細を見る <ArrowRight size={16} className="ml-1"/>
              </Link>
            </div>
            <div className="md:w-2/3 relative">
              <div className="absolute left-8 md:left-8 top-4 bottom-4 w-px bg-slate-200"></div>
              
              <div className="relative pl-24 pb-16">
                <div className="absolute left-6 w-4 h-4 rounded-full bg-primary border-4 border-white top-1 z-10 shadow-md"></div>
                <span className="absolute left-0 top-0 text-xs font-bold text-slate-400 font-mono">01-02</span>
                <h3 className="text-xl font-bold text-slate-900 mb-3">プログラミング基礎 & フロントエンド</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  HTML5, CSS3, JavaScript (ES6+) の基礎を徹底的に学習。レスポンシブデザインとモダンなUI構築の基本をマスターします。
                </p>
                <div className="flex gap-2 flex-wrap">
                  {['HTML/CSS', 'JavaScript', 'Git'].map(tag => (
                    <span key={tag} className="px-2 py-1 bg-white border border-slate-200 text-slate-600 text-xs rounded font-medium">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="relative pl-24 pb-16">
                <div className="absolute left-6 w-4 h-4 rounded-full bg-white border-4 border-slate-300 top-1 z-10 shadow-sm"></div>
                <span className="absolute left-0 top-0 text-xs font-bold text-slate-400 font-mono">03-04</span>
                <h3 className="text-xl font-bold text-slate-900 mb-3">バックエンド & データベース</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  サーバーサイド言語とデータベースの設計・操作を学習。API開発の基礎から認証システムの実装まで行います。
                </p>
                <div className="flex gap-2 flex-wrap">
                  {['Node.js', 'SQL', 'Python'].map(tag => (
                    <span key={tag} className="px-2 py-1 bg-white border border-slate-200 text-slate-600 text-xs rounded font-medium">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="relative pl-24">
                <div className="absolute left-6 w-4 h-4 rounded-full bg-white border-4 border-slate-300 top-1 z-10 shadow-sm"></div>
                <span className="absolute left-0 top-0 text-xs font-bold text-slate-400 font-mono">05-06</span>
                <h3 className="text-xl font-bold text-slate-900 mb-3">実践チーム開発 & デプロイ</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  アジャイル開発手法を用いたチーム開発。クラウドインフラ(AWS)へのデプロイとCI/CDパイプラインの構築を経験します。
                </p>
                <div className="flex gap-2 flex-wrap">
                  {['React', 'AWS', 'Docker'].map(tag => (
                    <span key={tag} className="px-2 py-1 bg-white border border-slate-200 text-slate-600 text-xs rounded font-medium">{tag}</span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-white" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">受講プラン</h2>
            <p className="text-slate-600">あなたのライフスタイルに合わせた3つのプラン</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Lite */}
            <div className="p-8 rounded-xl border border-slate-200 bg-slate-50 hover:border-slate-300 transition-colors">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Lite</h3>
              <p className="text-slate-500 text-sm mb-6">自分のペースで学習したい方に</p>
              <div className="flex items-end mb-6">
                <span className="text-3xl font-bold text-slate-900">¥19,800</span>
                <span className="text-slate-500 ml-2 mb-1">/月</span>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-slate-600">
                <li className="flex items-center gap-2"><Check size={18} className="text-green-500"/> 全カリキュラム閲覧可能</li>
                <li className="flex items-center gap-2"><Check size={18} className="text-green-500"/> コミュニティ参加権</li>
                <li className="flex items-center gap-2 opacity-50"><XIcon size={18}/> メンタリングサポート</li>
                <li className="flex items-center gap-2 opacity-50"><XIcon size={18}/> 転職支援</li>
              </ul>
              <button className="block w-full py-3 text-center rounded-lg border border-slate-300 font-bold hover:bg-white transition-colors">申し込む</button>
            </div>

            {/* Standard */}
            <div className="relative p-8 rounded-xl border-2 border-primary bg-white shadow-2xl scale-105 z-10">
              <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-md">人気</div>
              <h3 className="text-xl font-bold text-primary mb-2">Standard</h3>
              <p className="text-slate-500 text-sm mb-6">最短でエンジニア転職を目指す方に</p>
              <div className="flex items-end mb-6">
                <span className="text-4xl font-bold text-slate-900">¥59,800</span>
                <span className="text-slate-500 ml-2 mb-1">/月</span>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-slate-700 font-medium">
                <li className="flex items-center gap-2"><Check size={18} className="text-primary"/> 全カリキュラム閲覧可能</li>
                <li className="flex items-center gap-2"><Check size={18} className="text-primary"/> コミュニティ参加権</li>
                <li className="flex items-center gap-2"><Check size={18} className="text-primary"/> 週1回のメンタリング</li>
                <li className="flex items-center gap-2"><Check size={18} className="text-primary"/> チャットサポート(24h)</li>
                <li className="flex items-center gap-2"><Check size={18} className="text-primary"/> 転職支援ベーシック</li>
              </ul>
              <Link to="/booking" className="block w-full py-3 text-center rounded-lg bg-primary text-white font-bold hover:bg-primary-hover shadow-lg shadow-primary/25 transition-all">無料カウンセリング</Link>
            </div>

            {/* Pro */}
            <div className="p-8 rounded-xl border border-slate-200 bg-slate-50 hover:border-slate-300 transition-colors">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Pro</h3>
              <p className="text-slate-500 text-sm mb-6">フルコミットで確実に結果を出す</p>
              <div className="flex items-end mb-6">
                <span className="text-3xl font-bold text-slate-900">¥98,000</span>
                <span className="text-slate-500 ml-2 mb-1">/月</span>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-slate-600">
                <li className="flex items-center gap-2"><Check size={18} className="text-green-500"/> 全カリキュラム閲覧可能</li>
                <li className="flex items-center gap-2"><Check size={18} className="text-green-500"/> 週3回の集中メンタリング</li>
                <li className="flex items-center gap-2"><Check size={18} className="text-green-500"/> コードレビュー無制限</li>
                <li className="flex items-center gap-2"><Check size={18} className="text-green-500"/> 転職保証付き</li>
              </ul>
              <button className="block w-full py-3 text-center rounded-lg border border-slate-300 font-bold hover:bg-white transition-colors">申し込む</button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-slate-900 border-t border-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            あなたの可能性を、<br />ここから広げよう。
          </h2>
          <p className="text-lg text-slate-400 mb-10">
            プログラミングは現代の魔法です。<br />
            まずは無料カウンセリングで、あなたの未来について話しましょう。
          </p>
          <div className="flex justify-center">
            <Link to="/booking" className="px-10 py-5 bg-accent text-white font-bold text-lg rounded-lg shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:bg-opacity-90 transition-all">
              無料カウンセリングに申し込む
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

// Helper for X icon
const XIcon = ({size}: {size: number}) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export default LandingPage;