import "./Booking.css";
export default function Booking({ onBook }) {
  return (
    <section
      className="sec sec--compact"
      id="booking"
      aria-labelledby="booking-title"
    >
      <div className="bk">
        <div className="bk-head">
          <span className="kicker">الورشة الحضورية · مكة</span>
          <h2 id="booking-title">
            مقعدك في الورشة يفتح لك <span className="hl">ممارسة أعمق</span>.
          </h2>
          <p>
            ست ساعات من التدريب بإشراف طبي، وتطبيق عملي، ومواد مرجعية تعود إليها
            بعد الورشة. الحجز عبر التواصل المباشر دون بوابة دفع في هذه المرحلة.
          </p>
          <ul className="bk-perks">
            <li>تدريب عملي بإشراف</li>
            <li>دليل وقائمة مراجعة</li>
            <li>حالات سريرية ممتدة</li>
          </ul>
        </div>
        <div className="bk-card">
          <h3>احجز مقعد الورشة</h3>
          <p>
            تواصل معنا لمعرفة السعر والمواعيد المتاحة وسياسة الحجز والاعتذار.
          </p>
          <dl>
            <div>
              <dt>المدة</dt>
              <dd>يوم تدريبي واحد · 6 ساعات</dd>
            </div>
            <div>
              <dt>المكان</dt>
              <dd>مكة المكرمة</dd>
            </div>
            <div>
              <dt>الفئة</dt>
              <dd>أطباء الامتياز والمقيمون وحديثو التخرج</dd>
            </div>
          </dl>
          <button
            type="button"
            className="btn btn-pri"
            id="bookBtn"
            onClick={onBook}
          >
            احجز مقعدك
          </button>
          <a
            className="btn btn-ghost"
            target="_blank"
            rel="noreferrer"
            href="https://wa.me/966590065486?text=%D8%A3%D8%B1%D8%BA%D8%A8%20%D8%A8%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D9%88%D8%B1%D8%B4%D8%A9%20USE%20in%20ER"
          >
            أو اسألنا أولًا على واتساب
          </a>
        </div>
      </div>
    </section>
  );
}
