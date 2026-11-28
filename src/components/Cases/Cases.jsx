import "./Cases.css";
import { useMemo, useState } from "react";
import { clinicalCases } from "../../data/cases";
export default function Cases({ onCase }) {
  const [filter, setFilter] = useState("all");
  const visible = useMemo(
    () =>
      clinicalCases
        .map((item, i) => ({ ...item, index: i }))
        .filter((item) => filter === "all" || item.status === filter),
    [filter],
  );
  return (
    <section
      className="sec sec--compact"
      id="cases"
      aria-labelledby="cases-title"
    >
      <div className="mb-[var(--s3)] text-center">
        <span className="kicker">مساحة التعلّم التفاعلي</span>
        <h2 className="text-[clamp(28px,3.6vw,40px)]" id="cases-title">
          شبكة الحالات: <span className="hl2">10 مجانًا</span>
        </h2>
        <p className="mt-[6px] text-muted">حالات قصيرة (4–5 دقائق) تناسب وقت المناوبة.</p>
      </div>
      <div className="mb-[var(--gap-s)] flex flex-wrap items-center justify-between gap-[var(--gap-s)] rounded-[22px] bg-surface px-4 py-3 shadow-[var(--shadow)]">
        <div className="flex flex-wrap gap-2" role="group" aria-label="تصفية الحالات">
          {[
            ["all", "كل الحالات"],
            ["n", "لم تبدأ"],
            ["p", "قيد التنفيذ"],
            ["d", "مكتملة"],
          ].map(([value, label]) => (
            <button
              type="button"
              className={`box-border cursor-pointer rounded-full border-0 bg-[var(--soft)] px-[18px] py-2 text-[14px] font-bold text-ink transition-colors duration-300 ${
                filter === value ? "bg-teal text-white" : ""
              }`}
              data-f={value}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              key={value}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="text-[14px] font-bold text-[var(--accent)]" aria-live="polite">
          يظهر <b id="csN">{visible.length}</b> من 10
        </span>
      </div>
      <div
        className="grid grid-cols-[repeat(5,minmax(0,1fr))] gap-[var(--gap-s)] max-[1000px]:grid-cols-[repeat(3,minmax(0,1fr))] max-[680px]:grid-cols-[repeat(2,minmax(0,1fr))]"
        id="caseGrid"
      >
        {visible.map((item) => (
          <button
            type="button"
            className="cs-card box-border grid grid-rows-[122px_1fr] cursor-pointer overflow-hidden rounded-[var(--r)] bg-surface shadow-[var(--shadow)] transition-transform duration-[350ms] hover:-translate-y-[3px]"
            data-case={item.index}
            data-st={item.status}
            onClick={() => onCase(item.index)}
            key={item.index}
          >
            <span
              className={`relative grid place-items-center overflow-hidden ${
                item.status === "d" || item.status === "p"
                  ? "bg-teal text-lime"
                  : "bg-[var(--mint)] text-teal"
              }`}
            >
              <img
                className="absolute inset-0 block h-full w-full object-cover object-center"
                src={item.image}
                alt=""
                loading="lazy"
              />
              <i className="absolute right-[10px] top-[10px] z-[1] rounded-[8px] bg-[#ffffffd9] px-2 py-[3px] text-[11px] font-bold not-italic text-teal en">
                {String(item.index + 1).padStart(2, "0")}
              </i>
            </span>
            <span className="grid content-start gap-[6px] p-[14px]">
              <span
                className={`justify-self-start rounded-full px-[10px] py-[3px] text-[11px] font-bold ${
                  item.status === "d"
                    ? "bg-teal text-white"
                    : item.status === "p"
                      ? "bg-lime text-teal"
                      : "bg-[var(--soft)] text-muted"
                }`}
              >
                {item.progress}
              </span>
              <b className="text-[15px] leading-[1.5] text-ink">{item.title}</b>
              <span className="text-right text-[12px] text-muted en">{item.protocol}</span>
              {item.status === "p" && (
                <span className="h-[5px] overflow-hidden rounded-[9px] bg-[var(--soft)]">
                  <i className="block h-full w-[40%] bg-violet" />
                </span>
              )}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-[var(--gap-s)] text-center text-[13px] text-muted">
        الحالات للتدريب فقط، ولا تُستخدم لتوجيه رعاية مريض حقيقي.
      </p>
    </section>
  );
}
