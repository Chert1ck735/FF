import { ASSUMPTIONS_LIST } from '../data/worldContentData';

export function AssumptionsSection() {
  return (
    <section
      id="assumptions"
      aria-labelledby="assumptions-heading"
      className="scroll-mt-20 rounded-lg border border-[#E2DED5] bg-white p-6 sm:p-8"
    >
      <div className="border-b border-[#EAE6DC] pb-4">
        <p className="font-mono text-xs font-semibold tracking-wider text-[#9A3412] uppercase">
          Раздел 12 · Допущения и фиксация решений
        </p>
        <h2
          id="assumptions-heading"
          className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1C1917]"
        >
          Журнал принятых допущений арт-дирекшена
        </h2>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {ASSUMPTIONS_LIST.map((item) => (
          <article
            key={item.number}
            className="rounded-md border border-[#E2DED5] bg-[#FAF9F6] p-4"
          >
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-bold text-[#9A3412]">
                {item.number}
              </span>
              <h3 className="text-sm font-bold text-[#1C1917]">{item.title}</h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#1C1917]">
              <span className="font-semibold">Решение:</span> {item.decision}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
              <span className="font-semibold text-[#44403C]">Обоснование:</span> {item.rationale}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
