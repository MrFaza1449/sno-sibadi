import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Header } from "../components/Header";
import { User, GraduationCap, Mail, Lock, Phone, Building } from "lucide-react";

export function Register() {
  const [selectedRole, setSelectedRole] = useState<"student" | "teacher" | null>(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    faculty: "",
    course: "",
    department: ""
  });
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Пароли не совпадают!");
      return;
    }
    alert("Регистрация успешна! Проверьте email для подтверждения.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0c1246] via-[#1a2566] to-[#5D67B9]">
      <Header />
      
      <div className="pt-[180px] pb-20 px-8 flex items-center justify-center">
        <div className="bg-white rounded-[20px] p-12 w-full max-w-[700px] shadow-2xl">
          <h1 className="font-['Montserrat:Bold',sans-serif] font-bold text-[36px] text-[#0c1246] tracking-[-1px] text-center mb-4">
            Регистрация
          </h1>
          <p className="font-['Montserrat:Regular',sans-serif] text-[16px] text-[#373737] text-center mb-12">
            Создайте учетную запись для доступа ко всем возможностям
          </p>

          {!selectedRole ? (
            <div className="grid grid-cols-2 gap-6">
              <button
                onClick={() => setSelectedRole("student")}
                className="border-2 border-[#0c1246] rounded-[15px] p-8 hover:bg-[#0c1246] hover:text-white transition-all group"
              >
                <GraduationCap className="size-16 mx-auto mb-4 text-[#0c1246] group-hover:text-white" strokeWidth={1.5} />
                <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[20px] text-[#0c1246] group-hover:text-white tracking-[-0.8px] mb-2">
                  Студент
                </h3>
                <p className="font-['Montserrat:Regular',sans-serif] text-[14px] text-[#373737] group-hover:text-white/90">
                  Регистрация на мероприятия, подача заявок
                </p>
              </button>

              <button
                onClick={() => setSelectedRole("teacher")}
                className="border-2 border-[#0c1246] rounded-[15px] p-8 hover:bg-[#0c1246] hover:text-white transition-all group"
              >
                <User className="size-16 mx-auto mb-4 text-[#0c1246] group-hover:text-white" strokeWidth={1.5} />
                <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[20px] text-[#0c1246] group-hover:text-white tracking-[-0.8px] mb-2">
                  Преподаватель
                </h3>
                <p className="font-['Montserrat:Regular',sans-serif] text-[14px] text-[#373737] group-hover:text-white/90">
                  Управление проектами, оценка заявок
                </p>
              </button>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[20px] text-[#0c1246] tracking-[-0.8px]">
                  Регистрация как {selectedRole === "student" ? "студент" : "преподаватель"}
                </h3>
                <button
                  onClick={() => setSelectedRole(null)}
                  className="font-['Montserrat:Medium',sans-serif] text-[14px] text-[#5D67B9] hover:underline"
                >
                  Изменить
                </button>
              </div>

              <form onSubmit={handleRegister} className="space-y-5">
                <div>
                  <label className="block font-['Montserrat:Medium',sans-serif] text-[14px] text-[#0c1246] mb-2">
                    ФИО
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    required
                    placeholder="Иванов Иван Иванович"
                    className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
                  />
                </div>

                <div>
                  <label className="block font-['Montserrat:Medium',sans-serif] text-[14px] text-[#0c1246] mb-2">
                    <Mail className="inline size-4 mr-1" /> Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="student@sibadi.org"
                    className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
                  />
                </div>

                <div>
                  <label className="block font-['Montserrat:Medium',sans-serif] text-[14px] text-[#0c1246] mb-2">
                    <Phone className="inline size-4 mr-1" /> Телефон
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    placeholder="+7 (999) 123-45-67"
                    className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
                  />
                </div>

                {selectedRole === "student" ? (
                  <>
                    <div>
                      <label className="block font-['Montserrat:Medium',sans-serif] text-[14px] text-[#0c1246] mb-2">
                        Факультет
                      </label>
                      <select
                        value={formData.faculty}
                        onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                        required
                        className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
                      >
                        <option value="">Выберите факультет</option>
                        <option value="it">Информационные технологии</option>
                        <option value="transport">Транспортный факультет</option>
                        <option value="construction">Строительный факультет</option>
                        <option value="economics">Экономический факультет</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-['Montserrat:Medium',sans-serif] text-[14px] text-[#0c1246] mb-2">
                        Курс
                      </label>
                      <select
                        value={formData.course}
                        onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                        required
                        className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
                      >
                        <option value="">Выберите курс</option>
                        <option value="1">1 курс</option>
                        <option value="2">2 курс</option>
                        <option value="3">3 курс</option>
                        <option value="4">4 курс</option>
                        <option value="master">Магистратура</option>
                        <option value="phd">Аспирантура</option>
                      </select>
                    </div>
                  </>
                ) : (
                  <div>
                    <label className="block font-['Montserrat:Medium',sans-serif] text-[14px] text-[#0c1246] mb-2">
                      <Building className="inline size-4 mr-1" /> Кафедра
                    </label>
                    <input
                      type="text"
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      required
                      placeholder="Например: Информационные системы"
                      className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
                    />
                  </div>
                )}

                <div>
                  <label className="block font-['Montserrat:Medium',sans-serif] text-[14px] text-[#0c1246] mb-2">
                    <Lock className="inline size-4 mr-1" /> Пароль
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    placeholder="Минимум 8 символов"
                    minLength={8}
                    className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
                  />
                </div>

                <div>
                  <label className="block font-['Montserrat:Medium',sans-serif] text-[14px] text-[#0c1246] mb-2">
                    <Lock className="inline size-4 mr-1" /> Подтвердите пароль
                  </label>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    required
                    placeholder="Повторите пароль"
                    minLength={8}
                    className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
                  />
                </div>

                <label className="flex items-start gap-2">
                  <input type="checkbox" required className="mt-1 size-4 rounded" />
                  <span className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#373737]">
                    Я согласен с политикой конфиденциальности и условиями использования
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full bg-[#0c1246] h-[50px] rounded-[10px] font-['Montserrat:Bold',sans-serif] font-bold text-[20px] text-white hover:bg-[#1a2566] transition-colors"
                >
                  Зарегистрироваться
                </button>

                <p className="text-center font-['Montserrat:Regular',sans-serif] text-[14px] text-[#373737]">
                  Уже есть аккаунт?{" "}
                  <Link to="/login" className="text-[#5D67B9] hover:underline font-semibold">
                    Войти
                  </Link>
                </p>
              </form>
            </div>
          )}

          <div className="mt-8 pt-8 border-t border-[#efefef]">
            <Link
              to="/"
              className="block text-center font-['Montserrat:Medium',sans-serif] text-[14px] text-[#5D67B9] hover:underline"
            >
              ← Вернуться на главную
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
