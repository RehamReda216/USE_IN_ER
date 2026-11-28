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
      <div className="ts-row g12 relative items-center py-9">
        <figure className="ts-c c6 m-0 rotate-[1deg] rounded-[26px] bg-surface px-7 py-[26px] text-ink shadow-[var(--shadow)]">
          <i className="block h-[34px] text-left font-serif text-[52px] font-extrabold leading-none not-italic text-violet" aria-hidden="true">
            ”
          </i>
          <blockquote className="m-0 mb-4 text-[19px] font-bold leading-[1.9]">
            ورشة جميلة ومدرب هادئ ومرن، ومرونة من المنظمين في التعامل والتفاهم.
          </blockquote>
          <figcaption className="flex items-center gap-2 text-[13px] text-muted">مشارك في الدفعة الأولى</figcaption>
        </figure>
        <figure className="ts-c dk c6 m-0 rotate-[-1deg] rounded-[26px] bg-teal px-7 py-[26px] text-white shadow-[var(--shadow)]">
          <i className="block h-[34px] text-left font-serif text-[52px] font-extrabold leading-none not-italic text-lime" aria-hidden="true">
            ”
          </i>
          <blockquote className="m-0 mb-4 text-[19px] font-bold leading-[1.9]">
            الشرح المبسّط والتطبيق، حتى الوصول لأفضل نتيجة.
          </blockquote>
          <figcaption className="flex items-center gap-2 text-[13px] text-[#b9d4cb]">مشارك في الدفعة الأولى</figcaption>
        </figure>
      </div>
      <div className="mt-[var(--s3)] flex flex-wrap items-center gap-[10px]">
        <span className="me-[6px] text-[15px] text-muted">انطباعات حرّة كما كُتبت</span>
        <span className="rounded-full bg-lime px-5 py-2 text-[14px] font-bold text-teal shadow-[var(--shadow)]">رائع</span>
        <span className="rounded-full bg-surface px-5 py-2 text-[14px] font-bold text-ink shadow-[var(--shadow)]">ممتازة</span>
        <span className="rounded-full bg-violet px-5 py-2 text-[14px] font-bold text-teal shadow-[var(--shadow)]">جيد جدًا</span>
        <span className="rounded-full bg-surface px-5 py-2 text-[14px] font-bold text-ink shadow-[var(--shadow)]">لا بأس به</span>
      </div>
    </section>
  );
}
