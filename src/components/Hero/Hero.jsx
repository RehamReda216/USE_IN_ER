import "./Hero.css";
import Icon from "../ui/Icon";
import { heroStations } from "../../data/heroStations";
import { useLanguage } from "../../context/LanguageContext";

export default function Hero({ onCase }) {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <section className="hero" id="home" aria-labelledby="home-title">
      <div className="hero-waves" aria-hidden="true">
        <div className="wv a">
          <div className="wm">
            <svg
              viewBox="0 0 1600 300"
              preserveAspectRatio="none"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              className="wave-svg--a"
            >
              <path d="M0 70q100 -16 200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0" />
              <path d="M-120 105q100 -10 200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0" />
              <path
                className="m"
                d="M-60 140q100 -20 200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0"
              />
              <path d="M-220 180q100 -12 200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0" />
              <path d="M-300 215q100 -18 200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0" />
              <path
                className="v"
                d="M-40 255h120l8-22 10 40 8-18h254h120l8-22 10 40 8-18h254h120l8-22 10 40 8-18h254h120l8-22 10 40 8-18h254h120l8-22 10 40 8-18h254h120l8-22 10 40 8-18h254"
              />
            </svg>
          </div>
        </div>
        <div className="wv b">
          <div className="wm">
            <svg
              viewBox="0 0 1600 260"
              preserveAspectRatio="none"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              className="wave-svg--b"
            >
              <path d="M-80 50q100 -14 200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0" />
              <path
                className="m"
                d="M-200 90q100 -18 200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0"
              />
              <path d="M-20 130q100 -10 200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0" />
              <path d="M-310 170q100 -16 200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0" />
              <path
                className="v"
                d="M-160 210h120l8-22 10 40 8-18h254h120l8-22 10 40 8-18h254h120l8-22 10 40 8-18h254h120l8-22 10 40 8-18h254h120l8-22 10 40 8-18h254h120l8-22 10 40 8-18h254"
              />
            </svg>
          </div>
        </div>
      </div>
      <span className="hero-tag">
        <i aria-hidden="true">
          <Icon name="heart" />
        </i>
        {en
          ? "Practical clinical training · for Saudi Arabia and the Arab world"
          : "تدريب سريري عملي · للسعودية والعالم العربي"}
      </span>
      <h1 id="home-title">
        {en ? "From " : "من صورة "}
        <i className="rb v" aria-hidden="true">
          <Icon name="scan" />
        </i>
        {en ? " ultrasound " : " السونار "}
        <br />
        {en ? "to " : "إلى "}
        <i className="rb t" aria-hidden="true">
          <Icon name="steth" />
        </i>
        <em>{en ? "Clinical" : "القرار"}</em>
        <i className="rb m" aria-hidden="true">
          <Icon name="check" />
        </i>
        {en ? " Decision." : " السريري."}
      </h1>
      <p className="lead" dir={en ? "ltr" : "rtl"}>
        {en ? "Learn " : "تعلّم "}
        <span className="en">POCUS</span>
        {en ? ", " : " و"}
        <span className="en">RUSH</span>
        {en ? ", and " : " و"}
        <span className="en">eFAST</span>
        {en
          ? " through a practical thinking pathway from ultrasound image to diagnosis and the fastest bedside decision."
          : " بمسار تفكير عملي يقودك من صورة السونار إلى التشخيص ثم إلى القرار الأسرع بجانب السرير."}
      </p>
      <div className="cta">
        <button className="btn btn-pri" data-case="0" onClick={() => onCase(0)}>
          {en ? "Start a free case" : "ابدأ حالة مجانية"}
          <span className="go" aria-hidden="true">
            <Icon name="arrow" />
          </span>
        </button>
        <a className="btn btn-lime" href="#booking">
          {en ? "Subscribe to the course" : "اشترك في الكورس الآن"}
          <span className="go" aria-hidden="true">
            <Icon name="arrow" />
          </span>
        </a>
      </div>
      <p className="note">
        <b>10</b>
        {en
          ? " free interactive cases without registration · medically supervised educational content; training does not replace clinical assessment."
          : " حالات تفاعلية مجانية دون تسجيل · محتوى تعليمي بإشراف طبي، والتدريب لا يغني عن التقييم السريري."}
      </p>
      <ul
        className="stcards"
        aria-label={
          en
            ? "Five stations and their practical cases"
            : "المحطات الخمس وحالاتها العملية"
        }
      >
        {heroStations.map((station) => (
          <li key={station.caseIndex}>
            <button
              type="button"
              className={`stc ${station.tilt}`}
              data-case={station.caseIndex}
              aria-label={station.label}
              onClick={() => onCase(station.caseIndex)}
            >
              <span className={`stc-img ${station.imageClass}`}>
                <i className="stc-tag">{station.tag}</i>
              </span>
              <span className="stc-cap">
                <b>{station.title}</b>
                <small>{station.subtitle}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
