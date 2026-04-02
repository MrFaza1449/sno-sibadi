import { Link, useNavigate, useLocation } from "react-router";
import { Search, User } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Check if user is logged in (checking if on dashboard pages)
  const isLoggedIn = location.pathname === "/student-dashboard" || location.pathname === "/teacher-dashboard";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <div className="bg-white h-[118px] left-0 top-[6px] w-full fixed z-50 shadow-sm">
        <div className="max-w-[1440px] mx-auto relative h-full">
          {/* Logo */}
          <Link to="/" className="absolute left-[90px] top-0 flex items-center gap-4">
            <Logo />
            <div className="font-['Montserrat:Bold',sans-serif] font-bold leading-[0.997] text-[#0c1246] text-[24px] tracking-[-0.72px]">
              <p className="mb-0">СНО</p>
              <p>СибАДИ</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="absolute left-[450px] top-[55px] flex items-center gap-8">
            <Link
              to="/events"
              className={`font-['Montserrat:Medium',sans-serif] font-medium leading-[0.997] text-[18px] tracking-[-0.7px] transition-colors whitespace-nowrap ${
                isActive("/events") ? "text-[#5D67B9]" : "text-[#0c1246] hover:text-[#5D67B9]"
              }`}
            >
              Мероприятия
            </Link>
            <Link
              to="/grants"
              className={`font-['Montserrat:Medium',sans-serif] font-medium leading-[0.997] text-[18px] tracking-[-0.7px] transition-colors whitespace-nowrap ${
                isActive("/grants") ? "text-[#5D67B9]" : "text-[#0c1246] hover:text-[#5D67B9]"
              }`}
            >
              Гранты и Конкурсы
            </Link>
            <Link
              to="/knowledge"
              className={`font-['Montserrat:Medium',sans-serif] font-medium leading-[0.997] text-[18px] tracking-[-0.7px] transition-colors whitespace-nowrap ${
                isActive("/knowledge") ? "text-[#5D67B9]" : "text-[#0c1246] hover:text-[#5D67B9]"
              }`}
            >
              База Знаний
            </Link>
            <Link
              to="/news"
              className={`font-['Montserrat:Medium',sans-serif] font-medium leading-[0.997] text-[18px] tracking-[-0.7px] transition-colors whitespace-nowrap ${
                isActive("/news") ? "text-[#5D67B9]" : "text-[#0c1246] hover:text-[#5D67B9]"
              }`}
            >
              Новости
            </Link>
            <Link
              to="/contacts"
              className={`font-['Montserrat:Medium',sans-serif] font-medium leading-[0.997] text-[18px] tracking-[-0.7px] transition-colors whitespace-nowrap ${
                isActive("/contacts") ? "text-[#5D67B9]" : "text-[#0c1246] hover:text-[#5D67B9]"
              }`}
            >
              Контакты
            </Link>
          </nav>

          {/* Search Icon */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="absolute right-[200px] top-[51px] size-[28px] hover:opacity-70 transition-opacity"
          >
            <Search className="size-full text-[#0c1246]" strokeWidth={2} />
          </button>

          {/* Login Button or User Icon */}
          {isLoggedIn ? (
            <Link
              to={location.pathname}
              className="absolute right-[100px] top-[42px] bg-[#0c1246] h-[46.393px] rounded-[10px] w-[46.393px] flex items-center justify-center hover:bg-[#1a2566] transition-colors"
            >
              <User className="size-6 text-white" strokeWidth={2} />
            </Link>
          ) : (
            <Link
              to="/login"
              className="absolute right-[100px] top-[42px] bg-[#0c1246] h-[46.393px] rounded-[10px] w-[86px] flex items-center justify-center hover:bg-[#1a2566] transition-colors"
            >
              <span className="font-['Montserrat:Bold',sans-serif] font-bold leading-[0.997] text-[20px] text-white tracking-[-0.8px]">
                Вход
              </span>
            </Link>
          )}
        </div>
      </div>

      {/* Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-start justify-center pt-32" onClick={() => setIsSearchOpen(false)}>
          <div className="bg-white rounded-[20px] w-[800px] p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleSearch}>
              <div className="flex gap-4">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск по мероприятиям, новостям, грантам..."
                  className="flex-1 bg-[#efefef] h-[46px] rounded-[10px] px-6 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
                  autoFocus
                />
                <button
                  type="submit"
                  className="bg-[#0c1246] h-[46px] rounded-[10px] px-8 font-['Montserrat:Bold',sans-serif] font-bold text-[20px] text-white hover:bg-[#1a2566] transition-colors"
                >
                  Искать
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}