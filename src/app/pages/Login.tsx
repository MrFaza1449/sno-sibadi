import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Header } from "../components/Header";
import { User, GraduationCap } from "lucide-react";

export function Login() {
  const [selectedRole, setSelectedRole] = useState<"student" | "teacher" | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole === "student") {
      navigate("/student-dashboard");
    } else if (selectedRole === "teacher") {
      navigate("/teacher-dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0c1246] via-[#1a2566] to-[#5D67B9]">
      <Header />
      
      <div className="pt-[200px] pb-20 px-8 flex items-center justify-center">
        <div className="bg-white rounded-[20px] p-12 w-full max-w-[600px] shadow-2xl">
          <h1 className="font-['Montserrat:Bold',sans-serif] font-bold text-[36px] text-[#0c1246] tracking-[-1px] text-center mb-4">
            Вход в систему
          </h1>
          <p className="font-['Montserrat:Regular',sans-serif] text-[16px] text-[#373737] text-center mb-12">
            Выберите тип учетной записи для входа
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
                  Вход как {selectedRole === "student" ? "студент" : "преподаватель"}
                </h3>
                <button
                  onClick={() => setSelectedRole(null)}
                  className="font-['Montserrat:Medium',sans-serif] text-[14px] text-[#5D67B9] hover:underline"
                >
                  Изменить
                </button>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block font-['Montserrat:Medium',sans-serif] text-[15px] text-[#0c1246] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="student@sibadi.org"
                    className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
                  />
                </div>

                <div>
                  <label className="block font-['Montserrat:Medium',sans-serif] text-[15px] text-[#0c1246] mb-2">
                    Пароль
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="size-4 rounded" />
                    <span className="font-['Montserrat:Regular',sans-serif] text-[14px] text-[#373737]">
                      Запомнить меня
                    </span>
                  </label>
                  <button type="button" className="font-['Montserrat:Regular',sans-serif] text-[14px] text-[#5D67B9] hover:underline">
                    Забыли пароль?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0c1246] h-[50px] rounded-[10px] font-['Montserrat:Bold',sans-serif] font-bold text-[20px] text-white hover:bg-[#1a2566] transition-colors"
                >
                  Войти
                </button>

                <p className="text-center font-['Montserrat:Regular',sans-serif] text-[14px] text-[#373737]">
                  Нет аккаунта?{" "}
                  <Link to="/register" className="text-[#5D67B9] hover:underline font-semibold">
                    Зарегистрироваться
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