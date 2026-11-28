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
          <span className="kicker font-medium text-[#27504a] dark:text-ink">لماذا هذا الكورس؟</span>
          <h2 className="font-extrabold text-ink" id="features-title">
            ما الذي <mark className="rounded-[0.32em] bg-lime px-[0.3em] text-teal">يُميّز</mark> <span className="en">USE in ER</span>؟
          </h2>
        </div>
        <p className="max-w-[340px] text-[15px] text-muted">من صورة السونار إلى القرار بجانب السرير، بمسار تدريبي واضح ومتصل.</p>
      </div>
      <div className="s2-row grid grid-cols-[repeat(12,minmax(0,1fr))] items-center gap-[var(--gap)] py-8">
        <figure className="vis vis-probe c5 m-0 aspect-[4/3] overflow-hidden rounded-[28px] border-[6px] border-white bg-[var(--mint)] shadow-[var(--shadow)]">
          <div
            className="vp h-full w-full"
            role="img"
            aria-label="مسبار سونار على ذراع متدرب أثناء الفحص"
          />
        </figure>
        <figure className="vis vis-book c4 m-0 aspect-[4/3] overflow-hidden rounded-[28px] border-[6px] border-white bg-[var(--mint)] shadow-[var(--shadow)]">
          <img
            src="/assets/images/image-004.jpg"
            alt="دليل المتدرب المصوّر مفتوحاً مع قلم تمييز"
            className="block h-full w-full object-cover"
            loading="lazy"
          />
        </figure>
        <div className="s2-lime c3 grid gap-1 rounded-[28px] bg-lime px-5 py-[22px] text-teal shadow-[var(--shadow)]">
          <b className="text-[52px] font-extrabold leading-none en">6</b>
          <span className="text-[20px] font-extrabold leading-[1.4]">ساعات تطبيق عملي</span>
          <small className="text-[13.5px] text-[#3f5a52]">تدريب مباشر وإشراف كامل</small>
        </div>
      </div>
      <div className="s2-items g12 mt-[var(--s4)]">
        <article className="s2-i c5 relative">
          <i className="num mb-[14px] grid h-9 w-9 place-items-center rounded-full bg-lime text-[13px] font-bold not-italic text-teal">1</i>
          <span className="block text-right font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#587c73] [direction:ltr]">01 / Data</span>
          <h3 className="my-1 mb-2 text-[22px]">تفسير بيانات السونار</h3>
          <p className="text-[15px] leading-[1.8] text-muted">
            تميّز الطبيعي من غير الطبيعي، وتفهم حدود الصورة، وتربطها بقية بيانات
            المريض.
          </p>
        </article>
        <article className="s2-i c4 relative">
          <i className="num mb-[14px] grid h-9 w-9 place-items-center rounded-full bg-violet text-[13px] font-bold not-italic text-teal">2</i>
          <span className="block text-right font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#587c73] [direction:ltr]">02 / Hybrid</span>
          <h3 className="my-1 mb-2 text-[22px]">نموذج هجين مستمر</h3>
          <p className="text-[15px] leading-[1.8] text-muted">
            تجربة قبل الورشة، تطبيق حضوري، ثم مراجعة قصيرة تثبّت المعلومة بعدها.
          </p>
        </article>
        <article className="s2-i c3 relative">
          <i className="num mb-[14px] grid h-9 w-9 place-items-center rounded-full bg-lime text-[13px] font-bold not-italic text-teal">3</i>
          <span className="block text-right font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#587c73] [direction:ltr]">03 / Pathway</span>
          <h3 className="my-1 mb-2 text-[22px]">رحلة تفكير منظّمة</h3>
          <p className="text-[15px] leading-[1.8] text-muted">خمس خطوات تحوّل الأسئلة الجافة إلى تجربة سريرية متكاملة.</p>
        </article>
      </div>
    </section>
  );
}
