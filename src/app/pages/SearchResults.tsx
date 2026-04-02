import { Header } from "../components/Header";
import { useSearchParams, Link } from "react-router";
import { Search, Calendar, Award, FileText, Newspaper } from "lucide-react";
import { useMemo, useState } from "react";

// All searchable data
const allEvents = [
  { id: 1, title: "Конференция по ИИ и машинному обучению 2025", date: "15 окт 2025", type: "Конференция", tags: ["ИИ", "машинное обучение", "технологии"] },
  { id: 2, title: "Научная весна 2025: Инновации в транспорте", date: "22 марта 2025", type: "Семинар", tags: ["транспорт", "инновации"] },
  { id: 3, title: "Мастер-класс: Методология научных исследований", date: "5 апр 2025", type: "Мастер-класс", tags: ["методология", "исследования", "наука"] },
  { id: 4, title: "Форум молодых ученых СибАДИ", date: "12 мая 2025", type: "Форум", tags: ["молодые ученые", "форум"] },
  { id: 5, title: "Хакатон: Цифровизация образования", date: "20 июня 2025", type: "Хакатон", tags: ["хакатон", "цифровизация", "образование"] },
  { id: 6, title: "Летняя научная школа 2025", date: "15 июля 2025", type: "Школа", tags: ["школа", "обучение", "лето"] }
];

const allGrants = [
  { id: 1, title: "Грант УМНИК", amount: "500 000 руб.", deadline: "1 ноября 2025", tags: ["умник", "молодые", "инновации"] },
  { id: 2, title: "Премия за научные инновации", amount: "1 000 000 руб.", deadline: "15 ноября 2025", tags: ["премия", "инновации", "наука"] },
  { id: 3, title: "Стипендия Президента РФ", amount: "22 800 руб./мес.", deadline: "30 октября 2025", tags: ["стипендия", "президент"] },
  { id: 4, title: "Грант РНФ для студентов", amount: "До 3 000 000 руб.", deadline: "20 декабря 2025", tags: ["рнф", "студенты", "исследования"] },
  { id: 5, title: "Конкурс инновационных проектов", amount: "750 000 руб.", deadline: "10 января 2026", tags: ["конкурс", "проекты", "инновации"] }
];

const allKnowledge = [
  { id: 1, title: "Методы машинного обучения в анализе транспортных потоков", author: "Иванов А.В.", tags: ["машинное обучение", "транспорт", "анализ"] },
  { id: 2, title: "Руководство по написанию научной статьи для журналов ВАК", author: "Петрова Е.С.", tags: ["вак", "статья", "публикация"] },
  { id: 3, title: "Инновационные технологии в дорожном строительстве", author: "Сидоров П.К.", tags: ["технологии", "строительство", "дороги"] },
  { id: 4, title: "Основы научной коммуникации и презентации результатов", author: "Козлова М.А.", tags: ["коммуникация", "презентация", "наука"] }
];

const allNews = [
  { id: 1, title: "СНО СибАДИ получило грант на развитие научной инфраструктуры", date: "5 марта 2025", tags: ["грант", "инфраструктура", "развитие"] },
  { id: 2, title: "Студенты СибАДИ победили в международном хакатоне", date: "2 марта 2025", tags: ["победа", "хакатон", "международный"] },
  { id: 3, title: "Объявлен набор на летнюю научную школу", date: "28 февраля 2025", tags: ["набор", "школа", "лето"] },
  { id: 4, title: "Открыта новая лаборатория искусственного интеллекта", date: "25 февраля 2025", tags: ["лаборатория", "ИИ", "открытие"] }
];

export function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [activeFilter, setActiveFilter] = useState("Все");

  // Filter function
  const searchInText = (text: string, searchQuery: string) => {
    return text.toLowerCase().includes(searchQuery.toLowerCase());
  };

  // Search results
  const results = useMemo(() => {
    if (!query.trim()) {
      return { events: [], grants: [], knowledge: [], news: [] };
    }

    const events = allEvents.filter(item => 
      searchInText(item.title, query) || 
      searchInText(item.type, query) ||
      item.tags.some(tag => searchInText(tag, query))
    );

    const grants = allGrants.filter(item =>
      searchInText(item.title, query) ||
      item.tags.some(tag => searchInText(tag, query))
    );

    const knowledge = allKnowledge.filter(item =>
      searchInText(item.title, query) ||
      searchInText(item.author, query) ||
      item.tags.some(tag => searchInText(tag, query))
    );

    const news = allNews.filter(item =>
      searchInText(item.title, query) ||
      item.tags.some(tag => searchInText(tag, query))
    );

    return { events, grants, knowledge, news };
  }, [query]);

  const totalResults = results.events.length + results.grants.length + results.knowledge.length + results.news.length;

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Header />
      
      <div className="pt-[150px] pb-20 px-[100px] max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-['Montserrat:Bold',sans-serif] font-bold text-[42px] text-[#0c1246] tracking-[-1.2px] mb-3">
            Результаты поиска
          </h1>
          <p className="font-['Montserrat:Regular',sans-serif] text-[18px] text-[#373737] tracking-[-0.7px]">
            Найдено {totalResults} результатов по запросу: <span className="font-semibold">"{query}"</span>
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-[15px] p-6 shadow-sm mb-12">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-[#868686]" strokeWidth={2} />
              <input
                type="text"
                defaultValue={query}
                placeholder="Поиск по мероприятиям, новостям, грантам..."
                className="w-full bg-[#efefef] h-[50px] rounded-[10px] pl-12 pr-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
              />
            </div>
            <button className="bg-[#0c1246] h-[50px] rounded-[10px] px-10 font-['Montserrat:Bold',sans-serif] font-bold text-[18px] text-white hover:bg-[#1a2566] transition-colors">
              Искать
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-8">
          {["Все", "Мероприятия", "Гранты", "База знаний", "Новости"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-[8px] font-['Montserrat:Medium',sans-serif] text-[14px] whitespace-nowrap transition-colors ${
                activeFilter === filter
                  ? "bg-[#0c1246] text-white"
                  : "bg-white border border-[#c7c7c7] text-[#0c1246] hover:border-[#0c1246]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Events Results */}
        {(activeFilter === "Все" || activeFilter === "Мероприятия") && results.events.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <Calendar className="size-6 text-[#0c1246]" strokeWidth={2} />
              <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[28px] text-[#0c1246] tracking-[-0.9px]">
                Мероприятия ({results.events.length})
              </h2>
            </div>
            <div className="space-y-4">
              {results.events.map((event) => (
                <Link
                  key={event.id}
                  to="/events"
                  className="block bg-white rounded-[15px] p-6 hover:shadow-lg transition-all group"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[20px] text-[#0c1246] tracking-[-0.8px] mb-2 group-hover:text-[#5D67B9] transition-colors">
                        {event.title}
                      </h3>
                      <div className="flex items-center gap-4">
                        <span className="font-['Montserrat:Medium',sans-serif] text-[14px] text-[#868686]">
                          {event.date}
                        </span>
                        <span className="bg-[#0c1246] text-white rounded-[6px] px-3 py-1 font-['Montserrat:Medium',sans-serif] text-[13px]">
                          {event.type}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Grants Results */}
        {(activeFilter === "Все" || activeFilter === "Гранты") && results.grants.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <Award className="size-6 text-[#0c1246]" strokeWidth={2} />
              <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[28px] text-[#0c1246] tracking-[-0.9px]">
                Гранты и конкурсы ({results.grants.length})
              </h2>
            </div>
            <div className="space-y-4">
              {results.grants.map((grant) => (
                <Link
                  key={grant.id}
                  to="/grants"
                  className="block bg-white rounded-[15px] p-6 hover:shadow-lg transition-all group"
                >
                  <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[20px] text-[#0c1246] tracking-[-0.8px] mb-2 group-hover:text-[#5D67B9] transition-colors">
                    {grant.title}
                  </h3>
                  <div className="flex items-center gap-6">
                    <span className="font-['Montserrat:Medium',sans-serif] text-[14px] text-[#373737]">
                      Финансирование: <strong>{grant.amount}</strong>
                    </span>
                    <span className="font-['Montserrat:Medium',sans-serif] text-[14px] text-[#868686]">
                      Срок подачи: {grant.deadline}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Knowledge Base Results */}
        {(activeFilter === "Все" || activeFilter === "База знаний") && results.knowledge.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <FileText className="size-6 text-[#0c1246]" strokeWidth={2} />
              <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[28px] text-[#0c1246] tracking-[-0.9px]">
                База знаний ({results.knowledge.length})
              </h2>
            </div>
            <div className="space-y-4">
              {results.knowledge.map((item) => (
                <Link
                  key={item.id}
                  to="/knowledge"
                  className="block bg-white rounded-[15px] p-6 hover:shadow-lg transition-all group"
                >
                  <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[20px] text-[#0c1246] tracking-[-0.8px] mb-2 group-hover:text-[#5D67B9] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-['Montserrat:Regular',sans-serif] text-[14px] text-[#868686]">
                    Автор: {item.author}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* News Results */}
        {(activeFilter === "Все" || activeFilter === "Новости") && results.news.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <Newspaper className="size-6 text-[#0c1246]" strokeWidth={2} />
              <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[28px] text-[#0c1246] tracking-[-0.9px]">
                Новости ({results.news.length})
              </h2>
            </div>
            <div className="space-y-4">
              {results.news.map((item) => (
                <Link
                  key={item.id}
                  to="/news"
                  className="block bg-white rounded-[15px] p-6 hover:shadow-lg transition-all group"
                >
                  <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[20px] text-[#0c1246] tracking-[-0.8px] mb-2 group-hover:text-[#5D67B9] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-['Montserrat:Regular',sans-serif] text-[14px] text-[#868686]">
                    {item.date}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {totalResults === 0 && (
          <div className="text-center py-20">
            <Search className="size-20 text-[#c7c7c7] mx-auto mb-6" strokeWidth={1.5} />
            <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[32px] text-[#0c1246] tracking-[-1px] mb-3">
              Ничего не найдено
            </h2>
            <p className="font-['Montserrat:Regular',sans-serif] text-[18px] text-[#868686] mb-8">
              Попробуйте изменить поисковый запрос или используйте другие ключевые слова
            </p>
            <Link
              to="/"
              className="inline-block bg-[#0c1246] text-white font-['Montserrat:Bold',sans-serif] font-bold text-[18px] px-10 py-4 rounded-[10px] hover:bg-[#1a2566] transition-colors"
            >
              Вернуться на главную
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}