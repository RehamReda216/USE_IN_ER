import "./Doctor.css";
export default function Doctor() {
  return (
    <section
      className="sec sec--compact"
      id="doctor"
      aria-labelledby="doctor-title"
    >
      <div className="head dec">
        <div>
          <span className="kicker">المشرف العام على الورشة</span>
          <h2 id="doctor-title">مدرّبكم في الورشة</h2>
        </div>
      </div>
      <div className="tr g12">
        <figure className="tr-card c5">
          <div
            className="pi inline-style-34"
            role="img"
            aria-label="د. عمرو جابر أبو القاسم أثناء الشرح"
          />
          <figcaption className="tr-plate">
            <b>د. عمرو جابر أبو القاسم</b>
            <span>طبيب طوارئ ومحاضر · المشرف العام على المحتوى العلمي</span>
          </figcaption>
        </figure>
        <div className="tr-body c7">
          <span className="tr-tag">
            طبيب طوارئ · مدرّب معتمد · دبلومة التعليم الطبي
          </span>
          <p>
            طبيب طوارئ يمارس يوميًا ما يعلّمه.{" "}
            <mark>مدرّب معتمد من الجمعية السعودية للقلب</mark> في دعم الحياة
            الأساسي والمتقدم وإصابات البالغين والأطفال والإسعافات الأولية، وحاصل
            على <mark>الدبلومة المهنية في التعليم الطبي</mark>. في الورشة يبسّط
            سونار الطوارئ ويربط كل صورة بالقرار السريري.
          </p>
          <ul className="tr-chips">
            <li className="en">PALS Instructor</li>
            <li className="en">ATLS Instructor</li>
            <li className="en">ACLS Instructor</li>
            <li className="en">BLS Instructor</li>
            <li className="en">Dip. Medical Education</li>
            <li className="en">Heartsaver First Aid Instructor</li>
          </ul>
          <a className="btn btn-pri tr-btn" href="#doctor">
            <i aria-hidden="true">↗</i>شهادات الدكتور وورشه السابقة
          </a>
        </div>
      </div>
    </section>
  );
}
