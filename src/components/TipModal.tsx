import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { NewsroomTip } from '../types/news';
import { createTipSubmission, validateTipInput } from '../utils/newsLogic';

interface TipModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitTip: (tip: NewsroomTip) => void;
}

export function TipModal({ open, onClose, onSubmitTip }: TipModalProps) {
  const [category, setCategory] = useState('Розслідування');
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [contact, setContact] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedTip, setSubmittedTip] = useState<NewsroomTip | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateTipInput(subject, details);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const newTip = createTipSubmission(category, subject, details, contact);
    onSubmitTip(newTip);
    setSubmittedTip(newTip);
    setErrors({});
    setSubject('');
    setDetails('');
    setContact('');
  };

  const handleClose = () => {
    setSubmittedTip(null);
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tip-modal-title"
      className="fixed inset-0 z-50 bg-[#1c1917]/70 flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="bg-[#fbf9f5] border border-[#dfd9cd] max-w-lg w-full p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#dfd9cd]">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#991b1b] font-semibold">
              Приймальня «КочЧГ»
            </p>
            <h2
              id="tip-modal-title"
              className="mt-1 font-serif text-2xl font-bold text-[#1c1917]"
            >
              Повідомити редакцію
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Закрити вікно повідомлення"
            className="inline-flex items-center justify-center w-10 h-10 border border-[#dfd9cd] text-[#1c1917] hover:bg-[#f3efe6] cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {submittedTip ? (
          <div className="pt-6 space-y-4">
            <div className="flex items-start gap-3 p-4 bg-[#f3efe6] border border-[#dfd9cd]">
              <CheckCircle2
                size={20}
                className="text-[#14532d] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-[#1c1917]">
                  Повідомлення зафіксовано в журналі редакції
                </p>
                <p className="mt-1 text-xs text-[#57534e] tabular-nums">
                  Номер запису: {submittedTip.id.toUpperCase()} · Тема: «
                  {submittedTip.subject}»
                </p>
              </div>
            </div>
            <p className="text-sm text-[#57534e] leading-relaxed">
              Черговий редактор перевірить деталі та прикріпить свідчення до
              відповідного досьє. Усі передані нотатки зберігаються локально у
              вашому браузері.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSubmittedTip(null)}
                className="px-4 py-2 min-h-[40px] text-sm font-medium border border-[#dfd9cd] text-[#1c1917] hover:bg-[#f3efe6] cursor-pointer"
              >
                Надіслати ще одне
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 min-h-[40px] text-sm font-semibold bg-[#1c1917] text-[#fbf9f5] hover:bg-[#991b1b] cursor-pointer"
              >
                Готово
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-5 space-y-4" noValidate>
            <div>
              <label
                htmlFor="tip-category"
                className="block text-xs font-semibold uppercase tracking-wider text-[#57534e] mb-1.5"
              >
                Рубрика
              </label>
              <select
                id="tip-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-[#dfd9cd] text-[#1c1917]"
              >
                <option value="Розслідування">
                  Розслідування (справа Сенчика)
                </option>
                <option value="Інтернет">Інтернет та блогери</option>
                <option value="Місто">Міська хроніка</option>
                <option value="Інше">Інша новина</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="tip-subject"
                className="block text-xs font-semibold uppercase tracking-wider text-[#57534e] mb-1.5"
              >
                Короткий заголовок події
              </label>
              <input
                id="tip-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Наприклад: Нова інформація щодо зникнення Сенчика"
                className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-[#dfd9cd] text-[#1c1917] placeholder:text-[#a8a29e]"
              />
              {errors.subject && (
                <p className="mt-1 text-xs font-medium text-[#991b1b]">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="tip-details"
                className="block text-xs font-semibold uppercase tracking-wider text-[#57534e] mb-1.5"
              >
                Деталі та свідчення
              </label>
              <textarea
                id="tip-details"
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Опишіть відомі вам факти або деталі події..."
                className="w-full px-3 py-2 text-sm bg-white border border-[#dfd9cd] text-[#1c1917] placeholder:text-[#a8a29e]"
              />
              {errors.details && (
                <p className="mt-1 text-xs font-medium text-[#991b1b]">
                  {errors.details}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="tip-contact"
                className="block text-xs font-semibold uppercase tracking-wider text-[#57534e] mb-1.5"
              >
                Контакт для зворотного зв’язку (необов’язково)
              </label>
              <input
                id="tip-contact"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="@telegram або email"
                className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-[#dfd9cd] text-[#1c1917] placeholder:text-[#a8a29e]"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 min-h-[40px] text-sm font-medium border border-[#dfd9cd] text-[#1c1917] hover:bg-[#f3efe6] cursor-pointer"
              >
                Скасувати
              </button>
              <button
                type="submit"
                className="px-5 py-2 min-h-[40px] text-sm font-semibold bg-[#991b1b] text-[#fbf9f5] hover:bg-[#7f1d1d] transition-colors cursor-pointer"
              >
                Надіслати в редакцію
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
