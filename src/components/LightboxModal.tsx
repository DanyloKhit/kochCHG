import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { ArticleImage } from '../types/news';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  image: ArticleImage | null;
  onClose: () => void;
}

export function LightboxModal({ image, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!image) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Збільшений фотодоказ: ${image.figureCode}`}
      className="fixed inset-0 z-50 bg-[#1c1917]/85 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="bg-[#fbf9f5] border border-[#dfd9cd] max-w-4xl w-full p-4 sm:p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-[#dfd9cd]">
          <p className="font-mono text-xs uppercase tracking-widest text-[#57534e] tabular-nums">
            {image.figureCode} · Архівний фотоматеріал «КочЧГ»
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити перегляд фото"
            className="inline-flex items-center justify-center w-10 h-10 text-[#1c1917] hover:bg-[#f3efe6] border border-[#dfd9cd] cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <SafeImage
          src={image.src}
          alt={image.alt}
          aspectClassName="aspect-[16/10]"
          fallbackTitle={image.figureCode}
        />

        <p className="mt-4 font-serif italic text-sm text-[#57534e] leading-relaxed">
          {image.caption}
        </p>
      </div>
    </div>
  );
}
