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
        <figure className="pr-main c6">
          <video
            id="prVideo"
            className="pr-video"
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
        <div className="pr-side c6">
          <figure className="pr-a">
            <div
              className="pi inline-style-31"
              role="img"
              aria-label="محاضرة تعريفية عن استخدام جهاز الصدمات AED"
            />
          </figure>
          <div className="pr-lime">
            <span className="tag en">Hands-on</span>
            <b>6 محطات</b>
            <small>تدريب عملي بإشراف، موزّعة على 6 ساعات</small>
          </div>
          <figure className="pr-c">
            <div
              className="pi inline-style-32"
              role="img"
              aria-label="تدريب عملي على الضغطات الصدرية على مانيكان"
            />
          </figure>
          <figure className="pr-b">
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
