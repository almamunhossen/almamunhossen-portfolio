"use client";

import { useEffect, useRef } from "react";

type Testimonial = {
  quote: string;
  name: string;
};

export default function TestimonialCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  function scroll(direction: -1 | 1) {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const card = carousel.querySelector<HTMLElement>("blockquote");
    const gap = 18;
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
    }, 4000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div
      className="testimonial-carousel"
      onMouseEnter={() => { pausedRef.current = true; }}
      onMouseLeave={() => { pausedRef.current = false; }}
      onFocusCapture={() => { pausedRef.current = true; }}
      onBlurCapture={() => { pausedRef.current = false; }}
    >
      <div className="client-carousel-controls">
        <button type="button" onClick={() => scroll(-1)} aria-label="Previous testimonials">←</button>
        <button type="button" onClick={() => scroll(1)} aria-label="Next testimonials">→</button>
      </div>
      <div className="testimonial-grid" ref={carouselRef}>
        {testimonials.map((testimonial) => (
          <blockquote key={testimonial.name}>
            <span>“</span>
            <p>{testimonial.quote}</p>
            <cite>{testimonial.name}</cite>
          </blockquote>
        ))}
      </div>
    </div>
  );
}
