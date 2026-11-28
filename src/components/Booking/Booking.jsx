import "./Booking.css";
export default function Booking({ onBook }) {
  return (
    <section
      className="sec sec--compact"
      id="booking"
      aria-labelledby="booking-title"
    >
      <div className="grid justify-items-center gap-[var(--s4)] px-[var(--s3)] py-[var(--s5)] text-center rounded-[var(--r-lg)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--mint)_70%,var(--bg)),color-mix(in_srgb,var(--mint)_18%,var(--bg)))]">
        <div className="grid justify-items-center gap-[10px] max-w-[760px]">
          <span className="kicker text-violet">الورشة الحضورية · مكة</span>
          <h2 className="text-[clamp(28px,4vw,44px)]" id="booking-title">
            مقعدك في الورشة يفتح لك <span className="hl">ممارسة أعمق</span>.
          </h2>
          <p className="text-muted">
            ست ساعات من التدريب بإشراف طبي، وتطبيق عملي، ومواد مرجعية تعود إليها
            بعد الورشة. الحجز عبر التواصل المباشر دون بوابة دفع في هذه المرحلة.
          </p>
          <ul className="bk-perks mt-2 flex list-none flex-wrap justify-center gap-[var(--s3)] m-0 p-0">
            <li className="flex items-center gap-2 text-[15px] font-bold">تدريب عملي بإشراف</li>
            <li className="flex items-center gap-2 text-[15px] font-bold">دليل وقائمة مراجعة</li>
            <li className="flex items-center gap-2 text-[15px] font-bold">حالات سريرية ممتدة</li>
          </ul>
        </div>
        <div className="grid w-[min(100%,420px)] gap-3 rounded-[var(--r-lg)] bg-surface p-[var(--s3)] text-start shadow-[var(--shadow)] max-[680px]:p-[var(--s2)]">
          <h3 className="text-[22px]">احجز مقعد الورشة</h3>
          <p className="text-[14.5px] text-muted">
            تواصل معنا لمعرفة السعر والمواعيد المتاحة وسياسة الحجز والاعتذار.
          </p>
          <dl className="my-1 grid">
            <div className="flex justify-between gap-4 border-t border-line py-[10px]">
              <dt className="text-[14px] font-extrabold">المدة</dt>
              <dd className="m-0 text-left text-[14px] text-muted">يوم تدريبي واحد · 6 ساعات</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-line py-[10px]">
              <dt className="text-[14px] font-extrabold">المكان</dt>
              <dd className="m-0 text-left text-[14px] text-muted">مكة المكرمة</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-line py-[10px]">
              <dt className="text-[14px] font-extrabold">الفئة</dt>
              <dd className="m-0 text-left text-[14px] text-muted">أطباء الامتياز والمقيمون وحديثو التخرج</dd>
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
