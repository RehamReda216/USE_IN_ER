import { useEffect, useRef, useState } from "react";

const cases = [
  "ألم صدري وهبوط ضغط",
  "ضيق تنفس حاد",
  "إصابة بعد حادث",
  "اشتباه اندحاس قلبي",
  "احتقان مع ضيق تنفس",
  "قلة بول مفاجئة",
  "ألم بطني وصدمة",
  "تورم أحادي بالساق",
  "صدمة غير واضحة السبب",
  "رضوض متعددة",
];

const options = [
  "ابدأ بتقييم ABCs واطلب المساندة بالتوازي مع تحديد سؤال سريري موجّه.",
  "أجرِ فحصاً كاملاً بالموجات فوق الصوتية قبل أي تدخل.",
  "اعتبر الفحص طبيعياً إذا لم تظهر صورة واضحة من المحاولة الأولى.",
];

export default function Dialogs({ activeDialog, caseIndex, onClose }) {
  const guideRef = useRef(null);
  const bookRef = useRef(null);
  const caseRef = useRef(null);
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => setSelectedOption(null), [caseIndex, activeDialog]);

  useEffect(() => {
    const refs = { guide: guideRef, book: bookRef, case: caseRef };
    Object.entries(refs).forEach(([name, ref]) => {
      if (!ref.current) return;
      if (activeDialog === name) {
        if (ref.current.showModal) ref.current.showModal();
        else ref.current.setAttribute("open", "");
      } else if (ref.current.open) {
        ref.current.close();
      }
    });
  }, [activeDialog]);

  return (
    <>
      <dialog id="dGuide" ref={guideRef} aria-labelledby="guide-dialog-title" onClick={(event) => event.target === event.currentTarget && onClose()}>
        <button className="dx" type="button" aria-label="إغلاق" onClick={onClose}>✕</button>
        <span className="kicker">الدليل الميداني</span>
        <h2 id="guide-dialog-title">من الخطة إلى إعادة التقييم</h2>
        <p>اتبع التسلسل واذكر حدود الصورة؛ الفحص المحدود لا يُسجَّل سلبياً.</p>
        <ol className="chk dialog-checklist">
          <li><b className="en">Plan</b> — اقرأ الأعراض والعلامات الحيوية وحدد السؤال.</li>
          <li><b className="en">Scan × 3</b> — Pump وTank وPipes.</li>
          <li><b className="en">Connect</b> — اربط الموجودات معاً.</li>
          <li><b className="en">Decide</b> — حدد الخطوة التالية مع الفريق.</li>
          <li><b className="en">Reassess</b> — تابع الاستجابة وأعد التقييم.</li>
        </ol>
      </dialog>

      <dialog id="dBook" ref={bookRef} aria-labelledby="book-dialog-title" onClick={(event) => event.target === event.currentTarget && onClose()}>
        <button className="dx" type="button" aria-label="إغلاق" onClick={onClose}>✕</button>
        <span className="kicker">ورشة حضورية · مكة المكرمة</span>
        <h2 id="book-dialog-title">خطوات حجز مقعدك</h2>
        <p>١) اسأل عن الموعد والسعر. ٢) استلم تفاصيل الموقع وسياسة الاعتذار. ٣) أكّد بياناتك مع المنظم.</p>
        <p className="dialog-action">
          <a
            className="btn btn-pri"
            target="_blank"
            rel="noreferrer"
            href="https://wa.me/?text=%D8%A3%D8%B1%D8%BA%D8%A8%20%D8%A8%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D9%88%D8%B1%D8%B4%D8%A9%20USE%20in%20ER"
          >
            متابعة الحجز عبر واتساب
          </a>
        </p>
        <p className="dialog-note">يُربط الزر برقم الحجز الرسمي عند تزويدنا به.</p>
      </dialog>

      <dialog id="dCase" ref={caseRef} aria-labelledby="cT" aria-describedby="case-description" onClick={(event) => event.target === event.currentTarget && onClose()}>
        <button className="dx" type="button" aria-label="إغلاق" onClick={onClose}>✕</button>
        <span className="kicker" id="cK">حالة تدريبية {(caseIndex ?? 0) + 1} / 10 · Plan · الخطوة 1/5</span>
        <h2 id="cT">{cases[caseIndex ?? 0]}</h2>
        <p id="case-description">
          رجل عمره 58 عاماً حضر للطوارئ بدوخة وتعرّق. BP 86/54، HR 118، RR 24، SpO₂ 95%. ما أول خطوة؟
        </p>
        <div id="cO">
          {options.map((option, index) => (
            <button
              type="button"
              key={option}
              className={`opt${selectedOption === index ? (index === 0 ? " ok" : " no") : ""}`}
              onClick={() => setSelectedOption(index)}
            >
              {option}
            </button>
          ))}
        </div>
        {selectedOption !== null && (
          <div className="fb" id="cF">
            الأولوية لتقييم المريض والاستجابة للحالة الحرجة؛ POCUS جزء من التقييم ولا يؤخر الإنعاش، والصورة غير الحاسمة ليست نتيجة سلبية.
          </div>
        )}
      </dialog>
    </>
  );
}
