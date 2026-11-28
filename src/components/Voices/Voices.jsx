import "./Voices.css";
export default function Voices() {
  return (
    <section
      className="sec sec--compact"
      id="voices"
      aria-labelledby="voices-title"
    >
      <div className="head dec">
        <div>
          <span className="kicker">آراء من حضر</span>
          <h2 id="voices-title">
            أول دفعة جرّبت، <span className="hl3">وقالت</span>
          </h2>
        </div>
        <p>انطباعات حقيقية بعد أسبوعين من الورشة، منشورة بموافقة وبلا أسماء.</p>
      </div>
      <div className="ts-row g12">
        <figure className="ts-c c6">
          <i className="ts-q" aria-hidden="true">
            ”
          </i>
          <blockquote>
            ورشة جميلة ومدرب هادئ ومرن، ومرونة من المنظمين في التعامل والتفاهم.
          </blockquote>
          <figcaption>مشارك في الدفعة الأولى</figcaption>
        </figure>
        <figure className="ts-c dk c6">
          <i className="ts-q" aria-hidden="true">
            ”
          </i>
          <blockquote>
            الشرح المبسّط والتطبيق، حتى الوصول لأفضل نتيجة.
          </blockquote>
          <figcaption>مشارك في الدفعة الأولى</figcaption>
        </figure>
      </div>
      <div className="ts-chips">
        <span className="ts-l">انطباعات حرّة كما كُتبت</span>
        <span className="chp l">رائع</span>
        <span className="chp">ممتازة</span>
        <span className="chp v">جيد جدًا</span>
        <span className="chp">لا بأس به</span>
      </div>
    </section>
  );
}
