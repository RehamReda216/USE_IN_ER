import "./Workshop.css";
export default function Workshop() {
  const segments = [
    ["seg--foundation", "01", "Foundations", "الجهاز والبروبس", "55 دقيقة"],
    ["seg--efast", "02", "eFAST", "", "55 دقيقة"],
    ["seg--cardiac", "03", "Cardiac POCUS", "", "55 دقيقة"],
    ["seg--break", "", "", "", "استراحة 15 دقيقة"],
    ["seg--lung", "04", "Lung & Pleura", "", "55 دقيقة"],
    ["seg--ivc", "05", "IVC Assessment", "& Great Vessels", "55 دقيقة"],
    ["seg--kidney", "06", "Kidney & Bladder", "", "55 دقيقة"],
    ["seg--review", "", "", "", "مراجعة 15 دقيقة"],
  ];
  const cards = [
    [
      "gcard--manual",
      "01",
      "دليل المتدرب المصوّر، 55 صفحة",
      "M5 4a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zM9 8h6M9 12h6M9 16h3",
    ],
    ["gcard--bank", "02", "بنك أسئلة و6 حالات فيديو تفاعلية", "rect"],
    ["gcard--checklist", "03", "قائمة المراجعة العملية", "rect"],
    [
      "gcard--template",
      "04",
      "قالب التقرير الطبي الموحّد",
      "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4",
    ],
  ];
  return (
    <section
      className="sec sec--compact plan"
      id="workshop"
      aria-labelledby="workshop-title"
    >
      <div className="head">
        <div>
          <span className="kicker">من الأساسيات إلى القرار</span>
          <h2 id="workshop-title">خطة الورشة التدريبية</h2>
        </div>
        <p>ورشة مكثفة مدتها 6 ساعات، بترتيب واضح من الأساسيات إلى الحالات.</p>
      </div>
      <div className="tl">
        <div className="tl-body">
          <div className="ticks" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5, 6].map((n) => (
              <span key={n}>
                <b>{n}</b>
              </span>
            ))}
          </div>
          <div className="segs">
            {segments.map((s, i) => (
              <button
                type="button"
                className={`seg ${s[0]}${i === 3 || i === 7 ? " sm" : ""}`}
                aria-label={`${s[2]} ${s[3]} · ${s[4]}`}
                key={i}
              >
                <span className="blk">
                  {s[1] && (
                    <>
                      <em className="n">{s[1]}</em>
                      <span className="ti">
                        <span className="en">{s[2]}</span>
                        {s[3] && <span>{s[3]}</span>}
                      </span>
                    </>
                  )}
                </span>
                <span
                  className={`dur${i === 3 || i === 7 ? " s" : ""}${i === 7 ? " rv" : ""}`}
                >
                  {s[4]}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="tl-ends">
          <span>بداية الورشة</span>
          <span>نهاية: 6 ساعات</span>
        </div>
      </div>
      <div className="plan-info g12">
        <div className="aud c4">
          <div className="lab">01 / Audience</div>
          <h3>لمن الورشة؟</h3>
          <div className="avs">
            {["طبيب امتياز", "طبيب مقيم", "متدرب"].map((label, i) => (
              <span
                className={`av av--${["intern", "resident", "trainee"][i]}`}
                tabIndex="0"
                role="img"
                aria-label={label}
                key={label}
              >
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <circle cx="32" cy="25" r="11" fill="currentColor" />
                  <path
                    d="M11 64c1-14 9-20 21-20s20 6 21 20z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            ))}
          </div>
          <ul className="aud-l">
            <li>
              <span>
                أطباء <b>الامتياز</b> والمقيمون
              </span>
            </li>
            <li>
              <span>
                الذين يريدون ربط صورة السونار <b>بالقرار&nbsp;السريري</b>{" "}
                في&nbsp;الطوارئ.
              </span>
            </li>
          </ul>
        </div>
        <div className="take c8">
          <div className="lab">02 / What you take home</div>
          <h3>ماذا ستحصل عليه؟</h3>
          <div className="take-grid">
            {cards.map((card) => (
              <article
                className={`gcard ${card[0]}`}
                tabIndex="0"
                key={card[1]}
              >
                <span className="gi">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {card[2] === "بنك أسئلة و6 حالات فيديو تفاعلية" ? (
                      <>
                        <rect x="3" y="4" width="18" height="12" rx="2" />
                        <path d="M10 8v4l3.5-2zM8 20h8M12 16v4" />
                      </>
                    ) : card[2] === "قائمة المراجعة العملية" ? (
                      <>
                        <rect x="4" y="3" width="16" height="18" rx="3" />
                        <path d="m8 8 1.5 1.5L12 7M8 15l1.5 1.5L12 13M14 8.5h2.5M14 15.5h2.5" />
                      </>
                    ) : (
                      <path d={card[3]} />
                    )}
                  </svg>
                </span>
                <span className="gn">{card[1]}</span>
                <h4>{card[2]}</h4>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
