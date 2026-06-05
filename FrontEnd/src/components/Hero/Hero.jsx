// FrontEnd/src/components/Hero/Hero.jsx

import { useEffect, useState } from "react";
import "./Hero.scss";

const words = [
  "Économiques",
  "Écologiques",
  "Durables",
  "Responsables",
  "Accessibles"
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(true);

      const timeout = setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length);
        setAnimate(false);
      }, 300); // durée animation CSS

      return () => clearTimeout(timeout);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <div className="hero__overlay" />

      <div className="hero__content">
        <h1 className="hero__title">
          <span className="hero__titleMain">Les couches lavables sont</span>{" "}
          <span className="hero__dynamic">
            <span className={`hero__word ${animate ? "is-out" : "is-in"}`}>
              {words[index]}
            </span>
          </span>
        </h1>

        <p className="hero__subtitle">
          Une solution simple pour réduire l’impact environnemental et les dépenses du quotidien.
        </p>
      </div>
    </section>
  );
}