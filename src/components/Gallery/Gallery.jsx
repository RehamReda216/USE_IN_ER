import "./Gallery.css";
export default function Gallery() {
  return (
    <section
      className="sec sec--compact wk"
      id="gallery"
      aria-labelledby="gallery-title"
    >
      <div className="head dec">
        <div>
          <span className="kicker">من داخل الورشة</span>
          <h2 id="gallery-title">
            تطبيق عملي، <span className="hl">مش شرح نظري</span>
          </h2>
        </div>
        <p>
          تدريب واقعي على متطوعين حقيقيين. محطة بمحطة، بإشراف مباشر من الدكتور.
        </p>
      </div>
      <div className="pr g12">
        <figure className="pr-main c6 m-0 overflow-hidden rounded-[28px] border-4 border-surface bg-[var(--mint)] shadow-[var(--shadow)] h-[400px]">
          <video
            id="prVideo"
            className="block h-full w-full object-cover object-center pointer-events-none"
            muted
            playsInline
            preload="metadata"
            poster="/assets/video-edited-soft-flash-poster.jpg"
            aria-label="متدربون يتابعون المحاضرة في قاعة الورشة"
          >
            <source
              src="/assets/video-edited-soft-flash.mp4"
              type="video/mp4"
            />
            <div
              className="pi inline-style-30"
              role="img"
              aria-label="متدربون يتابعون المحاضرة في قاعة الورشة"
            />
          </video>
        </figure>
        <div className="pr-side c6 grid gap-[var(--gap-s)]">
          <figure className="pr-a m-0 overflow-hidden rounded-[28px] border-4 border-surface bg-[var(--mint)] shadow-[var(--shadow)]">
            <div
              className="pi inline-style-31"
              role="img"
              aria-label="محاضرة تعريفية عن استخدام جهاز الصدمات AED"
            />
          </figure>
          <div className="relative z-[1] flex flex-col justify-end gap-1 ms-[-28px] rounded-[28px] bg-white px-5 py-[18px] text-teal shadow-[0_18px_36px_-20px_#0b3b3570] rotate-[-1.2deg]">
            <span className="tag en absolute top-4 text-[12px] font-semibold text-teal">Hands-on</span>
            <b className="text-[34px] font-extrabold leading-[1.2] text-teal">6 محطات</b>
            <small className="text-[13.5px] font-medium text-teal">تدريب عملي بإشراف، موزّعة على 6 ساعات</small>
          </div>
          <figure className="pr-c m-0 overflow-hidden rounded-[28px] border-4 border-surface bg-[var(--mint)] shadow-[var(--shadow)]">
            <div
              className="pi inline-style-32"
              role="img"
              aria-label="تدريب عملي على الضغطات الصدرية على مانيكان"
            />
          </figure>
          <figure className="pr-b m-0 overflow-hidden rounded-[28px] border-4 border-surface bg-[var(--mint)] shadow-[var(--shadow)]">
            <div
              className="pi inline-style-33"
              role="img"
              aria-label="فريق التدريب في ركن مبادرة معاً لأجل قلب ينبض"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
