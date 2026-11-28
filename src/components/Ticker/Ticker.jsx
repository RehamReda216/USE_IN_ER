export default function Ticker() {
  const items = [
    <>
      <span className="en">5</span> محطات تدريب فوري
    </>,
    <>
      <span className="en">6</span> ساعات تطبيق مكثف بإشراف
    </>,
    <>
      <span className="en">100</span> سؤال للمراجعة في كل حالة
    </>,
    <>
      مجموعات صغيرة من <span className="en">1</span> إلى{" "}
      <span className="en">8</span>
    </>,
  ];
  return (
    <div
      className="my-[var(--s4)] mb-[var(--s5)] rounded-full bg-[var(--soft)] px-2 py-[14px] text-teal shadow-[0_0_0_1px_var(--mint)]"
      role="region"
      aria-label="مزايا الورشة"
    >
      <div className="tk-view overflow-hidden">
        <div className="tk-track flex w-max">
          {[0, 1].map((copy) => (
            <ul
              className="tk-group flex flex-none list-none items-center m-0 p-0"
              aria-hidden={copy === 1}
              key={copy}
            >
              {items.map((item, i) => (
                <li
                  className="whitespace-nowrap px-[22px] py-0 text-[15px] font-bold text-teal max-[560px]:px-4 max-[560px]:text-[14px]"
                  dir="rtl"
                  key={i}
                >
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
import "./Ticker.css";

