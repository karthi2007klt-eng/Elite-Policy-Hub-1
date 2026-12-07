import { useEffect, useRef, useState } from 'react';

export default function Counter({ target, label }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let frameId = null;

    function stop() {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }
    }

    function start() {
      stop();
      setValue(0);

      const duration = 1400;
      const startTime = performance.now();

      function update(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        setValue(Math.floor(progress * target));
        if (progress < 1) {
          frameId = requestAnimationFrame(update);
        } else {
          setValue(target);
          frameId = null;
        }
      }

      frameId = requestAnimationFrame(update);
    }

    // Count up every time the card scrolls into view, and reset to 0
    // when it scrolls out so the next visit starts fresh.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            start();
          } else {
            stop();
            setValue(0);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      stop();
      observer.disconnect();
    };
  }, [target]);

  return (
    <div className="stat-card">
      <div className="num" ref={ref}>
        {value.toLocaleString()}
      </div>
      <p>{label}</p>
    </div>
  );
}
