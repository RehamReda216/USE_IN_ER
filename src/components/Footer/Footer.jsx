export default function Footer() {
  return (
    <div className="wrap">
      <footer
        className="ft block mx-auto my-[var(--s5)] mb-[var(--s3)] rounded-[var(--r-lg)] bg-teal px-[var(--s4)] pt-[var(--s4)] pb-[var(--s3)] text-white shadow-none"
        aria-labelledby="footer-title"
      >
        <div className="flex flex-wrap items-center justify-between gap-[var(--s3)] border-b border-[#ffffff22] pb-[var(--s3)] max-[680px]:flex-col max-[680px]:items-start">
          <div>
            <h2
              className="text-[clamp(22px,2.8vw,32px)] text-white"
              id="footer-title"
            >
              <span className="en">USE in ER</span> —{" "}
              <span className="lm text-lime">السونار في الطوارئ، بالممارسة</span>
            </h2>
            <p className="mt-2 text-[15px] text-[#b9d4cb]">
              ورشة حضورية في مكة · منصة حالات تفاعلية · دليل ميداني يرجع معك
              للشغل
            </p>
          </div>
          <a
            className="btn btn-lime m-0 text-[15px] opacity-100"
            href="#booking"
          >
            احجز مقعدك في الورشة
          </a>
        </div>
        <div className="flex flex-wrap justify-between gap-[var(--gap-s)] pt-[var(--s2)]">
          <small className="text-[12px] opacity-80">
            © USE in ER · جميع الحقوق محفوظة · إشراف عام: د. عمرو جابر أبو
            القاسم
          </small>
          <small className="text-[12px] opacity-80">
            محتوى تعليمي بإشراف طبي، ولا يُعد بديلاً عن التدريب السريري الموجّه أو
            التقييم الطبي.
          </small>
        </div>
      </footer>
    </div>
  );
}
