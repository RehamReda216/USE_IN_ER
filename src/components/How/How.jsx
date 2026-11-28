import "./How.css";
export default function How() {
  return (
    <section
      className="sec sec--how"
      id="how"
      aria-labelledby="how-title"
      hidden
    >
      <div className="head">
        <div>
          <span className="kicker">الفكرة في ثلاث خطوات</span>
          <h2 id="how-title">كيف تعمل المنصة؟</h2>
        </div>
        <p>ابدأ من الحالة، واتبع مساراً منظماً حتى القرار.</p>
      </div>
      <div className="grid3">
        <article className="card lime">
          <span className="num">01</span>
          <h3>ابدأ فوراً</h3>
          <p>أول حالة في وضع الزائر، بلا حساب ولا تعقيد.</p>
        </article>
        <article className="card vio">
          <span className="num">02</span>
          <h3>فكّر واربط الفحوصات</h3>
          <p>
            <span className="en">
              Plan → Scan × 3 → Connect → Decide → Reassess
            </span>{" "}
            مع تغذية راجعة فورية.
          </p>
        </article>
        <article className="card mint">
          <span className="num">03</span>
          <h3>احفظ تقدمك</h3>
          <p>
            حساب بضغطة واحدة لمتابعة الحالات والـ 100 سؤال في جلسات من 4–5
            دقائق.
          </p>
        </article>
      </div>
    </section>
  );
}
