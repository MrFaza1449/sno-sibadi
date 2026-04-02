import { Link } from "react-router";
import { Header } from "../components/Header";
import { Calendar, Award, FileText, BookOpen, ArrowRight } from "lucide-react";
import svgPaths from "../../imports/svg-cct3z3oe22";
import { useState } from "react";
import { useNavigate } from "react-router";

export function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Background Blending Effect */}
      <div className="absolute h-[806.206px] left-[-144px] top-[3px] w-[1652.675px] pointer-events-none opacity-30">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1656.17 806.206">
          <g filter="url(#filter0_f_1_2133)">
            <path d={svgPaths.p27f85480} stroke="#5D67B9" />
            <path d={svgPaths.p26cc9500} stroke="#5D67B9" />
            <path d={svgPaths.p3b7e1380} stroke="#5D67B9" />
            <path d={svgPaths.pb2467e0} stroke="#5D67B9" />
            <path d={svgPaths.p3a179080} stroke="#5D67B9" />
            <path d={svgPaths.p1e0b2800} stroke="#5D67B9" />
            <path d={svgPaths.p2704ac80} stroke="#5D67B9" />
            <path d={svgPaths.p16a69580} stroke="#5D67B9" />
            <path d={svgPaths.p27df2500} stroke="#5D67B9" />
            <path d={svgPaths.p26a04900} stroke="#5D67B9" />
            <path d={svgPaths.p3fe3a1e0} stroke="#5D67B9" />
            <path d={svgPaths.p15c6d00} stroke="#5D67B9" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="692.757" id="filter0_f_1_2133" width="1620.16" x="36.011" y="12.0465">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_1_2133" stdDeviation="1.5" />
            </filter>
          </defs>
        </svg>
      </div>

      <Header />

      {/* Hero Section */}
      <div className="pt-[200px] pb-12 px-[100px] max-w-[1440px] mx-auto">
        <h1 className="font-['Montserrat:Bold',sans-serif] font-bold text-[48px] text-[#0c1246] tracking-[-1.5px] leading-tight mb-6">
          Добро пожаловать в Студенческое<br />Научное Общество СибАДИ
        </h1>
        <p className="font-['Montserrat:Medium',sans-serif] text-[20px] text-[#373737] tracking-[-0.8px] leading-relaxed mb-12 max-w-[700px]">
          Платформа для развития научной деятельности студентов, участия в мероприятиях, получения грантов и доступа к базе знаний
        </p>
        
        <div className="flex gap-6">
          <Link
            to="/events"
            className="bg-white h-[58px] rounded-[10px] w-[325px] flex items-center justify-between px-8 hover:shadow-lg transition-shadow group"
          >
            <span className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[20px] text-[#0c1246] tracking-[-0.8px]">
              Смотреть мероприятия
            </span>
            <ArrowRight className="size-7 text-[#0c1246] group-hover:translate-x-1 transition-transform" strokeWidth={2} />
          </Link>
          
          <Link
            to="/grants"
            className="border-2 border-white h-[58px] rounded-[10px] w-[265px] flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <span className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[20px] text-[#0c1246] tracking-[-0.8px]">
              Просмотреть гранты
            </span>
          </Link>
        </div>
      </div>

      {/* Search Section */}
      <div className="px-[100px] max-w-[1440px] mx-auto mb-20">
        <div className="bg-white border border-[#0c1246] rounded-[20px] p-8">
          <form className="flex gap-4" onSubmit={handleSearch}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по мероприятиям, новостям, грантам..."
              className="flex-1 bg-[#efefef] h-[46px] rounded-[10px] px-6 font-['Montserrat:Regular',sans-serif] text-[15px] text-[#868686] outline-none focus:ring-2 focus:ring-[#0c1246]"
            />
            <button 
              type="submit"
              className="bg-[#0c1246] h-[46px] rounded-[10px] px-12 font-['Montserrat:Bold',sans-serif] font-bold text-[20px] text-white hover:bg-[#1a2566] transition-colors"
            >
              Искать
            </button>
          </form>
        </div>
      </div>

      {/* Quick Access Cards */}
      <div className="px-[100px] max-w-[1440px] mx-auto mb-32">
        <div className="grid grid-cols-4 gap-8">
          {/* Calendar */}
          <Link to="/events" className="border border-[#c7c7c7] rounded-[10px] p-8 hover:shadow-lg transition-all group">
            <div className="bg-[#9cd1ff] rounded-[10px] size-[59px] mb-6 flex items-center justify-center">
              <Calendar className="size-[35px] text-[#0086FB]" strokeWidth={2.5} />
            </div>
            <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[15px] text-[#0c1246] tracking-[-0.6px] mb-3">
              Календарь мероприятий
            </h3>
            <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-black leading-[1.27] tracking-[-0.52px]">
              Просматривайте и регистрируйтесь на предстоящие конференции, семинары и лекции
            </p>
          </Link>

          {/* Applications */}
          <Link to="/grants" className="border border-[#c7c7c7] rounded-[10px] p-8 hover:shadow-lg transition-all group">
            <div className="bg-[#caffd5] rounded-[10px] size-[59px] mb-6 flex items-center justify-center">
              <Award className="size-[35px] text-[#0B9E2B]" strokeWidth={2.5} />
            </div>
            <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[15px] text-[#0c1246] tracking-[-0.6px] mb-3">
              Подать заявку
            </h3>
            <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-black leading-[1.27] tracking-[-0.52px]">
              Подавайте заявку на гранты и участвуйте в научных конкурсах
            </p>
          </Link>

          {/* Grants */}
          <Link to="/grants" className="border border-[#c7c7c7] rounded-[10px] p-8 hover:shadow-lg transition-all group">
            <div className="bg-[#e4caff] rounded-[10px] size-[59px] mb-6 flex items-center justify-center">
              <FileText className="size-[35px] text-[#6F2BB4]" strokeWidth={2.5} />
            </div>
            <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[15px] text-[#0c1246] tracking-[-0.6px] mb-3">
              Активные гранты
            </h3>
            <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-black leading-[1.27] tracking-[-0.52px]">
              Просмотр возможных способов финансирования
            </p>
          </Link>

          {/* Knowledge Base */}
          <Link to="/knowledge" className="border border-[#c7c7c7] rounded-[10px] p-8 hover:shadow-lg transition-all group">
            <div className="bg-[#ffe4ca] rounded-[10px] size-[59px] mb-6 flex items-center justify-center">
              <BookOpen className="size-[35px] text-[#CB7621]" strokeWidth={2.5} />
            </div>
            <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[15px] text-[#0c1246] tracking-[-0.6px] mb-3">
              Базы знаний
            </h3>
            <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-black leading-[1.27] tracking-[-0.52px]">
              Доступ к научным публикациям, документам и лучшим практикам
            </p>
          </Link>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-gradient-to-r from-[#0c1246] to-[#5D67B9] py-20 px-[100px]">
        <div className="max-w-[1440px] mx-auto text-center">
          <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[36px] text-white tracking-[-1px] mb-6">
            Присоединяйтесь к научному сообществу
          </h2>
          <p className="font-['Montserrat:Regular',sans-serif] text-[18px] text-white/90 mb-8">
            Развивайте свои исследовательские навыки, участвуйте в проектах и получайте поддержку
          </p>
          <Link
            to="/login"
            className="inline-block bg-white text-[#0c1246] font-['Montserrat:Bold',sans-serif] font-bold text-[20px] px-12 py-4 rounded-[10px] hover:shadow-2xl transition-shadow"
          >
            Начать сейчас
          </Link>
        </div>
      </div>
    </div>
  );
}