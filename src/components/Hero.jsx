import html from "../../sections/hero.html?raw";
import StaticSection from "./StaticSection";

export default function Hero({ onCase }) {
  return (
    <StaticSection html={html} />
  );
}
