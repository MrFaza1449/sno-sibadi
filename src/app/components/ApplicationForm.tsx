import { useState } from "react";
import { X, Upload, FileText } from "lucide-react";

interface ApplicationFormProps {
  isOpen: boolean;
  onClose: () => void;
  grantTitle?: string;
}

export function ApplicationForm({ isOpen, onClose, grantTitle = "Грант" }: ApplicationFormProps) {
  const [formData, setFormData] = useState({
    projectTitle: "",
    description: "",
    budget: "",
    duration: "",
    team: "",
    goals: "",
    methodology: "",
    expectedResults: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Заявка успешно отправлена! Мы рассмотрим её в течение 5 рабочих дней.");
    onClose();
    setFormData({
      projectTitle: "",
      description: "",
      budget: "",
      duration: "",
      team: "",
      goals: "",
      methodology: "",
      expectedResults: ""
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-8" onClick={onClose}>
      <div 
        className="bg-white rounded-[20px] w-full max-w-[900px] max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[#e0e0e0] p-6 flex items-center justify-between rounded-t-[20px]">
          <div>
            <h2 className="font-['Montserrat:Bold',sans-serif] font-bold text-[28px] text-[#0c1246] tracking-[-0.9px]">
              Подать заявку
            </h2>
            <p className="font-['Montserrat:Regular',sans-serif] text-[14px] text-[#868686] mt-1">
              {grantTitle}
            </p>
          </div>
          <button
            onClick={onClose}
            className="size-10 flex items-center justify-center rounded-[10px] hover:bg-[#efefef] transition-colors"
          >
            <X className="size-6 text-[#0c1246]" strokeWidth={2} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <label className="block font-['Montserrat:Medium',sans-serif] text-[15px] text-[#0c1246] mb-2">
              Название проекта <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.projectTitle}
              onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
              required
              placeholder="Введите название вашего проекта"
              className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
            />
          </div>

          <div>
            <label className="block font-['Montserrat:Medium',sans-serif] text-[15px] text-[#0c1246] mb-2">
              Краткое описание <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              placeholder="Опишите суть вашего проекта (до 500 символов)"
              rows={4}
              maxLength={500}
              className="w-full bg-[#efefef] rounded-[10px] px-4 py-3 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246] resize-none"
            />
            <p className="text-right text-[12px] text-[#868686] mt-1">
              {formData.description.length}/500
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block font-['Montserrat:Medium',sans-serif] text-[15px] text-[#0c1246] mb-2">
                Запрашиваемый бюджет (руб.) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                required
                placeholder="500000"
                min="0"
                className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
              />
            </div>

            <div>
              <label className="block font-['Montserrat:Medium',sans-serif] text-[15px] text-[#0c1246] mb-2">
                Срок реализации (месяцев) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                required
                placeholder="12"
                min="1"
                max="36"
                className="w-full bg-[#efefef] h-[50px] rounded-[10px] px-4 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246]"
              />
            </div>
          </div>

          <div>
            <label className="block font-['Montserrat:Medium',sans-serif] text-[15px] text-[#0c1246] mb-2">
              Состав команды <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.team}
              onChange={(e) => setFormData({ ...formData, team: e.target.value })}
              required
              placeholder="Перечислите участников проекта и их роли"
              rows={3}
              className="w-full bg-[#efefef] rounded-[10px] px-4 py-3 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246] resize-none"
            />
          </div>

          <div>
            <label className="block font-['Montserrat:Medium',sans-serif] text-[15px] text-[#0c1246] mb-2">
              Цели и задачи проекта <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.goals}
              onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
              required
              placeholder="Опишите основные цели и задачи"
              rows={4}
              className="w-full bg-[#efefef] rounded-[10px] px-4 py-3 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246] resize-none"
            />
          </div>

          <div>
            <label className="block font-['Montserrat:Medium',sans-serif] text-[15px] text-[#0c1246] mb-2">
              Методология исследования <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.methodology}
              onChange={(e) => setFormData({ ...formData, methodology: e.target.value })}
              required
              placeholder="Опишите методы и подходы, которые будут использованы"
              rows={4}
              className="w-full bg-[#efefef] rounded-[10px] px-4 py-3 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246] resize-none"
            />
          </div>

          <div>
            <label className="block font-['Montserrat:Medium',sans-serif] text-[15px] text-[#0c1246] mb-2">
              Ожидаемые результаты <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.expectedResults}
              onChange={(e) => setFormData({ ...formData, expectedResults: e.target.value })}
              required
              placeholder="Опишите планируемые результаты проекта"
              rows={4}
              className="w-full bg-[#efefef] rounded-[10px] px-4 py-3 font-['Montserrat:Regular',sans-serif] text-[15px] outline-none focus:ring-2 focus:ring-[#0c1246] resize-none"
            />
          </div>

          <div>
            <label className="block font-['Montserrat:Medium',sans-serif] text-[15px] text-[#0c1246] mb-2">
              Прикрепить документы
            </label>
            <div className="border-2 border-dashed border-[#c7c7c7] rounded-[10px] p-8 text-center hover:border-[#0c1246] transition-colors">
              <Upload className="size-12 text-[#868686] mx-auto mb-3" strokeWidth={1.5} />
              <p className="font-['Montserrat:Medium',sans-serif] text-[14px] text-[#0c1246] mb-1">
                Перетащите файлы сюда или нажмите для выбора
              </p>
              <p className="font-['Montserrat:Regular',sans-serif] text-[12px] text-[#868686]">
                PDF, DOC, DOCX (до 10 МБ)
              </p>
              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx"
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-block mt-4 cursor-pointer bg-[#efefef] px-6 py-2 rounded-[8px] font-['Montserrat:Medium',sans-serif] text-[14px] text-[#0c1246] hover:bg-[#e0e0e0] transition-colors"
              >
                Выбрать файлы
              </label>
            </div>
          </div>

          <div className="bg-[#f8f8f8] rounded-[10px] p-4">
            <div className="flex items-start gap-3">
              <FileText className="size-5 text-[#5D67B9] mt-0.5 flex-shrink-0" strokeWidth={2} />
              <div>
                <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[14px] text-[#0c1246] mb-1">
                  Обратите внимание
                </p>
                <p className="font-['Montserrat:Regular',sans-serif] text-[13px] text-[#373737] leading-relaxed">
                  Все поля, отмеченные звездочкой (*), обязательны для заполнения. После отправки заявки вы не сможете внести изменения. Рассмотрение заявки занимает до 5 рабочих дней.
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 bg-[#0c1246] h-[50px] rounded-[10px] font-['Montserrat:Bold',sans-serif] font-bold text-[18px] text-white hover:bg-[#1a2566] transition-colors"
            >
              Отправить заявку
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border-2 border-[#c7c7c7] h-[50px] rounded-[10px] font-['Montserrat:SemiBold',sans-serif] font-semibold text-[18px] text-[#0c1246] hover:border-[#0c1246] transition-colors"
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
