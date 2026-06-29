import { useEffect, useRef, useState } from "react";

export default function Counter({ value, prefix = "", suffix = "", label, description }) {
  const ref = useRef(null);
  const [displayValue, setDisplayValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) {
      return undefined;
    }

    let animationFrame;
    const duration = 1400;
    const start = performance.now();
    const decimals = Number.isInteger(value) ? 0 : 1;

    // Ease out so the counters feel deliberate instead of mechanical.
    const animate = (timestamp) => {
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Number((value * eased).toFixed(decimals)));

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(animate);
      }
    };

    animationFrame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(animationFrame);
  }, [started, value]);

  return (
    <article ref={ref} className="metric-card">
      <div className="metric-card__value">
        {prefix}
        {displayValue}
        {suffix}
      </div>
      <h3>{label}</h3>
      <p>{description}</p>
    </article>
  );
}
