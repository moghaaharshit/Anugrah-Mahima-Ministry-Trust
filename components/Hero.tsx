"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const slides = [
  {
    img: "/images/hero.jpg",
    alt: "Smiling schoolchildren in green uniforms in a school corridor",
    eyebrow: "Anugrah Mahima Ministry Trust",
    title: "Every child deserves the basics of life.",
    copy: "Food, shelter, clothes, health, education and safety for children born in India after 2010.",
    primary: { label: "Donate Now", href: "/#contact" },
    secondary: { label: "Explore our pillars", href: "/#pillars" },
  },
  {
    img: "/images/education.jpg",
    alt: "Schoolchildren raising their hands in a bright classroom",
    eyebrow: "Education",
    title: "A classroom that opens every door.",
    copy: "Study rooms, books, uniforms and RTE support so that learning never stops.",
    primary: { label: "Our six pillars", href: "/#pillars" },
    secondary: { label: "See our impact", href: "/#impact" },
  },
  {
    img: "/images/girls.jpg",
    alt: "Two girls smiling and holding each other",
    eyebrow: "Safety and care",
    title: "Every childhood should feel safe.",
    copy: "Help desks, guardian consent and protection systems that put the child first.",
    primary: { label: "How it works", href: "/#how-it-works" },
    secondary: { label: "Talk to us", href: "/#contact" },
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = (index + slides.length) % slides.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
    setActive(next);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const next = (Math.round(track.scrollLeft / track.clientWidth) + 1) % slides.length;
      track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
    }, 7000);

    return () => window.clearInterval(id);
  }, [paused]);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    setActive(Math.min(index, slides.length - 1));
  };

  const slide = slides[active];

  return (
    <section id="home" className="hero">
      <div
        className="hero-slider"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div
          className="hero-track"
          ref={trackRef}
          onScroll={onScroll}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured images"
        >
          {slides.map((item) => (
            <div className="hero-slide" key={item.img}>
              <Image
                src={item.img}
                alt={item.alt}
                fill
                priority={item.img === "/images/hero.jpg"}
                sizes="(max-width: 1100px) 100vw, 80vw"
                className="hero-img"
              />
            </div>
          ))}
        </div>

        <div className="hero-shade" />

        <div className="hero-content" key={active} aria-live="polite">
          <span className="hero-eyebrow">{slide.eyebrow}</span>
          {active === 0 ? (
            <h1 className="hero-title">{slide.title}</h1>
          ) : (
            <h2 className="hero-title">{slide.title}</h2>
          )}
          <p className="hero-copy">{slide.copy}</p>
          <div className="hero-actions">
            <a className="btn btn-hero-primary" href={slide.primary.href}>
              {slide.primary.label}
            </a>
            <a className="btn btn-hero-ghost" href={slide.secondary.href}>
              {slide.secondary.label}
            </a>
          </div>
        </div>

        <div className="hero-controls">
          <div className="hero-dots" role="tablist" aria-label="Choose a banner">
            {slides.map((item, index) => (
              <button
                key={item.img}
                type="button"
                role="tab"
                aria-selected={active === index}
                aria-label={`Banner ${index + 1}: ${item.eyebrow}`}
                className={active === index ? "hero-dot active" : "hero-dot"}
                onClick={() => goTo(index)}
              />
            ))}
          </div>

          <div className="hero-arrows">
            <button
              type="button"
              className="hero-arrow"
              aria-label="Previous banner"
              onClick={() => goTo(active - 1)}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              className="hero-arrow"
              aria-label="Next banner"
              onClick={() => goTo(active + 1)}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
