import "./Features.css";
export default function Features() {
  return (
    <section
      className="sec sec--compact feat"
      id="features"
      aria-labelledby="features-title"
    >
      <div className="head">
        <div>
          <span className="kicker">لماذا هذا الكورس؟</span>
          <h2 id="features-title">
            ما الذي <mark>يُميّز</mark> <span className="en">USE in ER</span>؟
          </h2>
        </div>
        <p>من صورة السونار إلى القرار بجانب السرير، بمسار تدريبي واضح ومتصل.</p>
      </div>
      <div className="s2-row">
        <figure className="vis vis-probe c5">
          <div
            className="vp"
            role="img"
            aria-label="مسبار سونار على ذراع متدرب أثناء الفحص"
          />
        </figure>
        <figure className="vis vis-book c4">
          <img
            src="/assets/images/image-004.jpg"
            alt="دليل المتدرب المصوّر مفتوحاً مع قلم تمييز"
            className="vis-book-image"
            loading="lazy"
          />
        </figure>
        <div className="s2-lime c3">
          <b className="en">6</b>
          <span>ساعات تطبيق عملي</span>
          <small>تدريب مباشر وإشراف كامل</small>
        </div>
      </div>
      <div className="s2-items g12">
        <article className="s2-i c5">
          <i className="num">1</i>
          <span className="eb">01 / Data</span>
          <h3>تفسير بيانات السونار</h3>
          <p>
            تميّز الطبيعي من غير الطبيعي، وتفهم حدود الصورة، وتربطها بقية بيانات
            المريض.
          </p>
        </article>
        <article className="s2-i c4">
          <i className="num v">2</i>
          <span className="eb">02 / Hybrid</span>
          <h3>نموذج هجين مستمر</h3>
          <p>
            تجربة قبل الورشة، تطبيق حضوري، ثم مراجعة قصيرة تثبّت المعلومة بعدها.
          </p>
        </article>
        <article className="s2-i c3">
          <i className="num">3</i>
          <span className="eb">03 / Pathway</span>
          <h3>رحلة تفكير منظّمة</h3>
          <p>خمس خطوات تحوّل الأسئلة الجافة إلى تجربة سريرية متكاملة.</p>
        </article>
      </div>
    </section>
  );
}
