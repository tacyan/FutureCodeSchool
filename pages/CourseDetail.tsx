import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Clock, BarChart, Users, CheckCircle, ArrowRight, Download, PlayCircle } from 'lucide-react';

const CourseDetail: React.FC = () => {
  const { id } = useParams();

  // In a real app, fetch course data based on ID. 
  // We'll use static content for the demo matching the "Full Stack Web Development" screenshot.

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Hero */}
      <section className="relative pt-12 pb-16 overflow-hidden bg-white border-b border-slate-100">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary/5 blur-3xl opacity-50 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-accent/5 blur-3xl opacity-50 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-2/3">
              <div className="inline-flex items-center px-3 py-1 rounded-full border border-purple-200 bg-purple-50 text-purple-700 text-xs font-bold uppercase tracking-wider mb-6">
                <span className="w-2 h-2 rounded-full bg-purple-500 mr-2 animate-pulse"></span>
                Premium Masterclass
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
                フルスタック<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Web開発マスター</span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 max-w-2xl leading-relaxed">
                React、Node.js、システム設計を極める。トップ企業のシニアエンジニアによる1対1のメンタリングで、本番レベルのアプリケーション構築スキルを習得します。
              </p>
              
              <div className="flex flex-wrap gap-6 mb-8 text-sm font-medium text-slate-500">
                <div className="flex items-center gap-2"><Clock size={20} className="text-primary"/> 期間: 12週間</div>
                <div className="flex items-center gap-2"><BarChart size={20} className="text-primary"/> レベル: 上級</div>
                <div className="flex items-center gap-2"><Users size={20} className="text-primary"/> コホート制</div>
                <div className="flex items-center gap-2"><CheckCircle size={20} className="text-primary"/> 修了証あり</div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <button className="flex items-center gap-2 bg-slate-900 text-white hover:bg-slate-800 font-bold py-4 px-8 rounded-xl transition-all shadow-xl hover:-translate-y-1">
                  <Download size={20} /> カリキュラムをダウンロード
                </button>
                <div className="flex items-center -space-x-3 pl-4">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                       <img src={`https://i.pravatar.cc/150?img=${i+10}`} alt="Student" />
                     </div>
                   ))}
                   <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">+2k</div>
                   <span className="ml-4 text-sm font-medium text-slate-600">2,000名以上の卒業生</span>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/3 hidden lg:block">
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 border border-slate-200 bg-white group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5"></div>
                <img src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=800" alt="Coding" className="object-cover w-full h-full opacity-90 group-hover:scale-105 transition-transform duration-700"/>
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 backdrop-blur rounded-xl border border-slate-200 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-primary uppercase">次回コホート</span>
                    <span className="text-xs font-mono text-slate-500">あと4日で開始</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-1.5 mb-2">
                    <div className="bg-primary h-1.5 rounded-full" style={{width: '85%'}}></div>
                  </div>
                  <div className="text-xs text-slate-500">定員の85%が埋まっています</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="border-y border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100">
            {[
              { val: '94%', label: '就職率' },
              { val: '450万', label: '平均年収アップ額' },
              { val: '1:1', label: 'メンタリング' },
              { val: '50社+', label: '提携企業' },
            ].map((stat, i) => (
              <div key={i} className={`text-center md:text-left ${i > 0 ? 'pl-8' : ''}`}>
                <div className="text-3xl font-extrabold text-slate-900">{stat.val}</div>
                <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Roadmap */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-wide text-primary uppercase mb-2">ロードマップ</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">未経験からシニアエンジニアへ</h3>
          </div>
          
          <div className="relative">
             <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-200 md:left-1/2"></div>
             
             {[
               {
                 title: 'フェーズ 1: 基礎固め',
                 desc: 'Webの構成要素をマスターします。HTML5、CSS3、モダンJavaScript (ES6+)、そしてGitワークフローを学びます。',
                 items: ['セマンティックHTML & CSS Grid/Flexbox', 'JavaScript: クロージャ、Promise、Async/Await', 'コマンドライン & Gitマスター'],
                 color: 'bg-primary'
               },
               {
                 title: 'フェーズ 2: Reactエコシステム',
                 desc: 'フロントエンドエンジニアリングを深く掘り下げます。React 18、状態管理、フック、そしてNext.js。',
                 items: ['React Hooks & カスタムフック', 'Redux Toolkit & Context API', 'Next.jsによるSSR (サーバーサイドレンダリング)'],
                 color: 'bg-purple-500'
               },
               {
                 title: 'フェーズ 3: バックエンド & DevOps',
                 desc: 'スケーラブルなAPIを構築します。Node.js、Express、PostgreSQL、Redis、そしてAWSへのデプロイ。',
                 items: ['RESTful API & GraphQL', 'データベース設計 (SQL & NoSQL)', 'CI/CDパイプライン & Docker'],
                 color: 'bg-slate-900'
               }
             ].map((phase, idx) => (
               <div key={idx} className="relative mb-12">
                 <div className={`md:flex items-center justify-between group ${idx % 2 === 1 ? 'flex-row-reverse' : ''}`}>
                   <div className={`hidden md:block md:w-[45%] ${idx % 2 === 1 ? 'text-left pl-8' : 'text-right pr-8'}`}>
                     <h4 className="text-xl font-bold text-slate-900 mb-2">{phase.title}</h4>
                     <p className="text-slate-500 text-sm">{phase.desc}</p>
                   </div>
                   
                   <div className={`absolute left-8 md:left-1/2 -ml-3 w-6 h-6 rounded-full border-4 border-white ${phase.color} shadow-lg z-10`}></div>
                   
                   <div className={`ml-16 md:ml-0 md:w-[45%] ${idx % 2 === 1 ? 'md:pr-8' : 'md:pl-8'}`}>
                     <div className="md:hidden mb-2">
                       <h4 className="text-xl font-bold text-slate-900">{phase.title}</h4>
                       <p className="text-slate-500 text-sm mb-4">{phase.desc}</p>
                     </div>
                     <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-colors">
                       <ul className="space-y-3">
                         {phase.items.map((item, i) => (
                           <li key={i} className="flex items-center text-sm text-slate-700">
                             <CheckCircle size={16} className={`mr-2 ${phase.color.replace('bg-', 'text-')}`}/>
                             {item}
                           </li>
                         ))}
                       </ul>
                     </div>
                   </div>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full z-40 p-4">
        <div className="max-w-5xl mx-auto bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
            <div>
              <div className="text-xs text-slate-500 font-medium uppercase tracking-wide">合計金額</div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-900">¥149,800</span>
                <span className="text-sm text-slate-400 line-through">¥298,000</span>
              </div>
            </div>
            <div className="hidden sm:block h-10 w-px bg-slate-200 mx-4"></div>
            <div className="hidden sm:block">
              <div className="text-xs text-purple-600 font-bold uppercase tracking-wide flex items-center gap-1">
                <Clock size={12}/> キャンペーン終了まで
              </div>
              <div className="font-mono text-slate-700 font-medium">04 : 12 : 33</div>
            </div>
          </div>
          <div className="w-full md:w-auto flex gap-3">
            <Link to="/booking" className="flex-1 md:flex-none py-3 px-6 rounded-lg text-slate-700 font-medium hover:bg-slate-100 transition-colors text-center">
              無料相談
            </Link>
            <Link to="/booking" className="flex-1 md:flex-none bg-primary hover:bg-primary-hover text-white font-bold py-3 px-8 rounded-lg shadow-lg shadow-primary/30 transition-all text-center">
              今すぐ申し込む
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;