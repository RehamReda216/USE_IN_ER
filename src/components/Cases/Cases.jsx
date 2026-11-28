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
      <div className="cs-head">
        <span className="kicker">مساحة التعلّم التفاعلي</span>
        <h2 id="cases-title">
          شبكة الحالات: <span className="hl2">10 مجانًا</span>
        </h2>
        <p>حالات قصيرة (4–5 دقائق) تناسب وقت المناوبة.</p>
      </div>
      <div className="cs-tool">
        <div className="cs-f" role="group" aria-label="تصفية الحالات">
          {[
            ["all", "كل الحالات"],
            ["n", "لم تبدأ"],
            ["p", "قيد التنفيذ"],
            ["d", "مكتملة"],
          ].map(([value, label]) => (
            <button
              type="button"
              className={filter === value ? "on" : ""}
              data-f={value}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              key={value}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="cs-cnt" aria-live="polite">
          يظهر <b id="csN">{visible.length}</b> من 10
        </span>
      </div>
      <div className="cs-grid" id="caseGrid">
        {visible.map((item) => (
          <button
            type="button"
            className="cs-card"
            data-case={item.index}
            data-st={item.status}
            onClick={() => onCase(item.index)}
            key={item.index}
          >
            <span
              className={`cs-img ${item.status === "d" || item.status === "p" ? "dk" : "lt"}`}
            >
              <img className="cs-ph" src={item.image} alt="" loading="lazy" />
              <i className="cs-n en">
                {String(item.index + 1).padStart(2, "0")}
              </i>
            </span>
            <span className="cs-body">
              <span className={`cs-chip ${item.status}`}>{item.progress}</span>
              <b>{item.title}</b>
              <span className="cs-p en">{item.protocol}</span>
              {item.status === "p" && (
                <span className="cs-bar">
                  <i />
                </span>
              )}
            </span>
          </button>
        ))}
      </div>
      <p className="cs-note">
        الحالات للتدريب فقط، ولا تُستخدم لتوجيه رعاية مريض حقيقي.
      </p>
    </section>
  );
}
