import { useEffect, useRef, useState } from 'react';

export default function HeroSlider({ slides }) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  const showSlide = (index) => {
    setCurrent((index + slides.length) % slides.length);
  };

  const restartTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 10000);
  };

  useEffect(() => {
    restartTimer();
    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleNext = () => {
    showSlide(current + 1);
    restartTimer();
  };

  const handlePrev = () => {
    showSlide(current - 1);
    restartTimer();
  };

  const handleDot = (index) => {
    showSlide(index);
    restartTimer();
  };

  return (
    <section className="hero">
      <div className="slides">
        {slides.map((src, index) => (
          <div key={src} className={`slide${index === current ? ' active' : ''}`}>
            <img src={src} alt="" />
          </div>
        ))}
      </div>
      <button className="nav prev" aria-label="Previous slide" onClick={handlePrev} type="button">
        ❮
      </button>
      <button className="nav next" aria-label="Next slide" onClick={handleNext} type="button">
        ❯
      </button>
      <div className="dots">
        {slides.map((src, index) => (
          <button
            key={src}
            aria-label={`Go to slide ${index + 1}`}
            className={index === current ? 'active' : undefined}
            onClick={() => handleDot(index)}
            type="button"
          />
        ))}
      </div>
    </section>
  );
}
