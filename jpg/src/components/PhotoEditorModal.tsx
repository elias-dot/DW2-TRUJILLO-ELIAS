import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { FragranceItem } from '../data/fragrances';

interface PhotoEditorModalProps {
  fragrance: FragranceItem | null;
  currentCustomUrl: string;
  onSaveUrl: (fragranceId: string, url: string) => void;
  onClose: () => void;
}

export default function PhotoEditorModal({
  fragrance,
  currentCustomUrl,
  onSaveUrl,
  onClose,
}: PhotoEditorModalProps) {
  const [urlInput, setUrlInput] = useState(currentCustomUrl);

  useEffect(() => {
    setUrlInput(currentCustomUrl);
  }, [currentCustomUrl, fragrance?.id]);

  if (!fragrance) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveUrl(fragrance.id, urlInput.trim());
    onClose();
  };

  const handleLocalFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    onSaveUrl(fragrance.id, objectUrl);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Personalizar imagen de ${fragrance.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
    >
      <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0D0D14] p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl font-semibold text-[#F7F4EC]">
            Imagen para {fragrance.shortName}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-lg p-1.5 text-[#A8A49B] hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-1.5 text-xs text-[#B4B0A6]">
          Pega la URL de una fotografía o selecciona un archivo de imagen desde
          tu dispositivo.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="custom-photo-url"
              className="mb-1.5 block text-xs font-medium text-[#E4DFD5]"
            >
              URL de imagen
            </label>
            <input
              id="custom-photo-url"
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs text-white placeholder-[#76726A] focus:border-white/40 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#E4DFD5]">
              O cargar imagen local
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleLocalFile}
              className="block w-full text-xs text-[#BEB9AE] file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-2 file:text-xs file:font-medium file:text-white hover:file:bg-white/20"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            {currentCustomUrl && (
              <button
                type="button"
                onClick={() => {
                  onSaveUrl(fragrance.id, '');
                  onClose();
                }}
                className="mr-auto text-xs text-[#B8B4AA] hover:text-white"
              >
                Restaurar original
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#D5D0C6] hover:bg-white/[0.06]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#E8B04B] px-4 py-2 text-xs font-semibold text-[#07070B]"
            >
              Aplicar imagen
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
