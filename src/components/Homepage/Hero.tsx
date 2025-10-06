// src/components/HeroVideo.tsx
import { Box, Container, Text, UnstyledButton } from "@mantine/core";
import { useEffect, useRef, useState } from "react";
import "../../styles/home/hero.scss";
import "../../styles/ui.scss";
import logostack from "../../assets/images/LIGHTHOUSE_Stacked-Fluro.png";

import mp4 from "../../assets/video/hero.mp4";

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [visible, setVisible] = useState(false);

  // Reveal when content enters viewport
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect(); // reveal once; remove if you want it to re-animate
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <Box className="hero">
      <video
        ref={ref}
        className={`hero__video ${loaded ? "is-loaded" : ""}`}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onLoadedData={() => setLoaded(true)}
        onError={() => setLoaded(false)}
      >
        <source src={mp4} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="hero__scrim" />

      <Container size={1400} className="hero__content" ref={contentRef}>
        <h1
          className={`hero__title reveal ${visible ? "is-visible" : ""}`}
          data-delay="1"
        >
          UNLOCK YOUR FULL{" "}
          <span style={{ color: "var(--mantine-color-brand-4)" }}>
            POTENTIAL
          </span>
        </h1>

        <Text
          className={`hero__text reveal ${visible ? "is-visible" : ""}`}
          data-delay="2"
          mb="lg"
        >
          Empowering men to unlock their potential through health, fitness and
          wellness. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut
          elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
          tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.Lorem
          ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
          luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </Text>

        <UnstyledButton
          className={`cta-pill reveal ${visible ? "is-visible" : ""}`}
          data-delay="3"
        >
          SHOP NOW
        </UnstyledButton>
      </Container>

      <div className="hero__bottom">
        <a
          href="/shop"
          aria-label="Shop Programs"
          style={{ display: "inline-flex" }}
        >
          <img
            src={logostack}
            alt="Shop Programs"
            draggable={false}
            style={{
              height: 100, // tweak size to taste
              objectFit: "contain",
              filter: "drop-shadow(0 2px 10px rgba(0,0,0,.35))",
              transition: "transform .18s ease, filter .18s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLImageElement).style.transform =
                "translateY(-1px)";
              (e.currentTarget as HTMLImageElement).style.filter =
                "drop-shadow(0 6px 18px rgba(210,253,129,.25))";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLImageElement).style.transform =
                "translateY(0)";
              (e.currentTarget as HTMLImageElement).style.filter =
                "drop-shadow(0 2px 10px rgba(0,0,0,.35))";
            }}
          />
        </a>
      </div>

      <button
        aria-label={paused ? "Play background video" : "Pause background video"}
        className="hero__control"
        onClick={toggle}
        title={paused ? "Play" : "Pause"}
      >
        {paused ? (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            <path d="M2 1l7 4-7 4z" />
          </svg>
        ) : (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            <rect x="2" y="1.5" width="2" height="7" />
            <rect x="6" y="1.5" width="2" height="7" />
          </svg>
        )}
      </button>
    </Box>
  );
}
