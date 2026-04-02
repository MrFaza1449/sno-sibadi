import { Header } from "../components/Header";
import { Clock, ArrowRight, Tag } from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";

const news = [
  {
    id: 1,
    title: "СНО СибАДИ получило грант на развитие научной инфраструктуры",
    excerpt: "Министерство науки и высшего образования РФ выделило грант в размере 5 миллионов рублей на модернизацию лабораторий и закупку современного оборудования для студенческих научных проектов.",
    date: "5 марта 2025",
    category: "Гранты",
    image: "https://images.unsplash.com/photo-1575467678971-7cd5c2937dc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwaW5ub3ZhdGlvbiUyMGdyYW50fGVufDF8fHx8MTc3Mjg5ODc2N3ww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 2,
    title: "Студенты СибАДИ победили в международном хакатоне",
    excerpt: "Команда из трех студентов факультета информационных технологий заняла первое место в международном хакатоне по разработке решений для умных городов, обойдя более 200 команд из 35 стран.",
    date: "2 марта 2025",
    category: "Достижения",
    image: "https://images.unsplash.com/photo-1761223976241-e9068813774b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwcHJlc2VudGF0aW9uJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzI4OTg3NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 3,
    title: "Объявлен набор на летнюю научную школу",
    excerpt: "С 15 июля по 15 августа 2025 года пройдет интенсивная летняя школа для молодых исследователей. Программа включает мастер-классы, воркшопы и работу над реальными научными проектами.",
    date: "28 февраля 2025",
    category: "Образование",
    image: "https://images.unsplash.com/photo-1641204899528-e28fc426708d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2FkZW1pYyUyMGxpYnJhcnklMjBib29rc3xlbnwxfHx8fDE3NzI4NDYwMTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 4,
    title: "Открыта новая лаборатория искусственного интеллекта",
    excerpt: "В главном корпусе СибАДИ открылась современная лаборатория ИИ, оснащенная высокопроизводительными вычислительными системами. Студенты получат доступ к передовым технологиям машинного обучения.",
    date: "25 февраля 2025",
    category: "Инфраструктура",
    image: "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2UlMjB0ZWFtfGVufDF8fHx8MTc3MjgwNDg1MXww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 5,
    title: "Подписано соглашение о сотрудничестве с немецким университетом",
    excerpt: "СибАДИ и Технический университет Мюнхена договорились о совместных научных проектах и обмене студентами. Первая группа отправится в Германию уже в сентябре 2025 года.",
    date: "20 февраля 2025",
    category: "Партнерство",
    image: "https://images.unsplash.com/photo-1631599143419-ea8539ed4fbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzcyODAzNTkzfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 6,
    title: "Результаты конкурса научных работ студентов",
    excerpt: "Подведены итоги ежегодного конкурса научных работ студентов. Награды получили 15 проектов в различных номинациях. Победители получат дополнительное финансирование для продолжения исследований.",
    date: "15 февраля 2025",
    category: "Конкурсы",
    image: "https://images.unsplash.com/photo-1612277107663-a65c0f67be64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjByZXNlYXJjaHxlbnwxfHx8fDE3NzI4OTg3NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

const categories = ["Все новости", "Гранты", "Достижения", "Образование", "Инфраструктура", "Партнерство", "Конкурсы"];

export function News() {
  const [activeCategory, setActiveCategory] = useState("Все новости");

  const filteredNews = activeCategory === "Все новости" 
    ? news 
    : news.filter(item => item.category === activeCategory);

  const featuredNews = filteredNews[0];
  const regularNews = filteredNews.slice(1);

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Header />
      
      <div className="pt-[150px] pb-20 px-[100px] max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-['Montserrat:Bold',sans-serif] font-bold text-[42px] text-[#0c1246] tracking-[-1.2px] mb-3">
              Новости и объявления
            </h1>
            <p className="font-['Montserrat:Regular',sans-serif] text-[18px] text-[#373737] tracking-[-0.7px]">
              Актуальные события из жизни научного сообщества СибАДИ
            </p>
          </div>
          <Link
            to="/"
            className="flex items-center gap-2 font-['Montserrat:SemiBold',sans-serif] font-semibold text-[18px] text-[#5D67B9] hover:gap-3 transition-all"
          >
            Все новости
            <ArrowRight className="size-6" strokeWidth={2} />
          </Link>
        </div>

        {/* Categories */}
        <div className="flex gap-3 mb-10 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-[8px] font-['Montserrat:Medium',sans-serif] text-[14px] whitespace-nowrap transition-colors ${
                category === activeCategory
                  ? "bg-[#0c1246] text-white"
                  : "bg-white border border-[#c7c7c7] text-[#0c1246] hover:border-[#0c1246]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured News */}
        {featuredNews && (
        <div className="bg-white rounded-[20px] overflow-hidden mb-10 hover:shadow-2xl transition-all group">
          <div className="grid grid-cols-2">
            <div className="h-[400px] overflow-hidden">
              <img
                src={featuredNews.image}
                alt={featuredNews.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-block bg-[#0c1246] text-white rounded-[6px] px-4 py-1 font-['Montserrat:Medium',sans-serif] text-[13px]">
                  {featuredNews.category}
                </span>
                <div className="flex items-center gap-2 text-[#868686]">
                  <Clock className="size-4" strokeWidth={2} />
                  <span className="font-['Montserrat:Regular',sans-serif] text-[13px]">{featuredNews.date}</span>
                </div>
              </div>
              <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[28px] text-[#0c1246] tracking-[-0.9px] mb-4 leading-tight">
                {featuredNews.title}
              </h2>
              <p className="font-['Montserrat:Regular',sans-serif] text-[16px] text-[#373737] tracking-[-0.64px] leading-relaxed mb-6">
                {featuredNews.excerpt}
              </p>
              <button className="self-start flex items-center gap-2 font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#5D67B9] hover:gap-3 transition-all">
                Читать далее
                <ArrowRight className="size-5" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
        )}

        {/* News Grid */}
        {regularNews.length > 0 && (
        <div className="grid grid-cols-3 gap-6">
          {regularNews.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#868686] rounded-[20px] p-6 hover:shadow-2xl transition-all group"
            >
              <div className="flex items-center gap-2 mb-3">
                <Tag className="size-4 text-[#868686]" strokeWidth={2} />
                <span className="font-['Montserrat:Medium',sans-serif] text-[13px] text-[#868686] tracking-[-0.52px]">
                  {item.category}
                </span>
              </div>

              <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[17px] text-[#0c1246] tracking-[-0.68px] mb-3 leading-tight group-hover:text-[#5D67B9] transition-colors">
                {item.title}
              </h3>

              <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#373737] tracking-[-0.52px] leading-[1.5] mb-4">
                {item.excerpt.substring(0, 120)}...
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#c7c7c7]">
                  <Clock className="size-4" strokeWidth={2} />
                  <span className="font-['Montserrat:Medium',sans-serif] text-[13px] tracking-[-0.52px]">
                    {item.date}
                  </span>
                </div>
                <button className="flex items-center gap-1 font-['Montserrat:SemiBold',sans-serif] font-semibold text-[15px] text-[#5D67B9] hover:gap-2 transition-all">
                  Читать
                  <ArrowRight className="size-4" strokeWidth={2} />
                </button>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>
    </div>
  );
}
