import {
  Check,
  Download,
  Eye,
  Grid3X3,
  Maximize2,
  Ruler,
  Scissors,
  Sliders,
} from 'lucide-react';
import { useState } from 'react';
import {
  BODY_TRIAL_PLANS,
  BODY_TYPE_PRESETS,
  CUSTOMIZATION_OPTIONS,
  EQUIPMENT_SLOT_RULES,
  HERO_FACE_STEP1,
  HERO_PASSPORT_SHEETS,
  HERO_REDHEAD_BODY_TRANSFER,
} from '../data/characterPassportData';
import { HERO_HEAD_COUNT } from '../utils/conceptSpecs';
import {
  downloadSingleAssetImage,
  downloadTripoSquareTiles,
} from '../utils/tripoSlicer';

interface BaseHeroTurnaroundProps {
  onOpenLightbox: (payload: {
    id: string;
    title: string;
    subtitle: string;
    imageSrc: string;
    isTurnaround?: boolean;
    dimensionsMeters?: string;
    notes?: string[];
  }) => void;
}

const HEAD_GUIDE_LINES = [
  { topPercent: 16, label: '5.5H' },
  { topPercent: 25, label: '5.0H' },
  { topPercent: 37, label: '4.0H' },
  { topPercent: 52, label: '3.0H' },
  { topPercent: 68, label: '2.0H' },
  { topPercent: 86, label: '0.0H' },
];

export function BaseHeroTurnaround({ onOpenLightbox }: BaseHeroTurnaroundProps) {
  const [selectedPassportId, setSelectedPassportId] = useState<string>('CH-01-BODY-REDHEAD');
  const [selectedBuildPreview, setSelectedBuildPreview] = useState<
    'BUILD-A' | 'BUILD-B' | 'CH-01-BODY-REDHEAD'
  >('CH-01-BODY-REDHEAD');
  const [showHeadGuides, setShowHeadGuides] = useState<boolean>(true);
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [tripoStatus, setTripoStatus] = useState<Record<string, 'idle' | 'working' | 'done'>>({});

  // Кастомизация и параметры фигуры
  const [selectedSkin, setSelectedSkin] = useState(CUSTOMIZATION_OPTIONS.skinTones[1].name);
  const [selectedHairColor, setSelectedHairColor] = useState(
    CUSTOMIZATION_OPTIONS.hairColors[0].name
  );
  const [selectedHairstyle, setSelectedHairstyle] = useState(
    CUSTOMIZATION_OPTIONS.hairstyles[0]
  );
  const [selectedBodyType, setSelectedBodyType] = useState<'slim' | 'medium' | 'stocky'>('slim');
  const [heroHeightMeters, setHeroHeightMeters] = useState<number>(1.75);
  const [selectedSlotId, setSelectedSlotId] = useState<
    'helmet' | 'chest' | 'gloves' | 'pants' | 'boots' | 'back'
  >('helmet');

  const activeSheet =
    HERO_PASSPORT_SHEETS.find((s) => s.id === selectedPassportId) ??
    HERO_PASSPORT_SHEETS[0];

  const activeBodyPreset =
    BODY_TYPE_PRESETS.find((b) => b.id === selectedBodyType) ?? BODY_TYPE_PRESETS[0];

  const activeSlotRule =
    EQUIPMENT_SLOT_RULES.find((r) => r.slotId === selectedSlotId) ??
    EQUIPMENT_SLOT_RULES[0];

  const headUnitCm = Math.round((heroHeightMeters / HERO_HEAD_COUNT) * 1000) / 10;

  const handleTripoExport = async (id: string, src: string) => {
    setTripoStatus((prev) => ({ ...prev, [id]: 'working' }));
    try {
      await downloadTripoSquareTiles(src, id);
      setTripoStatus((prev) => ({ ...prev, [id]: 'done' }));
      window.setTimeout(() => {
        setTripoStatus((prev) => ({ ...prev, [id]: 'idle' }));
      }, 2200);
    } catch {
      setTripoStatus((prev) => ({ ...prev, [id]: 'idle' }));
    }
  };

  return (
    <section
      id="hero-turnaround"
      aria-labelledby="hero-turnaround-heading"
      className="scroll-mt-20 rounded-lg border border-[#E2DED5] bg-white p-6 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAE6DC] pb-4 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[#9A3412] uppercase">
            Раздел 02 · Персонаж (Шаг 1: Лицо утверждено → Шаг 2: Выбран Вариант Р)
          </p>
          <h2
            id="hero-turnaround-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1C1917]"
          >
            Выбранный Вариант Р (плоские обтягивающие трусы), сравнение с А / Б и паспорт CH-01..CH-02
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => setShowHeadGuides((v) => !v)}
            aria-pressed={showHeadGuides}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-semibold transition-colors ${
              showHeadGuides
                ? 'border-[#9A3412] bg-[#9A3412]/10 text-[#9A3412]'
                : 'border-[#D6D1C7] bg-[#FAF9F6] text-[#44403C] hover:bg-[#EAE6DC]'
            }`}
          >
            <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
            Разметка 5.5H
          </button>
          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            aria-pressed={showGrid}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-semibold transition-colors ${
              showGrid
                ? 'border-[#9A3412] bg-[#9A3412]/10 text-[#9A3412]'
                : 'border-[#D6D1C7] bg-[#FAF9F6] text-[#44403C] hover:bg-[#EAE6DC]'
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
            Сетка
          </button>
        </div>
      </div>

      {/* Шаг 2: Выбранный Вариант Р в плоских обтягивающих трусах + архивные пробы А и Б */}
      <div
        id="body-builds-step2"
        data-testid="body-builds-step2"
        className="mt-6 scroll-mt-20 rounded-lg border-2 border-[#9A3412]/40 bg-[#FAF8F4] p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DED5] pb-3">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#9A3412] uppercase">
              Шаг 2 · Выбран Вариант Р (плоские обтягивающие трусы · 9:16)
            </p>
            <h3 className="mt-0.5 text-base font-bold text-[#1C1917]">
              Вариант Р: тело рыжего эталона 1-в-1 + плоские гладкие трусы для 3D-генерации
            </h3>
            <p className="mt-0.5 text-xs text-[#57534E]">
              Точка отката сохранена (тег <code className="font-mono text-[#9A3412]">checkpoint-pre-redhead-body</code>).
              Справа — утверждаемый Вариант Р: трусы заменены на плоские обтягивающие по контуру тела без
              складок и выступающего пояса, чтобы не мешать генерации 3D-модели.
            </p>
          </div>
          <span className="rounded bg-[#3F6212] px-3 py-1 font-mono text-xs font-semibold text-white">
            Вариант Р выбран (плоские обтягивающие трусы) · готов к Шагу 3
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {[...BODY_TRIAL_PLANS, HERO_REDHEAD_BODY_TRANSFER].map((plan) => {
            const isRedheadTransfer = plan.id === 'CH-01-BODY-REDHEAD';
            const isPicked = selectedBuildPreview === plan.id;
            const sheetId = isRedheadTransfer
              ? 'CH-01-BODY-REDHEAD'
              : plan.id === 'BUILD-A'
                ? 'CH-01-BUILD-A'
                : 'CH-01-BUILD-B';
            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between overflow-hidden rounded-md border bg-white transition-colors ${
                  isPicked ? 'border-[#9A3412] ring-2 ring-[#9A3412]/25' : 'border-[#D6D1C7]'
                }`}
              >
                <div>
                  <div className="aspect-[9/16] w-full max-h-[540px] bg-[#808285]">
                    <img
                      src={plan.imageSrc}
                      alt={plan.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain bg-[#808285]"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#9A3412]">
                        Вариант {plan.letter} · 9:16
                      </span>
                      <span className="rounded bg-[#EAE6DC] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1C1917]">
                        {plan.status}
                      </span>
                    </div>
                    <h4 className="mt-1 text-sm font-bold text-[#1C1917]">{plan.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#44403C]">{plan.bodyRef}</p>
                    <p className="mt-1 text-[11px] text-[#78716C]">{plan.hairSpec}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE6DC] bg-[#FAF9F6] px-4 py-2.5 no-print">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedBuildPreview(plan.id as 'BUILD-A' | 'BUILD-B' | 'CH-01-BODY-REDHEAD');
                      setSelectedPassportId(sheetId);
                    }}
                    aria-pressed={isPicked}
                    className={`cursor-pointer rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                      isPicked
                        ? 'bg-[#9A3412] text-white'
                        : 'border border-[#D6D1C7] bg-white text-[#1C1917] hover:bg-[#EAE6DC]'
                    }`}
                  >
                    {isPicked ? `Предпросмотр (${plan.letter})` : `Выбрать ${plan.letter}`}
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLightbox({
                          id: sheetId,
                          title: plan.title,
                          subtitle: plan.subtitle,
                          imageSrc: plan.imageSrc,
                          dimensionsMeters: 'Рост 1.75 м · 9:16 спереди',
                          notes: [plan.bodyRef, plan.hairSpec],
                        })
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#D6D1C7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
                    >
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      Увеличить
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadSingleAssetImage(
                          plan.imageSrc,
                          isRedheadTransfer
                            ? 'hero_variant_p_flat_briefs.jpg'
                            : plan.id === 'BUILD-A'
                              ? 'hero_build_a_slim.jpg'
                              : 'hero_build_b_muscular.jpg'
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#D6D1C7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
                    >
                      <Download className="h-3 w-3" aria-hidden="true" />
                      Скачать
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Шаг 1 (Утверждено): Лицо героя 1:1 с глазами по eyes_ref и взглядом прямо */}
      <div
        id="hero-face-step1"
        data-testid="hero-face-step1"
        className="mt-5 scroll-mt-20 rounded-lg border border-[#D6D1C7] bg-[#FAF9F6] p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DED5] pb-3">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#3F6212] uppercase">
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Шаг 1 · Утверждённое лицо 1:1 (взгляд прямо по центру, рот закрыт)
            </p>
            <h3 className="mt-0.5 text-base font-bold text-[#1C1917]">
              {HERO_FACE_STEP1.title}
            </h3>
            <p className="mt-0.5 text-xs text-[#57534E]">{HERO_FACE_STEP1.subtitle}</p>
          </div>
          <span className="rounded bg-[#3F6212] px-3 py-1 font-mono text-xs font-semibold text-white">
            Шаг 1 · Утверждено
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          <div className="overflow-hidden rounded-md border border-[#D6D1C7] bg-white lg:col-span-4">
            <div className="aspect-square w-full bg-[#808285]">
              <img
                src={HERO_FACE_STEP1.imageSrc}
                alt={HERO_FACE_STEP1.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE6DC] bg-[#FAF9F6] px-3.5 py-2 no-print">
              <span className="font-mono text-[11px] font-bold text-[#9A3412]">
                {HERO_FACE_STEP1.id} · 1:1
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      id: HERO_FACE_STEP1.id,
                      title: HERO_FACE_STEP1.title,
                      subtitle: HERO_FACE_STEP1.subtitle,
                      imageSrc: HERO_FACE_STEP1.imageSrc,
                      dimensionsMeters: 'Портрет 1:1 · взгляд прямо · без бороды',
                      notes: HERO_FACE_STEP1.notes,
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#D6D1C7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
                >
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  Увеличить
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadSingleAssetImage(HERO_FACE_STEP1.imageSrc, 'hero_face_centered.jpg')
                  }
                  className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#D6D1C7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
                >
                  <Download className="h-3 w-3" aria-hidden="true" />
                  Скачать
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-md border border-[#E2DED5] bg-white p-4 lg:col-span-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="w-32 shrink-0 overflow-hidden rounded border border-[#D6D1C7] bg-[#8E9196]">
                <img
                  src={HERO_FACE_STEP1.eyesRefSrc}
                  alt="Эталон глаз eyes_ref.png"
                  referrerPolicy="no-referrer"
                  className="h-20 w-full object-contain bg-[#8E9196]"
                />
              </div>
              <div>
                <p className="font-mono text-[11px] font-bold text-[#9A3412] uppercase">
                  Эталон глаз · eyes_ref.png + центровка взгляда
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#44403C]">
                  Округлая форма глаз, яркая синяя радужка, тёмный зрачок и белый блик строго по
                  центру каждого глаза (взгляд прямо перед собой). Нейтральное выражение с
                  закрытым ртом перенесено в оба телосложения Шага 2.
                </p>
              </div>
            </div>
            <ul className="mt-3 space-y-1.5 border-t border-[#EAE6DC] pt-3 text-xs leading-relaxed text-[#44403C]">
              {HERO_FACE_STEP1.notes.map((note) => (
                <li key={note}>• {note}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Выбор листа паспорта (Шаги 2 и 3) */}
      <div
        role="tablist"
        aria-label="Листы паспорта персонажа"
        className="mt-6 flex flex-wrap gap-2 no-print"
      >
        {HERO_PASSPORT_SHEETS.map((sheet) => {
          const isSelected = sheet.id === activeSheet.id;
          return (
            <button
              key={sheet.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedPassportId(sheet.id)}
              className={`cursor-pointer rounded border px-3 py-2 text-left text-xs transition-colors ${
                isSelected
                  ? 'border-[#1C1917] bg-[#1C1917] text-[#F6F5F1]'
                  : 'border-[#D6D1C7] bg-[#FAF9F6] text-[#1C1917] hover:bg-[#EAE6DC]'
              }`}
            >
              <span className="font-mono font-bold">{sheet.id}</span>
              <span className="ml-2 font-medium">{sheet.title.split(' (')[0]}</span>
              <span className="ml-2 font-mono text-[10px] opacity-75">· {sheet.status}</span>
            </button>
          );
        })}
      </div>

      {/* Активный лист паспорта */}
      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div
            className={`relative overflow-hidden rounded-lg border border-[#D6D1C7] ${
              activeSheet.aspect === '1:1' || activeSheet.aspect === '9:16'
                ? 'bg-[#808285]'
                : 'bg-[#8E9196]'
            }`}
          >
            {activeSheet.imageSrc ? (
              <img
                src={activeSheet.imageSrc}
                alt={`${activeSheet.id} — ${activeSheet.title}`}
                referrerPolicy="no-referrer"
                className={`w-full object-contain ${
                  activeSheet.aspect === '9:16'
                    ? 'mx-auto max-h-[560px]'
                    : activeSheet.aspect === '1:1'
                      ? 'mx-auto max-h-[520px]'
                      : 'aspect-video'
                }`}
              />
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#C9CBCE] p-6 text-center">
                <span className="rounded bg-[#1C1917] px-2.5 py-1 font-mono text-xs font-bold text-white">
                  {activeSheet.id} · {activeSheet.status}
                </span>
                <p className="mt-3 text-sm font-bold text-[#1C1917]">{activeSheet.title}</p>
                <p className="mt-1 max-w-md text-xs text-[#44403C]">{activeSheet.subtitle}</p>
                <p className="mt-2 font-mono text-[11px] text-[#9A3412]">
                  Будет сгенерировано по плану Шагов 3–4 на базе Варианта Р после вашего подтверждения
                </p>
              </div>
            )}

            {showGrid && activeSheet.imageSrc && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 studio-grid-overlay"
              />
            )}

            {showHeadGuides && activeSheet.isTurnaround && activeSheet.imageSrc && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="grid h-full grid-cols-4">
                  {['Front (Фронт)', 'Left (Левый бок)', 'Back (Спина)', 'Right (Правый бок)'].map(
                    (colLabel) => (
                      <div
                        key={colLabel}
                        className="relative border-r border-dashed border-white/30 last:border-r-0"
                      >
                        <span className="absolute top-2 left-2 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                          {colLabel}
                        </span>
                      </div>
                    )
                  )}
                </div>
                {HEAD_GUIDE_LINES.map((guide) => (
                  <div
                    key={guide.label}
                    style={{ top: `${guide.topPercent}%` }}
                    className="absolute inset-x-0 border-t border-dashed border-amber-200/70"
                  >
                    <span className="ml-2 inline-block bg-black/65 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-200">
                      {guide.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-[#57534E]">
              <span className="font-mono font-bold text-[#1C1917]">{activeSheet.id}</span> ·{' '}
              {activeSheet.subtitle}
            </div>

            {activeSheet.imageSrc && (
              <div className="flex flex-wrap items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      id: activeSheet.id,
                      title: activeSheet.title,
                      subtitle: activeSheet.subtitle,
                      imageSrc: activeSheet.imageSrc!,
                      isTurnaround: activeSheet.isTurnaround,
                      dimensionsMeters: activeSheet.dimensionsMeters,
                      notes: activeSheet.notes,
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#D6D1C7] bg-[#FAF9F6] px-3 py-1.5 text-xs font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Увеличить
                </button>

                <button
                  type="button"
                  onClick={() =>
                    downloadSingleAssetImage(activeSheet.imageSrc!, `${activeSheet.id}.jpg`)
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#D6D1C7] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Скачать
                </button>

                {activeSheet.isTurnaround && (
                  <button
                    type="button"
                    onClick={() => handleTripoExport(activeSheet.id, activeSheet.imageSrc!)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[#9A3412] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#7C2D12]"
                  >
                    {tripoStatus[activeSheet.id] === 'done' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        4 PNG сохранены
                      </>
                    ) : (
                      <>
                        <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
                        {tripoStatus[activeSheet.id] === 'working'
                          ? 'Нарезка...'
                          : 'Скачать для Tripo'}
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Справка по активному листу */}
        <div className="flex flex-col justify-between rounded-md border border-[#E2DED5] bg-[#FAF9F6] p-4 lg:col-span-4">
          <div className="space-y-4">
            <div>
              <p className="font-mono text-[11px] font-semibold text-[#9A3412] uppercase">
                Спецификация листа · {activeSheet.status}
              </p>
              <h3 className="mt-1 text-base font-bold text-[#1C1917]">{activeSheet.title}</h3>
              <p className="mt-1 font-mono text-xs text-[#44403C] tabular-nums">
                Габариты: {activeSheet.dimensionsMeters}
              </p>
            </div>

            <ul className="space-y-2 border-t border-[#EAE6DC] pt-3 text-xs leading-relaxed text-[#44403C]">
              {activeSheet.notes.map((note) => (
                <li key={note}>• {note}</li>
              ))}
            </ul>

            <div className="border-t border-[#EAE6DC] pt-3">
              <p className="text-[11px] font-bold tracking-wide text-[#57534E] uppercase">
                Материалы и цвета листа
              </p>
              <ul className="mt-2 space-y-1.5 text-xs">
                {activeSheet.materials.map((m) => (
                  <li key={m.part} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-[#1C1917]">
                      <span
                        className="h-3.5 w-3.5 rounded-sm border border-[#C7C1B5]"
                        style={{ backgroundColor: m.hex }}
                      />
                      {m.part}
                    </span>
                    <span className="font-mono text-[11px] text-[#57534E]">{m.hex}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-4 border-t border-[#EAE6DC] pt-3 text-[11px] text-[#57534E]">
            Кнопка «Скачать для Tripo» режет 16:9 turnaround на 4 квадратных PNG (front, left, back,
            right) с доливкой фона.
          </p>
        </div>
      </div>

      {/* Миниатюры всех листов паспорта */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 no-print">
        {HERO_PASSPORT_SHEETS.map((sheet) => {
          const isCurrent = sheet.id === activeSheet.id;
          return (
            <button
              key={sheet.id}
              type="button"
              onClick={() => setSelectedPassportId(sheet.id)}
              className={`cursor-pointer overflow-hidden rounded-md border text-left transition-colors ${
                isCurrent
                  ? 'border-[#9A3412] ring-1 ring-[#9A3412]'
                  : 'border-[#D6D1C7] hover:border-[#78716C]'
              }`}
            >
              <div className="aspect-video w-full bg-[#C9CBCE]">
                {sheet.imageSrc ? (
                  <img
                    src={sheet.imageSrc}
                    alt={sheet.id}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain bg-[#808285]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-[#C9CBCE] px-2 text-center font-mono text-[11px] font-semibold text-[#57534E]">
                    {sheet.status}
                  </div>
                )}
              </div>
              <div className="bg-[#FAF9F6] px-2.5 py-1.5">
                <p className="font-mono text-[11px] font-bold text-[#1C1917]">{sheet.id}</p>
                <p className="truncate text-[11px] text-[#57534E]">
                  {sheet.title.split(' (')[0]}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Настройка внешности, роста 1.65-1.85 м и карта слотов */}
      <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#EAE6DC] pt-6 lg:grid-cols-12">
        {/* Кастомизация внешности и фигуры */}
        <div className="space-y-5 rounded-md border border-[#E2DED5] bg-[#FAF9F6] p-5 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-[#EAE6DC] pb-3">
            <h3 className="inline-flex items-center gap-2 text-sm font-bold text-[#1C1917]">
              <Sliders className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
              Настройки персонажа и роста (CH-02 / CH-03)
            </h3>
            <span className="font-mono text-xs font-bold text-[#9A3412] tabular-nums">
              {heroHeightMeters.toFixed(2)} м ({headUnitCm} см/гол.)
            </span>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="hero-height-slider" className="font-semibold text-[#1C1917]">
                Ползунок роста игрока (по умолчанию 1.75 м)
              </label>
              <span className="font-mono text-[#57534E] tabular-nums">
                1.65 – 1.85 м (5.5H)
              </span>
            </div>
            <input
              id="hero-height-slider"
              type="range"
              min={1.65}
              max={1.85}
              step={0.01}
              value={heroHeightMeters}
              onChange={(e) => setHeroHeightMeters(Number(e.target.value))}
              className="mt-2 w-full accent-[#9A3412]"
            />
          </div>

          <div>
            <p className="text-xs font-semibold text-[#1C1917]">3 варианта телосложения</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {BODY_TYPE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setSelectedBodyType(preset.id)}
                  className={`cursor-pointer rounded border px-2.5 py-2 text-left text-xs transition-colors ${
                    selectedBodyType === preset.id
                      ? 'border-[#1C1917] bg-[#1C1917] text-white'
                      : 'border-[#D6D1C7] bg-white text-[#1C1917] hover:bg-[#EAE6DC]'
                  }`}
                >
                  <span className="block font-semibold">{preset.name.split(' (')[0]}</span>
                  <span className="block font-mono text-[10px] opacity-80">
                    плечи ×{preset.scaleShoulder}
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-[11px] text-[#57534E]">
              {activeBodyPreset.polyAdjustment}: {activeBodyPreset.note}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-[#1C1917]">
                7 оттенков кожи: <span className="font-normal text-[#57534E]">{selectedSkin}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {CUSTOMIZATION_OPTIONS.skinTones.map((tone) => (
                  <button
                    key={tone.name}
                    type="button"
                    title={tone.name}
                    aria-label={tone.name}
                    onClick={() => setSelectedSkin(tone.name)}
                    style={{ backgroundColor: tone.hex }}
                    className={`h-7 w-7 cursor-pointer rounded-sm border ${
                      selectedSkin === tone.name
                        ? 'border-[#1C1917] ring-2 ring-[#9A3412] ring-offset-1'
                        : 'border-[#C7C1B5]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#1C1917]">
                7 цветов волос:{' '}
                <span className="font-normal text-[#57534E]">{selectedHairColor}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {CUSTOMIZATION_OPTIONS.hairColors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    aria-label={c.name}
                    onClick={() => setSelectedHairColor(c.name)}
                    style={{ backgroundColor: c.hex }}
                    className={`h-7 w-7 cursor-pointer rounded-sm border ${
                      selectedHairColor === c.name
                        ? 'border-[#1C1917] ring-2 ring-[#9A3412] ring-offset-1'
                        : 'border-[#C7C1B5]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="hairstyle-select" className="block text-xs font-semibold text-[#1C1917]">
                8 сменных причёсок
              </label>
              <select
                id="hairstyle-select"
                value={selectedHairstyle}
                onChange={(e) => setSelectedHairstyle(e.target.value)}
                className="mt-1.5 w-full rounded border border-[#D6D1C7] bg-white px-2.5 py-1.5 text-xs text-[#1C1917]"
              >
                {CUSTOMIZATION_OPTIONS.hairstyles.map((style) => (
                  <option key={style} value={style}>
                    {style}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded border border-[#D6D1C7] bg-white px-3 py-2">
              <p className="text-xs font-semibold text-[#1C1917]">Борода базового героя</p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#57534E]">
                {CUSTOMIZATION_OPTIONS.beardRule}
              </p>
            </div>
          </div>
        </div>

        {/* Схема 6 слотов и правила скрытия тела */}
        <div className="space-y-4 rounded-md border border-[#E2DED5] bg-[#FAF9F6] p-5 lg:col-span-6">
          <div className="border-b border-[#EAE6DC] pb-3">
            <h3 className="text-sm font-bold text-[#1C1917]">
              6 слотов экипировки, сокеты и скрытие зон тела
            </h3>
            <p className="mt-0.5 text-xs text-[#57534E]">
              Выберите слот для проверки точки крепления, скрытия меша и зазоров анимации лука.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {EQUIPMENT_SLOT_RULES.map((slot) => {
              const isSelected = slot.slotId === selectedSlotId;
              return (
                <button
                  key={slot.slotId}
                  type="button"
                  onClick={() => setSelectedSlotId(slot.slotId)}
                  className={`cursor-pointer rounded border px-3 py-2 text-left text-xs transition-colors ${
                    isSelected
                      ? 'border-[#9A3412] bg-[#9A3412] text-white'
                      : 'border-[#D6D1C7] bg-white text-[#1C1917] hover:bg-[#EAE6DC]'
                  }`}
                >
                  <span className="block font-semibold">{slot.label.split(' (')[0]}</span>
                  <span className="block font-mono text-[10px] opacity-80">{slot.slotId}</span>
                </button>
              );
            })}
          </div>

          <dl className="divide-y divide-[#EAE6DC] rounded border border-[#E2DED5] bg-white px-4 text-xs">
            <div className="py-2.5">
              <dt className="font-mono text-[11px] font-semibold text-[#9A3412]">
                Сокет крепления
              </dt>
              <dd className="mt-0.5 font-mono text-[#1C1917]">{activeSlotRule.socket}</dd>
            </div>
            <div className="py-2.5">
              <dt className="font-mono text-[11px] font-semibold text-[#57534E]">
                Скрываемые зоны тела
              </dt>
              <dd className="mt-0.5 text-[#1C1917]">{activeSlotRule.hidesBodyZones}</dd>
            </div>
            <div className="py-2.5">
              <dt className="font-mono text-[11px] font-semibold text-[#57534E]">
                Правило для 3D и анимаций
              </dt>
              <dd className="mt-0.5 leading-relaxed text-[#44403C]">{activeSlotRule.rule}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
