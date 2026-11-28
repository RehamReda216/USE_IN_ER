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
    <div className="ticker" role="region" aria-label="مزايا الورشة">
      <div className="tk-view">
        <div className="tk-track">
          {[0, 1].map((copy) => (
            <ul className="tk-group" aria-hidden={copy === 1} key={copy}>
              {items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
import "./Ticker.css";

