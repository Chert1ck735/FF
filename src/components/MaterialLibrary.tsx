import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { MATERIAL_SAMPLES } from '../data/styleGuideData';

export function MaterialLibrary() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1600);
  };

  return (
    <div id="material-library" className="mt-6 rounded-lg border border-[#E2DED5] bg-[#FAF9F6] p-5">
      <div className="flex flex-col justify-between gap-2 border-b border-[#EAE6DC] pb-3.5 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] font-semibold text-[#9A3412] uppercase">
            PBR-спецификация · 10 базовых материалов
          </p>
          <h3 className="mt-0.5 font-display text-lg font-bold text-[#1C1917]">
            Матовые поверхности и правила текстурирования
          </h3>
        </div>
        <p className="text-xs text-[#57534E]">
          Простая крупная кисть без фотошума и зеркального глянца
        </p>
      </div>

      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead>
            <tr className="border-b border-[#E2DED5] text-[11px] font-semibold text-[#57534E] uppercase">
              <th className="py-2.5 pr-4">Материал</th>
              <th className="py-2.5 pr-4">HEX</th>
              <th className="py-2.5 pr-4">Roughness</th>
              <th className="py-2.5 pr-4">Metalness</th>
              <th className="py-2.5">Требования для 3D</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE6DC]">
            {MATERIAL_SAMPLES.map((mat) => {
              const isCopied = copiedHex === mat.hex;
              return (
                <tr key={mat.name} className="align-top">
                  <td className="py-3 pr-4 font-semibold text-[#1C1917]">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-4 w-4 shrink-0 rounded-sm border border-[#C7C1B5]"
                        style={{ backgroundColor: mat.hex }}
                      />
                      <span>{mat.name}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <button
                      type="button"
                      onClick={() => handleCopy(mat.hex)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#D6D1C7] bg-white px-2 py-0.5 font-mono text-[11px] text-[#1C1917] hover:bg-[#EAE6DC] tabular-nums"
                    >
                      {isCopied ? 'OK' : mat.hex}
                      {isCopied ? (
                        <Check className="h-3 w-3 text-[#3F6212]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3 w-3 text-[#78716C]" aria-hidden="true" />
                      )}
                    </button>
                  </td>
                  <td className="py-3 pr-4 font-mono text-[11px] text-[#44403C] tabular-nums">
                    {mat.roughness}
                  </td>
                  <td className="py-3 pr-4 font-mono text-[11px] text-[#44403C] tabular-nums">
                    {mat.metalness}
                  </td>
                  <td className="py-3 leading-relaxed text-[#57534E]">{mat.notes}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
