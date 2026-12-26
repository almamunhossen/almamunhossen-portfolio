"use client";

import { useEffect, useRef } from "react";

type Client = {
  name: string;
  url: string;
  image: string;
};

export default function ClientCarousel({ clients }: { clients: Client[] }) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  function scroll(direction: -1 | 1) {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const card = carousel.querySelector<HTMLElement>(".client-card");
    const gap = 16;
    const distance = card ? card.offsetWidth + gap : carousel.clientWidth * 0.8;
    carousel.scrollBy({ left: distance * direction, behavior: "smooth" });
  }

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const interval = window.setInterval(() => {
      const carousel = carouselRef.current;
      if (!carousel || pausedRef.current) return;

      const atEnd = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 2;
      if (atEnd) {
        carousel.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scroll(1);
      }
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div
      className="client-carousel"
      onMouseEnter={() => { pausedRef.current = true; }}
      onMouseLeave={() => { pausedRef.current = false; }}
      onFocusCapture={() => { pausedRef.current = true; }}
      onBlurCapture={() => { pausedRef.current = false; }}
    >
      <div className="client-carousel-controls">
        <button type="button" onClick={() => scroll(-1)} aria-label="Previous clients">←</button>
        <button type="button" onClick={() => scroll(1)} aria-label="Next clients">→</button>
      </div>
      <div className="clients-grid" ref={carouselRef}>
        {clients.map(({ name, url, image }) => (
          <a className="client-card" href={url} key={name} target="_blank" rel="noreferrer" aria-label={name}>
            <img src={image} alt={name} />
          </a>
        ))}
      </div>
    </div>
  );
}
