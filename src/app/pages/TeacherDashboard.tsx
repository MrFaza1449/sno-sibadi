import { Header } from "../components/Header";
import { Link } from "react-router";
import { Users, FileCheck, Calendar, TrendingUp, Bell, Settings, LogOut, CheckCircle, Clock, XCircle } from "lucide-react";

export function TeacherDashboard() {
  const pendingApplications = [
    { id: 1, student: "Петров А.И.", project: "Грант УМНИК - ИИ в логистике", date: "1 мар 2025" },
    { id: 2, student: "Сидорова М.К.", project: "Конкурс инноваций - Умный транспорт", date: "28 фев 2025" },
    { id: 3, student: "Иванов Д.С.", project: "Стипендия Президента", date: "25 фев 2025" }
  ];

  const myProjects = [
    { id: 1, title: "Оптимизация транспортных потоков", students: 5, status: "Активен" },
    { id: 2, title: "Разработка системы ИИ для дорожной безопасности", students: 3, status: "Активен" },
    { id: 3, title: "Анализ данных в логистике", students: 4, status: "Завершен" }
  ];

  const stats = [
    { label: "Студентов под руководством", value: "12", icon: Users },
    { label: "Активных проектов", value: "5", icon: FileCheck },
    { label: "Заявок на рассмотрении", value: "3", icon: Clock },
    { label: "Публикаций", value: "8", icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Header />
      
      <div className="pt-[150px] pb-20 px-[100px] max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-['Montserrat:Bold',sans-serif] font-bold text-[42px] text-[#0c1246] tracking-[-1.2px] mb-2">
              Личный кабинет преподавателя
            </h1>
            <p className="font-['Montserrat:Regular',sans-serif] text-[18px] text-[#373737] tracking-[-0.7px]">
              Добро пожаловать, Анна Петровна Иванова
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
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-[15px] p-6 hover:shadow-lg transition-all">
                <Icon className="size-10 text-[#0c1246] mb-3" strokeWidth={2} />
                <p className="font-['Montserrat:Bold',sans-serif] font-bold text-[36px] text-[#0c1246] tracking-[-1px]">
                  {stat.value}
                </p>
                <p className="font-['Montserrat:Medium',sans-serif] text-[14px] text-[#868686]">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-8">
          {/* Pending Applications */}
          <div className="bg-white rounded-[20px] p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[24px] text-[#0c1246] tracking-[-0.8px]">
                Заявки на рассмотрение
              </h2>
              <span className="bg-red-100 text-red-700 font-['Montserrat:Bold',sans-serif] font-bold text-[14px] px-3 py-1 rounded-full">
                {pendingApplications.length}
              </span>
            </div>
            <div className="space-y-4">
              {pendingApplications.map((app) => (
                <div key={app.id} className="border border-[#e0e0e0] rounded-[15px] p-5 hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#0c1246] mb-1">
                        {app.student}
                      </h3>
                      <p className="font-['Montserrat:Regular',sans-serif] text-[14px] text-[#373737]">
                        {app.project}
                      </p>
                      <p className="font-['Montserrat:Regular',sans-serif] text-[12px] text-[#868686] mt-1">
                        Подано: {app.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded-[8px] py-2 font-['Montserrat:SemiBold',sans-serif] text-[14px] flex items-center justify-center gap-2 transition-colors">
                      <CheckCircle className="size-4" strokeWidth={2} />
                      Одобрить
                    </button>
                    <button className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-[8px] py-2 font-['Montserrat:SemiBold',sans-serif] text-[14px] flex items-center justify-center gap-2 transition-colors">
                      <XCircle className="size-4" strokeWidth={2} />
                      Отклонить
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* My Projects */}
          <div className="bg-white rounded-[20px] p-8">
            <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[24px] text-[#0c1246] tracking-[-0.8px] mb-6">
              Мои проекты
            </h2>
            <div className="space-y-4">
              {myProjects.map((project) => (
                <div key={project.id} className="border border-[#e0e0e0] rounded-[15px] p-5 hover:shadow-md transition-all">
                  <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#0c1246] mb-3">
                    {project.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="size-4 text-[#868686]" strokeWidth={2} />
                      <span className="font-['Montserrat:Regular',sans-serif] text-[14px] text-[#868686]">
                        {project.students} студентов
                      </span>
                    </div>
                    <span className={`font-['Montserrat:Medium',sans-serif] text-[12px] px-3 py-1 rounded-[6px] ${
                      project.status === "Активен" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>
              ))}
              <button className="w-full border-2 border-[#0c1246] rounded-[10px] py-3 font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#0c1246] hover:bg-[#0c1246] hover:text-white transition-colors">
                + Создать новый проект
              </button>
            </div>
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="mt-8 bg-white rounded-[20px] p-8">
          <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[24px] text-[#0c1246] tracking-[-0.8px] mb-6">
            Предстоящие события
          </h2>
          <div className="grid grid-cols-3 gap-6">
            <div className="border border-[#e0e0e0] rounded-[15px] p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-[#0c1246] rounded-[10px] size-[50px] flex items-center justify-center flex-shrink-0">
                  <Calendar className="size-6 text-white" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#0c1246]">
                    Защита проектов
                  </p>
                  <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#868686]">
                    15 марта 2025
                  </p>
                </div>
              </div>
              <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#373737]">
                Защита 5 студенческих проектов
              </p>
            </div>

            <div className="border border-[#e0e0e0] rounded-[15px] p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-[#5D67B9] rounded-[10px] size-[50px] flex items-center justify-center flex-shrink-0">
                  <Users className="size-6 text-white" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#0c1246]">
                    Научный семинар
                  </p>
                  <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#868686]">
                    22 марта 2025
                  </p>
                </div>
              </div>
              <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#373737]">
                Презентация новых исследований
              </p>
            </div>

            <div className="border border-[#e0e0e0] rounded-[15px] p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-[#0B9E2B] rounded-[10px] size-[50px] flex items-center justify-center flex-shrink-0">
                  <FileCheck className="size-6 text-white" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#0c1246]">
                    Отчет по грантам
                  </p>
                  <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#868686]">
                    30 марта 2025
                  </p>
                </div>
              </div>
              <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#373737]">
                Срок подачи промежуточных отчетов
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-gradient-to-r from-[#0c1246] to-[#5D67B9] rounded-[20px] p-8">
          <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[24px] text-white tracking-[-0.8px] mb-6 text-center">
            Быстрые действия
          </h2>
          <div className="grid grid-cols-4 gap-4">
            <button className="bg-white/20 hover:bg-white/30 rounded-[10px] p-4 text-white text-center transition-colors">
              <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[15px]">
                Создать событие
              </p>
            </button>
            <button className="bg-white/20 hover:bg-white/30 rounded-[10px] p-4 text-white text-center transition-colors">
              <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[15px]">
                Добавить материал
              </p>
            </button>
            <button className="bg-white/20 hover:bg-white/30 rounded-[10px] p-4 text-white text-center transition-colors">
              <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[15px]">
                Отправить объявление
              </p>
            </button>
            <button className="bg-white/20 hover:bg-white/30 rounded-[10px] p-4 text-white text-center transition-colors">
              <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[15px]">
                Просмотр отчетов
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
