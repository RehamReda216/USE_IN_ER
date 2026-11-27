import { useEffect, useRef, useState } from "react";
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

function SvgSprite() {
  return (
    <svg className="sr-only-svg" width="0" height="0" aria-hidden="true">
      <defs>
        <symbol id="i-scan" viewBox="0 0 24 24"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10" /></symbol>
        <symbol id="i-heart" viewBox="0 0 24 24"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" /><path d="M3.5 12h4l1.5-2.5 3 5 2-3h5" /></symbol>
        <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5" /></symbol>
        <symbol id="i-steth" viewBox="0 0 24 24"><path d="M5 3v6a4 4 0 0 0 8 0V3M9 13v2a5 5 0 0 0 10 0v-1" /><circle cx="19" cy="12" r="2" /></symbol>
        <symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></symbol>
        <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></symbol>
        <symbol id="i-layers" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5" /></symbol>
        <symbol id="i-book" viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5" /></symbol>
        <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M19 12H5m6-6-6 6 6 6" /></symbol>
        <symbol id="i-lung" viewBox="0 0 24 24"><path d="M12 4v10M9 7c-3 1-5 5-5 10 0 2.5 3 2.5 5 .5V7ZM15 7c3 1 5 5 5 10 0 2.5-3 2.5-5 .5V7Z" /></symbol>
        <symbol id="i-drop" viewBox="0 0 24 24"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" /></symbol>
        <symbol id="i-vein" viewBox="0 0 24 24"><path d="M6 3v6a6 6 0 0 0 12 0V3M12 15v6" /></symbol>
        <symbol id="i-bolt" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></symbol>
      </defs>
    </svg>
  );
}

export default function App() {
  const [activeDialog, setActiveDialog] = useState(null);
  const [caseIndex, setCaseIndex] = useState(0);
  const appRef = useRef(null);

  useEffect(() => {
    const root = appRef.current;
    if (!root) return;

    const clickHandler = (event) => {
      const caseButton = event.target.closest("[data-case]");
      if (caseButton) {
        setCaseIndex(Number(caseButton.dataset.case));
        setActiveDialog("case");
      }
      if (event.target.closest("#guideBtn")) setActiveDialog("guide");
      if (event.target.closest("#bookBtn")) setActiveDialog("book");
    };

    root.addEventListener("click", clickHandler);

    const filters = [...root.querySelectorAll(".cs-f button")];
    const cards = [...root.querySelectorAll(".cs-card")];
    const count = root.querySelector("#csN");
    const filterHandler = (button) => () => {
      const filter = button.dataset.f;
      let visible = 0;
      filters.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("on", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.st === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (count) count.textContent = String(visible);
    };
    const filterCleanups = filters.map((button) => {
      const handler = filterHandler(button);
      button.addEventListener("click", handler);
      return () => button.removeEventListener("click", handler);
    });

    const workshopElements = [...root.querySelectorAll(".plan .seg,.plan .gcard,.plan .av")];
    const pointerCleanups = workshopElements.flatMap((element) => {
      const enter = () => element.classList.add("on");
      const leave = () => element.classList.remove("on");
      const keydown = (event) => {
        if (event.key === "Escape") element.classList.remove("on");
      };
      element.addEventListener("pointerenter", enter);
      element.addEventListener("pointerleave", leave);
      document.addEventListener("keydown", keydown);
      return [
        () => element.removeEventListener("pointerenter", enter),
        () => element.removeEventListener("pointerleave", leave),
        () => document.removeEventListener("keydown", keydown),
      ];
    });

    const video = root.querySelector("#prVideo");
    let observer;
    if (video && "IntersectionObserver" in window) {
      let armed = true;
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            if (armed) {
              armed = false;
              video.currentTime = 0;
              const play = video.play();
              if (play?.catch) play.catch(() => { armed = true; });
            }
          } else if (!entry.isIntersecting) {
            video.pause();
            video.currentTime = 0;
            armed = true;
          }
        });
      }, { threshold: [0, 0.5] });
      observer.observe(video);
    }

    return () => {
      root.removeEventListener("click", clickHandler);
      filterCleanups.forEach((cleanup) => cleanup());
      pointerCleanups.forEach((cleanup) => cleanup());
      observer?.disconnect();
    };
  }, []);

  return (
    <div ref={appRef} className="app-root">
      <SvgSprite />
      <a className="skip" href="#main">انتقل إلى المحتوى</a>
      <header><Navbar onGuide={() => setActiveDialog("guide")} /></header>
      <main id="main" tabIndex="-1">
        <div className="wrap">
          <Hero />
          <Ticker />
          <How />
          <Features />
          <Workshop />
          <Gallery />
        </div>
        <div className="wrap">
          <Cases />
          <Voices />
          <Doctor />
          <Booking />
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
