import { Header } from "../components/Header";
import { Link } from "react-router";
import { Calendar, FileText, Award, BookOpen, Bell, Settings, LogOut, TrendingUp } from "lucide-react";

export function StudentDashboard() {
  const upcomingEvents = [
    { id: 1, title: "Конференция по ИИ", date: "15 окт 2025", status: "Зарегистрирован" },
    { id: 2, title: "Мастер-класс", date: "5 апр 2025", status: "Ожидает регистрации" }
  ];

  const applications = [
    { id: 1, title: "Грант УМНИК", status: "На рассмотрении", date: "1 мар 2025" },
    { id: 2, title: "Конкурс инновационных проектов", status: "Одобрено", date: "15 фев 2025" }
  ];

  const achievements = [
    { id: 1, title: "Участие в 3 конференциях", icon: Calendar },
    { id: 2, title: "2 публикации", icon: FileText },
    { id: 3, title: "1 грант получен", icon: Award }
  ];

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Header />
      
      <div className="pt-[150px] pb-20 px-[100px] max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-['Montserrat:Bold',sans-serif] font-bold text-[42px] text-[#0c1246] tracking-[-1.2px] mb-2">
              Личный кабинет студента
            </h1>
            <p className="font-['Montserrat:Regular',sans-serif] text-[18px] text-[#373737] tracking-[-0.7px]">
              Добро пожаловать, Иван Иванов
            </p>
          </div>
          <div className="flex gap-3">
            <button className="size-[50px] bg-white rounded-[10px] flex items-center justify-center hover:shadow-lg transition-all relative">
              <Bell className="size-6 text-[#0c1246]" strokeWidth={2} />
              <span className="absolute top-1 right-1 size-3 bg-red-500 rounded-full"></span>
            </button>
            <button className="size-[50px] bg-white rounded-[10px] flex items-center justify-center hover:shadow-lg transition-all">
              <Settings className="size-6 text-[#0c1246]" strokeWidth={2} />
            </button>
            <Link
              to="/"
              className="size-[50px] bg-[#0c1246] rounded-[10px] flex items-center justify-center hover:bg-[#1a2566] transition-all"
            >
              <LogOut className="size-6 text-white" strokeWidth={2} />
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-[#9cd1ff] to-[#0086FB] rounded-[15px] p-6 text-white">
            <Calendar className="size-10 mb-3" strokeWidth={2} />
            <p className="font-['Montserrat:Bold',sans-serif] font-bold text-[32px] tracking-[-1px]">3</p>
            <p className="font-['Montserrat:Medium',sans-serif] text-[14px] opacity-90">Мероприятия</p>
          </div>
          <div className="bg-gradient-to-br from-[#caffd5] to-[#0B9E2B] rounded-[15px] p-6 text-white">
            <FileText className="size-10 mb-3" strokeWidth={2} />
            <p className="font-['Montserrat:Bold',sans-serif] font-bold text-[32px] tracking-[-1px]">2</p>
            <p className="font-['Montserrat:Medium',sans-serif] text-[14px] opacity-90">Активные заявки</p>
          </div>
          <div className="bg-gradient-to-br from-[#e4caff] to-[#6F2BB4] rounded-[15px] p-6 text-white">
            <Award className="size-10 mb-3" strokeWidth={2} />
            <p className="font-['Montserrat:Bold',sans-serif] font-bold text-[32px] tracking-[-1px]">1</p>
            <p className="font-['Montserrat:Medium',sans-serif] text-[14px] opacity-90">Грант получен</p>
          </div>
          <div className="bg-gradient-to-br from-[#ffe4ca] to-[#CB7621] rounded-[15px] p-6 text-white">
            <TrendingUp className="size-10 mb-3" strokeWidth={2} />
            <p className="font-['Montserrat:Bold',sans-serif] font-bold text-[32px] tracking-[-1px]">85</p>
            <p className="font-['Montserrat:Medium',sans-serif] text-[14px] opacity-90">Рейтинг</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Upcoming Events */}
          <div className="bg-white rounded-[20px] p-8">
            <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[24px] text-[#0c1246] tracking-[-0.8px] mb-6">
              Предстоящие мероприятия
            </h2>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="border border-[#e0e0e0] rounded-[10px] p-4 hover:shadow-md transition-all">
                  <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#0c1246] mb-2">
                    {event.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#868686]">
                      {event.date}
                    </span>
                    <span className={`font-['Montserrat:Medium',sans-serif] text-[12px] px-3 py-1 rounded-[6px] ${
                      event.status === "Зарегистрирован" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {event.status}
                    </span>
                  </div>
                </div>
              ))}
              <Link
                to="/events"
                className="block text-center font-['Montserrat:SemiBold',sans-serif] font-semibold text-[15px] text-[#5D67B9] hover:underline mt-4"
              >
                Все мероприятия →
              </Link>
            </div>
          </div>

          {/* Applications */}
          <div className="bg-white rounded-[20px] p-8">
            <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[24px] text-[#0c1246] tracking-[-0.8px] mb-6">
              Мои заявки
            </h2>
            <div className="space-y-4">
              {applications.map((app) => (
                <div key={app.id} className="border border-[#e0e0e0] rounded-[10px] p-4 hover:shadow-md transition-all">
                  <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#0c1246] mb-2">
                    {app.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#868686]">
                      {app.date}
                    </span>
                    <span className={`font-['Montserrat:Medium',sans-serif] text-[12px] px-3 py-1 rounded-[6px] ${
                      app.status === "Одобрено" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                    }`}>
                      {app.status}
                    </span>
                  </div>
                </div>
              ))}
              <Link
                to="/grants"
                className="block text-center font-['Montserrat:SemiBold',sans-serif] font-semibold text-[15px] text-[#5D67B9] hover:underline mt-4"
              >
                Подать новую заявку →
              </Link>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-[20px] p-8">
            <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[24px] text-[#0c1246] tracking-[-0.8px] mb-6">
              Достижения
            </h2>
            <div className="space-y-4">
              {achievements.map((achievement) => {
                const Icon = achievement.icon;
                return (
                  <div key={achievement.id} className="flex items-center gap-4 border border-[#e0e0e0] rounded-[10px] p-4">
                    <div className="bg-[#0c1246] rounded-[10px] size-[50px] flex items-center justify-center flex-shrink-0">
                      <Icon className="size-6 text-white" strokeWidth={2} />
                    </div>
                    <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[15px] text-[#0c1246]">
                      {achievement.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-12 grid grid-cols-4 gap-6">
          <Link
            to="/events"
            className="bg-white rounded-[15px] p-6 text-center hover:shadow-xl transition-all group"
          >
            <Calendar className="size-12 text-[#0086FB] mx-auto mb-3 group-hover:scale-110 transition-transform" strokeWidth={2} />
            <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#0c1246]">
              Мероприятия
            </p>
          </Link>
          <Link
            to="/grants"
            className="bg-white rounded-[15px] p-6 text-center hover:shadow-xl transition-all group"
          >
            <Award className="size-12 text-[#0B9E2B] mx-auto mb-3 group-hover:scale-110 transition-transform" strokeWidth={2} />
            <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#0c1246]">
              Гранты
            </p>
          </Link>
          <Link
            to="/knowledge"
            className="bg-white rounded-[15px] p-6 text-center hover:shadow-xl transition-all group"
          >
            <BookOpen className="size-12 text-[#6F2BB4] mx-auto mb-3 group-hover:scale-110 transition-transform" strokeWidth={2} />
            <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#0c1246]">
              База знаний
            </p>
          </Link>
          <Link
            to="/news"
            className="bg-white rounded-[15px] p-6 text-center hover:shadow-xl transition-all group"
          >
            <FileText className="size-12 text-[#CB7621] mx-auto mb-3 group-hover:scale-110 transition-transform" strokeWidth={2} />
            <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#0c1246]">
              Новости
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
