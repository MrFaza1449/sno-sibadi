import { Header } from "../components/Header";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const events = [
  {
    id: 1,
    title: "Конференция по ИИ и машинному обучению 2025",
    date: "15 октября 2025 года",
    type: "Конференция",
    format: "Гибрид",
    location: "Главный корпус СибАДИ",
    participants: "150+",
    image: "https://images.unsplash.com/photo-1761223976241-e9068813774b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwcHJlc2VudGF0aW9uJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzI4OTg3NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Международная конференция, посвященная последним достижениям в области искусственного интеллекта и машинного обучения"
  },
  {
    id: 2,
    title: "Научная весна 2025: Инновации в транспорте",
    date: "22 марта 2025 года",
    type: "Семинар",
    format: "Очно",
    location: "Аудитория 305",
    participants: "80+",
    image: "https://images.unsplash.com/photo-1612277107663-a65c0f67be64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjByZXNlYXJjaHxlbnwxfHx8fDE3NzI4OTg3NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Презентация студенческих проектов в области транспортных технологий и умной мобильности"
  },
  {
    id: 3,
    title: "Мастер-класс: Методология научных исследований",
    date: "5 апреля 2025 года",
    type: "Мастер-класс",
    format: "Онлайн",
    location: "Zoom",
    participants: "200+",
    image: "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2UlMjB0ZWFtfGVufDF8fHx8MTc3MjgwNDg1MXww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Практический мастер-класс по планированию и проведению научных исследований"
  },
  {
    id: 4,
    title: "Форум молодых ученых СибАДИ",
    date: "12 мая 2025 года",
    type: "Форум",
    format: "Гибрид",
    location: "Конференц-зал",
    participants: "300+",
    image: "https://images.unsplash.com/photo-1631599143419-ea8539ed4fbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzcyODAzNTkzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Ежегодный форум для обмена опытом и презентации научных достижений студентов"
  },
  {
    id: 5,
    title: "Хакатон: Цифровизация образования",
    date: "20 июня 2025 года",
    type: "Хакатон",
    format: "Очно",
    location: "IT-лаборатория",
    participants: "100+",
    image: "https://images.unsplash.com/photo-1575467678971-7cd5c2937dc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwaW5ub3ZhdGlvbiUyMGdyYW50fGVufDF8fHx8MTc3Mjg5ODc2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "48-часовой хакатон по разработке инновационных решений для образовательной сферы"
  },
  {
    id: 6,
    title: "Летняя научная школа 2025",
    date: "15 июля 2025 года",
    type: "Школа",
    format: "Очно",
    location: "Учебный корпус",
    participants: "60+",
    image: "https://images.unsplash.com/photo-1641204899528-e28fc426708d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2FkZW1pYyUyMGxpYnJhcnklMjBib29rc3xlbnwxfHx8fDE3NzI4NDYwMTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Интенсивный курс научных методов и практик для начинающих исследователей"
  }
];

export function Events() {
  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Header />
      
      <div className="pt-[150px] pb-20 px-[100px] max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-['Montserrat:Bold',sans-serif] font-bold text-[42px] text-[#0c1246] tracking-[-1.2px] mb-3">
              Предстоящие мероприятия
            </h1>
            <p className="font-['Montserrat:Regular',sans-serif] text-[18px] text-[#373737] tracking-[-0.7px]">
              Участвуйте в научных конференциях, семинарах и мастер-классах
            </p>
          </div>
          <Link
            to="/"
            className="flex items-center gap-2 font-['Montserrat:SemiBold',sans-serif] font-semibold text-[18px] text-[#5D67B9] hover:gap-3 transition-all"
          >
            Полный календарь
            <ArrowRight className="size-6" strokeWidth={2} />
          </Link>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event.id} className="bg-white rounded-[20px] overflow-hidden hover:shadow-2xl transition-all group">
              <div className="h-[223px] bg-[#d9d9d9] overflow-hidden relative">
                <ImageWithFallback
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="p-8">
                <div className="flex gap-2 mb-4">
                  <span className="bg-[#0c1246] rounded-[10px] px-4 py-1 font-['Montserrat:Medium',sans-serif] text-[13px] text-white tracking-[-0.52px]">
                    {event.type}
                  </span>
                  <span className="border border-[#0c1246] rounded-[10px] px-4 py-1 font-['Montserrat:Medium',sans-serif] text-[13px] text-[#0c1246] tracking-[-0.52px]">
                    {event.format}
                  </span>
                </div>

                <h3 className="font-['Montserrat:Medium',sans-serif] font-medium text-[17px] text-[#0c1246] tracking-[-0.68px] mb-4 leading-tight min-h-[50px]">
                  {event.title}
                </h3>

                <div className="flex items-center gap-2 text-[#c7c7c7] mb-3">
                  <Calendar className="size-5" strokeWidth={2} />
                  <span className="font-['Montserrat:Medium',sans-serif] text-[15px] tracking-[-0.6px]">
                    {event.date}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[#c7c7c7] mb-3">
                  <MapPin className="size-5" strokeWidth={2} />
                  <span className="font-['Montserrat:Medium',sans-serif] text-[15px] tracking-[-0.6px]">
                    {event.location}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[#c7c7c7] mb-6">
                  <Users className="size-5" strokeWidth={2} />
                  <span className="font-['Montserrat:Medium',sans-serif] text-[15px] tracking-[-0.6px]">
                    {event.participants} участников
                  </span>
                </div>

                <button className="w-full bg-[#0c1246] h-[46px] rounded-[10px] font-['Montserrat:Bold',sans-serif] font-bold text-[20px] text-white tracking-[-0.8px] hover:bg-[#1a2566] transition-colors">
                  Регистрация
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="border-2 border-[#0c1246] rounded-[10px] px-12 py-4 font-['Montserrat:SemiBold',sans-serif] font-semibold text-[18px] text-[#0c1246] hover:bg-[#0c1246] hover:text-white transition-colors">
            Показать больше мероприятий
          </button>
        </div>
      </div>
    </div>
  );
}
