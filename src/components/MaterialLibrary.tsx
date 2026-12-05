import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { CORE_MATERIAL_LIBRARY, TOL2_INGAME_ANCHORS } from '../data/conceptSheets';

export function MaterialLibrary() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [failedAnchors, setFailedAnchors] = useState<Record<string, boolean>>({});

  const handleCopy = (hex: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1800);
  };

  return (
    <section
      id="material-library"
      aria-labelledby="material-library-heading"
      className="mx-auto max-w-[1360px] px-6 py-8 space-y-6"
    >
      <div className="rounded-xl border border-zinc-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-2 border-b border-zinc-200 pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-zinc-500">
              Единые PBR-рецепты и освещение мира
            </p>
            <h2
              id="material-library-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-zinc-900"
            >
              Библиотека материалов для 3D-текстурирования
            </h2>
          </div>
          <p className="text-xs text-zinc-500">
            Правило стиля: крупная кисть без фотореалистичного шума · матовые диэлектрики
          </p>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-xs font-semibold text-zinc-500">
                <th className="py-3 pr-4">Материал</th>
                <th className="py-3 pr-4">HEX</th>
                <th className="py-3 pr-4">Roughness</th>
                <th className="py-3 pr-4">Metalness</th>
                <th className="py-3">Требования к текстуре</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {CORE_MATERIAL_LIBRARY.map((mat) => {
                const isCopied = copiedHex === mat.hex;
                return (
                  <tr key={mat.name} className="align-top">
                    <td className="py-3.5 pr-4 font-semibold text-zinc-900">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-5 w-5 shrink-0 rounded border border-zinc-300"
                          style={{ backgroundColor: mat.hex }}
                        />
                        <span>{mat.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 pr-4">
                      <button
                        type="button"
                        onClick={() => handleCopy(mat.hex)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-xs text-zinc-800 hover:bg-zinc-100 tabular-nums"
                      >
                        {isCopied ? 'Скопировано' : mat.hex}
                        {isCopied ? (
                          <Check className="h-3 w-3 text-blue-600" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3 w-3 text-zinc-400" aria-hidden="true" />
                        )}
                      </button>
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-xs text-zinc-700 tabular-nums">
                      {mat.roughness}
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-xs text-zinc-700 tabular-nums">
                      {mat.metalness}
                    </td>
                    <td className="py-3.5 text-xs leading-relaxed text-zinc-600">
                      {mat.notes}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-2 border-b border-zinc-200 pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-zinc-500">
              Скриншоты-эталоны из Tree of Life 2
            </p>
            <h3 className="mt-1 text-xl font-bold tracking-tight text-zinc-900">
              Контрольный референс-борд освещения и пропсов
            </h3>
          </div>
          <p className="text-xs text-zinc-500">
            Проверка шейдеров: без чёрной обводки · читаемость силуэта днём и ночью
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOL2_INGAME_ANCHORS.map((anchor) => (
            <div
              key={anchor.id}
              className="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50"
            >
              <div className="aspect-video w-full overflow-hidden bg-zinc-200">
                {!failedAnchors[anchor.id] ? (
                  <img
                    src={anchor.src}
                    alt={`${anchor.title} — ${anchor.zone}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedAnchors((prev) => ({ ...prev, [anchor.id]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center p-3 text-center text-xs font-medium text-zinc-600">
                    {anchor.title}
                  </div>
                )}
              </div>
              <div className="p-3.5">
                <p className="text-[11px] font-medium text-zinc-500">{anchor.zone}</p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-900">{anchor.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{anchor.takeaway}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

