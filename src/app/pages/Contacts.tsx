import { Header } from "../components/Header";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

export function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const contacts = [
    {
      icon: Mail,
      title: "Email",
      value: "sno@sibadi.org",
      description: "Ответим в течение 24 часов"
    },
    {
      icon: Phone,
      title: "Телефон",
      value: "+7 (383) 328-01-00",
      description: "Пн-Пт: 9:00 - 18:00"
    },
    {
      icon: MapPin,
      title: "Адрес",
      value: "ул. Мира, 5, Омск, 644080",
      description: "Главный корпус, комната 215"
    },
    {
      icon: Clock,
      title: "Часы работы",
      value: "Пн-Пт: 9:00 - 18:00",
      description: "Суббота: 10:00 - 15:00"
    }
  ];

  const team = [
    {
      name: "Кобзий Никита Владимирович",
      position: "СНО",
      email: "sno@sibadi.org",
      phone: "+7 (383) 328-01-01"
    },
    {
      name: "Кобзий Никита Владимирович",
      position: "СНО",
      email: "sno@sibadi.org",
      phone: "+7 (383) 328-01-02"
    },
    {
      name: "Кобзий Никита Владимирович",
      position: "СНО",
      email: "sno@sibadi.org",
      phone: "+7 (383) 328-01-03"
    },
    {
      name: "Кобзий Никита Владимирович",
      position: "СНО",
      email: "sno@sibadi.org",
      phone: "+7 (383) 328-01-04"
    },
    {
      name: "Кобзий Никита Владимирович",
      position: "СНО",
      email: "sno@sibadi.org",
      phone: "+7 (383) 328-01-05"
    }
  ];

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Header />
      
      <div className="pt-[150px] pb-20 px-[100px] max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="font-['Montserrat:Bold',sans-serif] font-bold text-[42px] text-[#0c1246] tracking-[-1.2px] mb-3">
            Контакты
          </h1>
          <p className="font-['Montserrat:Regular',sans-serif] text-[18px] text-[#373737] tracking-[-0.7px]">
            Свяжитесь с нами любым удобным способом
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-4 gap-6 mb-16">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <div key={index} className="bg-white rounded-[15px] p-6 text-center hover:shadow-xl transition-all">
                <div className="bg-[#0c1246] rounded-full size-[60px] mx-auto mb-4 flex items-center justify-center">
                  <Icon className="size-[28px] text-white" strokeWidth={2} />
                </div>
                <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] text-[#0c1246] tracking-[-0.64px] mb-2">
                  {contact.title}
                </h3>
                <p className="font-['Montserrat:Medium',sans-serif] text-[15px] text-[#373737] tracking-[-0.6px] mb-1">
                  {contact.value}
                </p>
                <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#868686] tracking-[-0.52px]">
                  {contact.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Contact Form & Map */}
        <div className="grid grid-cols-2 gap-8 mb-16">
          {/* Form */}
          <div className="bg-white rounded-[20px] p-10">
            <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[28px] text-[#0c1246] tracking-[-0.9px] mb-6">
              Отправить сообщение
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block font-['Montserrat:Medium',sans-serif] text-[14px] text-[#0c1246] mb-2">
                  Ваше имя
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="Иван Иванов"
                  className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
                />
              </div>

              <div>
                <label className="block font-['Montserrat:Medium',sans-serif] text-[14px] text-[#0c1246] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  placeholder="ivan@example.com"
                  className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
                />
              </div>

              <div>
                <label className="block font-['Montserrat:Medium',sans-serif] text-[14px] text-[#0c1246] mb-2">
                  Тема
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                  placeholder="Вопрос о грантах"
                  className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
                />
              </div>

              <div>
                <label className="block font-['Montserrat:Medium',sans-serif] text-[14px] text-[#0c1246] mb-2">
                  Сообщение
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  placeholder="Расскажите подробнее о вашем вопросе..."
                  rows={5}
                  className="w-full bg-[#efefef] rounded-[10px] px-4 py-3 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#0c1246] h-[50px] rounded-[10px] font-['Montserrat:Bold',sans-serif] font-bold text-[18px] text-white hover:bg-[#1a2566] transition-colors flex items-center justify-center gap-2"
              >
                <Send className="size-5" strokeWidth={2} />
                Отправить
              </button>
            </form>
          </div>

          {/* Map Placeholder */}
          <div className="bg-[#d9d9d9] rounded-[20px] overflow-hidden relative h-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2304.767!2d73.3985!3d54.9885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x43aafe24d9537e35%3A0x4e3e9f7d8e9f3d7e!2z0YPQuy4g0JzQuNGA0LAsIDUsINCe0LzRgdC6LCA2NDQwODA!5e0!3m2!1sru!2sru!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Карта местоположения СНО СибАДИ"
              className="absolute inset-0"
            />
          </div>
        </div>

        {/* Team */}
        <div className="bg-white rounded-[20px] p-10">
          <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[28px] text-[#0c1246] tracking-[-0.9px] mb-8 text-center">
            Наша команда
          </h2>
          <div className="flex flex-wrap justify-center gap-12">
            {team.map((member, index) => (
              <div key={index} className="text-center w-[280px]">
                <div className="bg-[#d9d9d9] rounded-full size-[120px] mx-auto mb-4 flex items-center justify-center">
                  <span className="font-['Montserrat:Bold',sans-serif] font-bold text-[36px] text-[#868686]">
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[18px] text-[#0c1246] tracking-[-0.72px] mb-1">
                  {member.name}
                </h3>
                <p className="font-['Montserrat:Regular',sans-serif] text-[14px] text-[#868686] tracking-[-0.56px] mb-3">
                  {member.position}
                </p>
                <div className="space-y-1">
                  <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#373737] tracking-[-0.52px]">
                    {member.email}
                  </p>
                  <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#373737] tracking-[-0.52px]">
                    {member.phone}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-12 bg-gradient-to-r from-[#0c1246] to-[#5D67B9] rounded-[20px] p-10 text-white text-center">
          <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[28px] tracking-[-0.9px] mb-4">
            Следите за нами в социальных сетях
          </h2>
          <p className="font-['Montserrat:Regular',sans-serif] text-[16px] mb-6 opacity-90">
            Будьте в курсе всех новостей и событий СНО СибАДИ
          </p>
          <div className="flex gap-4 justify-center">
            <button className="bg-white/20 hover:bg-white/30 rounded-[10px] px-8 py-3 font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] transition-colors">
              ВКонтакте
            </button>
            <button className="bg-white/20 hover:bg-white/30 rounded-[10px] px-8 py-3 font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] transition-colors">
              Telegram
            </button>
            <button className="bg-white/20 hover:bg-white/30 rounded-[10px] px-8 py-3 font-['Montserrat:SemiBold',sans-serif] font-semibold text-[16px] transition-colors">
              max
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}