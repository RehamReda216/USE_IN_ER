import { useEffect, useRef, useState } from "react";
import SvgSprite from "./components/ui/SvgSprite";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import How from "./components/How";
import Features from "./components/Features";
import Workshop from "./components/Workshop";
import Gallery from "./components/Gallery";
import Cases from "./components/Cases";
import Voices from "./components/Voices";
import Doctor from "./components/Doctor";
import Booking from "./components/Booking";
import Footer from "./components/Footer";
import Dialogs from "./components/Dialogs";

export default function App() {
  const [activeDialog, setActiveDialog] = useState(null);
  const [caseIndex, setCaseIndex] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = document.querySelector("#prVideo");
    if (!video || !("IntersectionObserver" in window)) return;
    let armed = true;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            if (armed) {
              armed = false;
              video.currentTime = 0;
              const play = video.play();
              if (play?.catch)
                play.catch(() => {
                  armed = true;
                });
            }
          } else if (!entry.isIntersecting) {
            video.pause();
            video.currentTime = 0;
            armed = true;
          }
        });
      },
      { threshold: [0, 0.5] },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const openCase = (index) => {
    setCaseIndex(index);
    setActiveDialog("case");
  };

  return (
    <div className="app-root">
      <SvgSprite />
      <a className="skip" href="#main">
        انتقل إلى المحتوى
      </a>
      <header>
        <Navbar onGuide={() => setActiveDialog("guide")} />
      </header>
      <main id="main" tabIndex="-1">
        <div className="wrap">
          <Hero onCase={openCase} />
          <Ticker />
          <How />
          <Features />
          <Workshop />
          <Gallery />
          <Cases onCase={openCase} />
          <Voices />
          <Doctor />
          <Booking onBook={() => setActiveDialog("book")} />
        </div>
      </main>
      <Footer />
      <Dialogs
        activeDialog={activeDialog}
        caseIndex={caseIndex}
        onClose={() => setActiveDialog(null)}
      />
    </div>
  );
}
