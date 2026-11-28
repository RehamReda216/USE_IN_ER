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
        <figure className="tr-card c5 grid aspect-[5/6] m-0 overflow-hidden border-4 border-surface rounded-[28px] bg-[var(--mint)] shadow-[var(--shadow)]">
          <div
            className="pi inline-style-34"
            role="img"
            aria-label="د. عمرو جابر أبو القاسم أثناء الشرح"
          />
          <figcaption className="tr-plate grid self-end gap-0.5 m-[14px] px-[18px] py-[14px] rounded-[18px] rotate-[-1deg] bg-[#0b3d37] text-white">
            <b className="font-[var(--f-head)] text-[18px] font-extrabold">د. عمرو جابر أبو القاسم</b>
            <span className="text-[13px] text-[#b9d4cb]">طبيب طوارئ ومحاضر · المشرف العام على المحتوى العلمي</span>
          </figcaption>
        </figure>
        <div className="tr-body c7 grid justify-items-start">
          <span className="rounded-full bg-violet px-4 py-[5px] text-[13px] font-bold text-teal">
            طبيب طوارئ · مدرّب معتمد · دبلومة التعليم الطبي
          </span>
          <p className="text-[17px] font-medium leading-[2] text-ink">
            طبيب طوارئ يمارس يوميًا ما يعلّمه.{" "}
            <mark className="bg-[linear-gradient(transparent_55%,var(--lime)_55%)] px-[2px] text-inherit">مدرّب معتمد من الجمعية السعودية للقلب</mark> في دعم الحياة
            الأساسي والمتقدم وإصابات البالغين والأطفال والإسعافات الأولية، وحاصل
            على             <mark className="bg-[linear-gradient(transparent_55%,var(--lime)_55%)] px-[2px] text-inherit">الدبلومة المهنية في التعليم الطبي</mark>. في الورشة يبسّط
            سونار الطوارئ ويربط كل صورة بالقرار السريري.
          </p>
          <ul className="flex list-none flex-wrap gap-2 m-0 p-0">
            <li className="en rounded-full bg-surface px-[14px] py-1.5 text-[13px] font-semibold text-ink shadow-[var(--shadow)]">PALS Instructor</li>
            <li className="en rounded-full bg-surface px-[14px] py-1.5 text-[13px] font-semibold text-ink shadow-[var(--shadow)]">ATLS Instructor</li>
            <li className="en rounded-full bg-surface px-[14px] py-1.5 text-[13px] font-semibold text-ink shadow-[var(--shadow)]">ACLS Instructor</li>
            <li className="en rounded-full bg-surface px-[14px] py-1.5 text-[13px] font-semibold text-ink shadow-[var(--shadow)]">BLS Instructor</li>
            <li className="en rounded-full bg-surface px-[14px] py-1.5 text-[13px] font-semibold text-ink shadow-[var(--shadow)]">Dip. Medical Education</li>
            <li className="en rounded-full bg-surface px-[14px] py-1.5 text-[13px] font-semibold text-ink shadow-[var(--shadow)]">Heartsaver First Aid Instructor</li>
          </ul>
          <a className="btn btn-pri tr-btn" href="#doctor">
            <i className="grid h-6 w-6 place-items-center rounded-full bg-lime text-[13px] not-italic text-teal" aria-hidden="true">↗</i>شهادات الدكتور وورشه السابقة
          </a>
        </div>
      </div>
    </section>
  );
}
