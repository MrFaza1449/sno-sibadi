import { Header } from "../components/Header";
import { BookOpen, FileText, Video, Download, Search, X } from "lucide-react";
import { useState } from "react";

const categories = [
  {
    id: 1,
    title: "Научные статьи",
    icon: FileText,
    count: 1250,
    color: "bg-[#9cd1ff]",
    textColor: "text-[#0086FB]"
  },
  {
    id: 2,
    title: "Методические материалы",
    icon: BookOpen,
    count: 340,
    color: "bg-[#caffd5]",
    textColor: "text-[#0B9E2B]"
  },
  {
    id: 3,
    title: "Видеолекции",
    icon: Video,
    count: 180,
    color: "bg-[#e4caff]",
    textColor: "text-[#6F2BB4]"
  },
  {
    id: 4,
    title: "Диссертации",
    icon: Download,
    count: 95,
    color: "bg-[#ffe4ca]",
    textColor: "text-[#CB7621]"
  }
];

const resources = [
  {
    id: 1,
    title: "Методы машинного обучения в анализе транспортных потоков",
    author: "Иванов А.В.",
    category: "Научная статья",
    year: "2024",
    views: 1523,
    downloads: 342
  },
  {
    id: 2,
    title: "Руководство по написанию научной статьи для журналов ВАК",
    author: "Петрова Е.С.",
    category: "Методические материалы",
    year: "2024",
    views: 3245,
    downloads: 892
  },
  {
    id: 3,
    title: "Инновационные технологии в дорожном строительстве",
    author: "Сидоров П.К.",
    category: "Научная статья",
    year: "2025",
    views: 987,
    downloads: 234
  },
  {
    id: 4,
    title: "Основы научной коммуникации и презентации результатов",
    author: "Козлова М.А.",
    category: "Видеолекция",
    year: "2024",
    views: 2156,
    downloads: 0
  },
  {
    id: 5,
    title: "Оптимизация логистических систем с использованием ИИ",
    author: "Морозов Д.И.",
    category: "Диссертация",
    year: "2023",
    views: 765,
    downloads: 123
  },
  {
    id: 6,
    title: "Методика проведения эксперимента в технических науках",
    author: "Соколова Н.В.",
    category: "Методические материалы",
    year: "2024",
    views: 1890,
    downloads: 567
  }
];

export function Knowledge() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("Новые");
  const [showPopup, setShowPopup] = useState(false);

  const handleDevFeatureClick = () => {
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 3000);
  };

  const getSortedResources = () => {
    let result = [...resources];
    if (activeFilter === "Новые") {
      result.sort((a, b) => parseInt(b.year) - parseInt(a.year));
    } else if (activeFilter === "Популярные") {
      result.sort((a, b) => b.views - a.views);
    } else if (activeFilter === "Рекомендуемые") {
      result.sort((a, b) => b.downloads - a.downloads);
    }
    
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(r => 
        r.title.toLowerCase().includes(q) || 
        r.author.toLowerCase().includes(q)
      );
    }
    return result;
  };

  const sortedResources = getSortedResources();

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Header />
      
      <div className="pt-[150px] pb-20 px-[100px] max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-['Montserrat:Bold',sans-serif] font-bold text-[42px] text-[#0c1246] tracking-[-1.2px] mb-3">
            База знаний
          </h1>
          <p className="font-['Montserrat:Regular',sans-serif] text-[18px] text-[#373737] tracking-[-0.7px]">
            Доступ к научным публикациям, документам и лучшим практикам
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-[15px] p-6 shadow-sm mb-12">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-[#868686]" strokeWidth={2} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск по названию, автору, ключевым словам..."
                className="w-full bg-[#efefef] h-[50px] rounded-[10px] pl-12 pr-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
              />
            </div>
            <button className="bg-[#0c1246] h-[50px] rounded-[10px] px-10 font-['Montserrat:Bold',sans-serif] font-bold text-[18px] text-white hover:bg-[#1a2566] transition-colors">
              Найти
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-4 gap-6 mb-16">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={handleDevFeatureClick}
                className="bg-white rounded-[15px] p-6 text-left hover:shadow-xl transition-all group"
              >
                <div className={`${category.color} rounded-[10px] size-[60px] mb-4 flex items-center justify-center`}>
                  <Icon className={`size-[32px] ${category.textColor}`} strokeWidth={2} />
                </div>
                <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#0c1246] tracking-[-0.64px] mb-2">
                  {category.title}
                </h3>
                <p className="font-['Montserrat:Medium',sans-serif] text-[14px] text-[#868686] tracking-[-0.56px]">
                  {category.count} материалов
                </p>
              </button>
            );
          })}
        </div>

        {/* Popular Resources */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[28px] text-[#0c1246] tracking-[-0.9px]">
              Популярные материалы
            </h2>
            <div className="flex gap-3">
              {["Новые", "Популярные", "Рекомендуемые"].map(filter => (
                <button 
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-[8px] font-['Montserrat:Medium',sans-serif] text-[14px] transition-colors ${
                    activeFilter === filter 
                      ? "bg-[#0c1246] text-white" 
                      : "border border-[#c7c7c7] text-[#0c1246] hover:border-[#0c1246]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {sortedResources.map((resource) => (
              <div
                key={resource.id}
                className="bg-white rounded-[15px] p-6 hover:shadow-lg transition-all flex items-center justify-between group"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="inline-block bg-[#efefef] text-[#0c1246] rounded-[6px] px-3 py-1 font-['Montserrat:Medium',sans-serif] text-[12px]">
                      {resource.category}
                    </span>
                    <span className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#868686]">
                      {resource.year}
                    </span>
                  </div>
                  <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[18px] text-[#0c1246] tracking-[-0.72px] mb-2 group-hover:text-[#5D67B9] transition-colors">
                    {resource.title}
                  </h3>
                  <p className="font-['Montserrat:Regular',sans-serif] text-[14px] text-[#868686] tracking-[-0.56px]">
                    Автор: {resource.author}
                  </p>
                </div>

                <div className="flex items-center gap-8 text-[#868686]">
                  <div className="text-center">
                    <p className="font-['Montserrat:Medium',sans-serif] text-[16px] text-[#0c1246]">
                      {resource.views}
                    </p>
                    <p className="font-['Montserrat:Regular',sans-serif] text-[12px]">просмотров</p>
                  </div>
                  {resource.downloads > 0 && (
                    <div className="text-center">
                      <p className="font-['Montserrat:Medium',sans-serif] text-[16px] text-[#0c1246]">
                        {resource.downloads}
                      </p>
                      <p className="font-['Montserrat:Regular',sans-serif] text-[12px]">скачиваний</p>
                    </div>
                  )}
                  <button className="bg-[#0c1246] h-[40px] rounded-[8px] px-6 font-['Montserrat:SemiBold',sans-serif] font-semibold text-[14px] text-white hover:bg-[#1a2566] transition-colors flex items-center gap-2">
                    <Download className="size-4" strokeWidth={2} />
                    Открыть
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          
        </div>

        {/* Dev Feature Popup */}
        {showPopup && (
          <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-[#0c1246] text-white px-8 py-4 rounded-[12px] shadow-2xl z-50 flex items-center gap-4 animate-in fade-in slide-in-from-bottom-5">
            <p className="font-['Montserrat:Medium',sans-serif] text-[15px]">
              Ведется разработка, приносим наши извинения - Ведущий разработчик Кобзий Н.В
            </p>
            <button onClick={() => setShowPopup(false)} className="text-white/70 hover:text-white transition-colors">
              <X className="size-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
