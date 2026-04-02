import { Header } from "../components/Header";
import { Clock, DollarSign, FileText, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";
import { ApplicationForm } from "../components/ApplicationForm";

const grants = [
  {
    id: 1,
    title: "Грант УМНИК",
    description: "Поддержка инновационных проектов молодых исследователей",
    amount: "500 000 руб.",
    deadline: "1 ноября 2025 года",
    category: "Молодые ученые",
    requirements: "До 30 лет, инновационный проект"
  },
  {
    id: 2,
    title: "Премия за научные инновации",
    description: "Конкурсный грант для прорывных исследовательских проектов",
    amount: "1 000 000 руб.",
    deadline: "15 ноября 2025 года",
    category: "Исследования",
    requirements: "Проект с прикладным значением"
  },
  {
    id: 3,
    title: "Стипендия Президента РФ",
    description: "Для студентов и аспирантов, ведущих перспективные исследования",
    amount: "22 800 руб./мес.",
    deadline: "30 октября 2025 года",
    category: "Стипендия",
    requirements: "Высокие академические достижения"
  },
  {
    id: 4,
    title: "Грант РНФ для студентов",
    description: "Финансирование фундаментальных и прикладных исследований",
    amount: "До 3 000 000 руб.",
    deadline: "20 декабря 2025 года",
    category: "Фундаментальная наука",
    requirements: "Научный руководитель с ученой степенью"
  },
  {
    id: 5,
    title: "Конкурс инновационных проектов",
    description: "Поддержка стартапов в научно-технической сфере",
    amount: "750 000 руб.",
    deadline: "10 января 2026 года",
    category: "Стартапы",
    requirements: "Готовый прототип или MVP"
  },
  {
    id: 6,
    title: "Грант на международное сотрудничество",
    description: "Финансирование совместных проектов с зарубежными партнерами",
    amount: "До 5 000 000 руб.",
    deadline: "1 марта 2026 года",
    category: "Международное",
    requirements: "Соглашение с иностранным вузом"
  },
  {
    id: 7,
    title: "Молодежный научный конкурс",
    description: "Ежегодный конкурс для студентов бакалавриата и магистратуры",
    amount: "300 000 руб.",
    deadline: "15 апреля 2026 года",
    category: "Студенческие проекты",
    requirements: "Очная форма обучения"
  },
  {
    id: 8,
    title: "Грант на публикацию",
    description: "Финансирование публикаций в высокорейтинговых журналах",
    amount: "150 000 руб.",
    deadline: "Круглый год",
    category: "Публикации",
    requirements: "Принятая к публикации статья"
  },
  {
    id: 9,
    title: "Грант на участие в конференциях",
    description: "Оплата участия в международных научных мероприятиях",
    amount: "200 000 руб.",
    deadline: "Круглый год",
    category: "Конференции",
    requirements: "Принятый доклад или постер"
  }
];

export function Grants() {
  const [isApplicationFormOpen, setIsApplicationFormOpen] = useState(false);
  const [selectedGrant, setSelectedGrant] = useState("");
  const [activeTab, setActiveTab] = useState("Все");

  const handleApplyClick = (grantTitle: string) => {
    setSelectedGrant(grantTitle);
    setIsApplicationFormOpen(true);
  };

  const filteredGrants = activeTab === "Все" 
    ? grants 
    : grants.filter(grant => grant.category === activeTab);

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Header />
      
      <ApplicationForm 
        isOpen={isApplicationFormOpen} 
        onClose={() => setIsApplicationFormOpen(false)}
        grantTitle={selectedGrant}
      />
      
      <div className="pt-[150px] pb-20 px-[100px] max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-['Montserrat:Bold',sans-serif] font-bold text-[42px] text-[#0c1246] tracking-[-1.2px] mb-3">
              Активные конкурсы и гранты
            </h1>
            <p className="font-['Montserrat:Regular',sans-serif] text-[18px] text-[#373737] tracking-[-0.7px]">
              Финансирование для ваших научных проектов и исследований
            </p>
          </div>
          <Link
            to="/"
            className="flex items-center gap-2 font-['Montserrat:SemiBold',sans-serif] font-semibold text-[18px] text-[#5D67B9] hover:gap-3 transition-all"
          >
            Смотреть все
            <ArrowRight className="size-6" strokeWidth={2} />
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          {["Все", "Молодые ученые", "Исследования", "Стипендия", "Стартапы", "Международное"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-[10px] font-['Montserrat:Medium',sans-serif] text-[15px] whitespace-nowrap transition-colors ${
                tab === activeTab
                  ? "bg-[#0c1246] text-white"
                  : "border border-[#c7c7c7] text-[#0c1246] hover:border-[#0c1246]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grants Grid */}
        <div className="grid grid-cols-3 gap-8">
          {filteredGrants.map((grant) => (
            <div key={grant.id} className="bg-white border border-[#868686] rounded-[20px] p-8 hover:shadow-2xl transition-all">
              <div className="mb-4">
                <span className="inline-block bg-[#e4caff] text-[#6F2BB4] rounded-[10px] px-4 py-1 font-['Montserrat:Medium',sans-serif] text-[12px] tracking-[-0.48px]">
                  {grant.category}
                </span>
              </div>

              <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[17px] text-[#0c1246] tracking-[-0.68px] mb-3">
                {grant.title}
              </h3>

              <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#373737] tracking-[-0.52px] leading-[1.4] mb-4">
                {grant.description}
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex items-start gap-2">
                  <DollarSign className="size-4 text-[#0c1246] mt-0.5 flex-shrink-0" strokeWidth={2} />
                  <div>
                    <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#373737] tracking-[-0.52px]">
                      Сумма финансирования
                    </p>
                    <p className="font-['Montserrat:Medium',sans-serif] text-[13px] text-black tracking-[-0.52px]">
                      {grant.amount}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Clock className="size-4 text-[#c7c7c7] mt-0.5 flex-shrink-0" strokeWidth={2} />
                  <div>
                    <p className="font-['Montserrat:Medium',sans-serif] text-[15px] text-[#c7c7c7] tracking-[-0.6px]">
                      Срок подачи: {grant.deadline}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <FileText className="size-4 text-[#868686] mt-0.5 flex-shrink-0" strokeWidth={2} />
                  <p className="font-['Montserrat:Regular',sans-serif] text-[12px] text-[#868686] tracking-[-0.48px]">
                    {grant.requirements}
                  </p>
                </div>
              </div>

              <button
                className="w-full bg-[#0c1246] h-[46px] rounded-[10px] font-['Montserrat:Bold',sans-serif] font-bold text-[20px] text-white tracking-[-0.8px] hover:bg-[#1a2566] transition-colors"
                onClick={() => handleApplyClick(grant.title)}
              >
                Подать заявку
              </button>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-16 bg-gradient-to-r from-[#0c1246] to-[#5D67B9] rounded-[20px] p-12 text-white">
          <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[32px] tracking-[-1px] mb-4">
            Нужна помощь с заявкой?
          </h2>
          <p className="font-['Montserrat:Regular',sans-serif] text-[18px] mb-6 max-w-[800px]">
            Наша команда экспертов готова помочь вам подготовить конкурентоспособную заявку. Мы предоставляем консультации по структуре, содержанию и оформлению документов.
          </p>
          <div className="flex gap-4">
            <Link
              to="/contacts"
              className="bg-white text-[#0c1246] font-['Montserrat:Bold',sans-serif] font-bold text-[18px] px-8 py-3 rounded-[10px] hover:shadow-2xl transition-shadow"
            >
              Связаться с нами
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
