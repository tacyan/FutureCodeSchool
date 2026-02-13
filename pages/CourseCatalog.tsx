import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, Clock, CheckCircle, BarChart, ChevronDown } from 'lucide-react';
import { Course } from '../types';

const courses: Course[] = [
  {
    id: 'fullstack-web',
    title: 'フルスタックWeb開発',
    level: 'Beginner',
    duration: '6ヶ月',
    description: 'MERNスタックを習得し、ゼロから動的でレスポンシブなWebアプリケーションを構築。クラウドへのデプロイまで学びます。',
    outcome: 'ポートフォリオ作成',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
    category: 'Web開発',
    technologies: ['React', 'Node.js', 'MongoDB']
  },
  {
    id: 'advanced-react',
    title: 'React応用パターン',
    level: 'Advanced',
    duration: '8週間',
    description: 'フック、コンテキスト、パフォーマンス最適化、大規模アプリ向けのアーキテクチャ設計を深く学びます。',
    outcome: '認定資格',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=600',
    category: 'Web開発',
    technologies: ['React', 'Redux', 'TypeScript']
  },
  {
    id: 'uiux-design',
    title: 'UI/UXデザインシステム',
    level: 'Intermediate',
    duration: '3ヶ月',
    description: 'デザインとコードの架け橋に。包括的なデザインシステムの構築と運用方法を学びます。',
    outcome: 'ケーススタディ',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600',
    category: 'デザイン',
    technologies: ['Figma', 'CSS', 'Storybook']
  },
  {
    id: 'python-data',
    title: 'データサイエンス入門 (Python)',
    level: 'Beginner',
    duration: '4ヶ月',
    description: 'Python、Pandas、Scikit-Learnを使用して、データ分析、可視化、予測モデルの構築を行います。',
    outcome: 'プロジェクト一式',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=600',
    category: 'データサイエンス',
    technologies: ['Python', 'Pandas', 'Jupyter']
  },
  {
    id: 'cloud-aws',
    title: 'クラウドアーキテクチャ (AWS)',
    level: 'Advanced',
    duration: '10週間',
    description: 'AWS上で堅牢かつスケーラブルなシステムを設計。ソリューションアーキテクトアソシエイト試験対策も兼ねています。',
    outcome: '認定資格',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600',
    category: 'データサイエンス', // simplified category
    technologies: ['AWS', 'Docker', 'Kubernetes']
  },
  {
    id: 'flutter-mobile',
    title: 'モバイルアプリ開発 (Flutter)',
    level: 'Intermediate',
    duration: '5ヶ月',
    description: '単一のコードベースから、iOS、Android、Web向けにネイティブコンパイルされたアプリを構築します。',
    outcome: 'アプリリリース',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=600',
    category: 'モバイル',
    technologies: ['Flutter', 'Dart', 'Firebase']
  }
];

const CourseCatalog: React.FC = () => {
  const [filter, setFilter] = useState('すべて');

  const filteredCourses = filter === 'すべて' 
    ? courses 
    : courses.filter(c => c.category === filter);

  const categories = ['すべて', 'Web開発', 'データサイエンス', 'デザイン', 'モバイル'];

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <section className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Curriculum Overview</span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
              未来のスキルを<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">マスターしよう</span>
            </h1>
            <p className="text-xl text-slate-500 max-w-2xl leading-relaxed">
              現代のキャリアに直結する実践的なカリキュラム。<br />
              ゼロから最短で現場レベルへ。
            </p>
          </div>
          
          {/* Filters */}
          <div className="mt-12 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    filter === cat 
                      ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-primary hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Filter size={18} />
              <span>並び替え: <span className="text-slate-900 font-medium cursor-pointer">人気順</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <Link to={`/courses/${course.id}`} key={course.id} className="group flex flex-col h-full bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="h-48 relative overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors z-10"></div>
                <img src={course.image} alt={course.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute bottom-4 left-4 z-20">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wide border ${
                    course.level === 'Beginner' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                    course.level === 'Intermediate' ? 'bg-purple-100 text-purple-700 border-purple-200' :
                    'bg-orange-100 text-orange-700 border-orange-200'
                  }`}>
                    {course.level}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">{course.title}</h3>
                <p className="text-slate-500 text-sm mb-6 flex-grow line-clamp-3 leading-relaxed">
                  {course.description}
                </p>
                <div className="space-y-3 pt-6 border-t border-slate-100 mt-auto">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1"><Clock size={12}/> 期間</span>
                    <span className="font-medium text-slate-900">{course.duration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1"><CheckCircle size={12}/> ゴール</span>
                    <span className="font-medium text-slate-900 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                      {course.outcome}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center">
          <button className="flex items-center gap-2 px-8 py-3 bg-white border border-slate-200 rounded-full hover:border-primary hover:text-primary transition-colors text-sm font-medium shadow-sm">
            <span>もっと見る</span>
            <ChevronDown size={16} />
          </button>
        </div>
      </section>
      
      {/* CTA */}
      <section className="bg-primary relative overflow-hidden mt-12">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">エンジニアへの第一歩を踏み出そう</h2>
            <p className="text-blue-100 max-w-lg">すべてのカリキュラムへのアクセス、メンター制度、キャリア支援があなたを待っています。</p>
          </div>
          <div className="flex-shrink-0">
            <Link to="/booking" className="inline-block bg-white text-primary hover:bg-slate-50 px-8 py-4 rounded font-bold transition-transform hover:scale-105 shadow-xl">
              今すぐ申し込む
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseCatalog;