import { useEffect, useRef, useState } from 'react';

export default function Counter({ target, label }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || animated.current) return;
          animated.current = true;

          const duration = 1400;
          const startTime = performance.now();

          function update(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            setValue(Math.floor(progress * target));
            if (progress < 1) {
              requestAnimationFrame(update);
            } else {
              setValue(target);
            }
          }

          requestAnimationFrame(update);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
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
