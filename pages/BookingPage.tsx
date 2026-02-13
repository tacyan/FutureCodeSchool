import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ChevronLeft, ChevronRight, Clock, User, Mail, MessageSquare, ArrowRight, Info } from 'lucide-react';

const BookingPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<number | null>(10);
  const [selectedTime, setSelectedTime] = useState<string>('13:00');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      navigate('/success');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-8 pb-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4 border border-primary/20">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            残り枠わずか
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-3 tracking-tight">
            無料カウンセリング予約
          </h1>
          <p className="text-lg text-slate-500 font-medium">
            エンジニアへの第一歩を踏み出しましょう。<br className="hidden md:inline"/> 今すぐ無料セッションを予約してください。
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Calendar */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100 h-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2 text-slate-900">
                  <Calendar className="text-primary" /> 日程選択
                </h2>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500"><ChevronLeft size={20}/></button>
                  <span className="font-bold text-lg py-1 px-3">2023年 10月</span>
                  <button className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500"><ChevronRight size={20}/></button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                 {['月','火','水','木','金','土','日'].map((d, i) => (
                   <div key={d} className={`text-xs font-semibold py-2 ${i >= 5 ? 'text-primary' : 'text-slate-400'}`}>{d}</div>
                 ))}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {[...Array(3)].map((_, i) => <div key={`empty-${i}`} className="h-10"></div>)}
                {[...Array(15)].map((_, i) => {
                  const day = i + 1;
                  const isActive = day === selectedDate;
                  const isDisabled = day === 13;
                  return (
                    <button
                      key={day}
                      disabled={isDisabled}
                      onClick={() => !isDisabled && setSelectedDate(day)}
                      className={`h-10 w-10 mx-auto rounded-lg flex flex-col items-center justify-center text-sm font-medium transition-all
                        ${isActive ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105' : 'text-slate-700 hover:bg-slate-50 border border-transparent hover:border-primary/30'}
                        ${isDisabled ? 'text-slate-300 cursor-not-allowed line-through' : ''}
                      `}
                    >
                      {day}
                    </button>
                  )
                })}
              </div>

              <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <div className="flex items-start gap-3">
                  <Info size={16} className="text-primary mt-1 flex-shrink-0" />
                  <p className="text-xs text-slate-500 leading-relaxed">
                    土日は予約が埋まりやすいです。<br/>お早めにご予約ください。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Time & Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
               <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-900">
                 <Clock className="text-primary" /> 時間選択 <span className="text-sm font-normal text-slate-400 ml-2">10月{selectedDate}日</span>
               </h2>
               <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                 {['10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00', '20:30'].map(time => {
                   const isActive = time === selectedTime;
                   const isDisabled = time === '14:30';
                   return (
                     <button
                       key={time}
                       disabled={isDisabled}
                       onClick={() => setSelectedTime(time)}
                       className={`w-full py-2 px-4 rounded-lg text-sm font-semibold transition-all border
                         ${isActive ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' : 'bg-white text-slate-600 border-slate-200 hover:border-primary hover:text-primary'}
                         ${isDisabled ? 'opacity-50 cursor-not-allowed bg-slate-50 text-slate-400 line-through' : ''}
                       `}
                     >
                       {time}
                     </button>
                   )
                 })}
               </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100 relative overflow-hidden">
               <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
               <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-900 relative z-10">
                 <User className="text-primary" /> お客様情報
               </h2>
               <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="block text-sm font-medium text-slate-700">お名前 <span className="text-primary">*</span></label>
                     <input required type="text" className="w-full rounded-lg border-slate-300 focus:border-primary focus:ring-primary shadow-sm" placeholder="山田 太郎" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                   </div>
                   <div className="space-y-2">
                     <label className="block text-sm font-medium text-slate-700">メールアドレス <span className="text-primary">*</span></label>
                     <input required type="email" className="w-full rounded-lg border-slate-300 focus:border-primary focus:ring-primary shadow-sm" placeholder="you@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                   </div>
                 </div>
                 <div className="space-y-2">
                   <label className="block text-sm font-medium text-slate-700">目標・相談内容 <span className="text-primary">*</span></label>
                   <select required className="w-full rounded-lg border-slate-300 focus:border-primary focus:ring-primary shadow-sm" value={formData.topic} onChange={e => setFormData({...formData, topic: e.target.value})}>
                     <option value="" disabled>選択してください</option>
                     <option value="beginner">プログラミング未経験で相談したい</option>
                     <option value="career">エンジニア転職について聞きたい</option>
                     <option value="upskill">スキルアップについて</option>
                   </select>
                 </div>
                 <div className="pt-4 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
                   <p className="text-sm text-slate-500">確認メールが送信されます。</p>
                   <button type="submit" className="w-full md:w-auto bg-primary hover:bg-primary-hover text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                     予約を確定する <ArrowRight size={18} />
                   </button>
                 </div>
               </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;