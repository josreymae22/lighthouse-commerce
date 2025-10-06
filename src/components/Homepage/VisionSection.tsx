import { Box } from "@mantine/core";
import { useEffect, useRef, useState } from "react";
import "../../styles/home/vision.scss";

import leftImg from "../../assets/images/man-doing-tractions-1.jpg";
import neonMark from "../../assets/images/LIGHTHOUSE_Stacked-Fluro.png";
import blackMark from "../../assets/images/LIGHTHOUSE_Extended-Black-1.png";

export function VisionSection() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect(); // animate once; remove if you want it to re-trigger
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Box className="vision">
      <div className="vision__grid">
        {/* LEFT: media */}
        <div className="vision__media">
          <img src={leftImg} alt="" className="vision__img" />
          <div className="vision__mark" aria-hidden="true">
            <img src={neonMark} alt="Lighthouse" />
          </div>
        </div>

        {/* RIGHT: lime panel */}
        <div className="vision__panel">
          <div
            ref={contentRef}
            className={`vision__content reveal ${visible ? "is-visible" : ""}`}
            data-delay="1"
          >
            <p className="vision__text">
              We don’t chase quick fixes — we pinpoint root causes. Then we take
              action. This isn’t about temporary motivation; it’s about lasting
              solutions. We use precision testing and targeted strategies to
              remove the friction slowing you down. Built for men ready to move
              beyond feeling “fine”, this is about optimizing the internal
              systems that power performance. It’s clarity, backed by science —
              so you can recover faster, perform better, and feel sharper.
            </p>
          </div>

          <img
            src={blackMark}
            alt="Lighthouse Whole Body Health"
            className="vision__brand"
            draggable={false}
          />
        </div>
      </div>
    </Box>
  );
}
