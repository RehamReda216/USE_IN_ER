import "./Footer.css";
export default function Footer() {
  return (
    <div className="wrap">
      <footer className="ft" aria-labelledby="footer-title">
        <div className="ft-top">
          <div>
            <h2 className="ft-h" id="footer-title">
              <span className="en">USE in ER</span> —{" "}
              <span className="lm">السونار في الطوارئ، بالممارسة</span>
            </h2>
            <p className="ft-m">
              ورشة حضورية في مكة · منصة حالات تفاعلية · دليل ميداني يرجع معك
              للشغل
            </p>
          </div>
          <a className="btn btn-lime ft-cta" href="#booking">
            احجز مقعدك في الورشة
          </a>
        </div>
        <div className="ft-bot">
          <small>
            © USE in ER · جميع الحقوق محفوظة · إشراف عام: د. عمرو جابر أبو
            القاسم
          </small>
          <small>
            محتوى تعليمي بإشراف طبي، ولا يُعد بديلاً عن التدريب السريري الموجّه أو
            التقييم الطبي.
          </small>
        </div>
      </footer>
    </div>
  );
}
