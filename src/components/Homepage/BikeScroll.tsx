import { useRef } from "react";
import { Box, Container, Text } from "@mantine/core";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type Transition,
} from "framer-motion";

import "../../styles/home/bike-scroll.scss";

// Assets
import bgRoad from "../../assets/images/vertical-shot-winding-road-parkaaa-scaled.jpg";
import riderPng from "../../assets/images/sporty-man-jumping-high-with-bicycle-Photoroom-1.png";
import brandMark from "../../assets/images/LIGHTHOUSE_Extended-Fluro.png";

export function BikeScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();

  // Section scroll progress
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // ------- OLLIE PHASES -------
  const R = [0, 0.2, 0.45, 0.65, 1];

  // Rider motion
  const riderX = useTransform(scrollYProgress, R, [0, 60, 140, 220, 300]);
  const riderY = useTransform(scrollYProgress, R, [0, 8, -140, -100, 0]);
  const riderRot = useTransform(scrollYProgress, R, [0, -4, -16, -8, 2]);
  const riderScale = useTransform(
    scrollYProgress,
    R,
    [1, 0.995, 1.06, 1.02, 0.998]
  );

  // Background parallax
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  // Ground shadow
  const shadowScale = useTransform(
    scrollYProgress,
    R,
    [1, 1.05, 0.6, 0.7, 1.1]
  );
  const shadowOpacity = useTransform(
    scrollYProgress,
    R,
    [0.35, 0.45, 0.18, 0.22, 0.5]
  );
  const shadowBlur = useTransform(scrollYProgress, R, [18, 20, 8, 10, 22]);
  const shadowFilter = useTransform(shadowBlur, (b) => `blur(${b}px)`);

  // Headline entrance
  const headlineInitial = shouldReduce ? {} : { y: 24, opacity: 0 };
  const headlineAnimate = shouldReduce ? {} : { y: 0, opacity: 1 };
  const headlineTransition: Transition = {
    duration: 0.6,
    ease: [0.16, 1, 0.3, 1],
  };

  return (
    <Box ref={sectionRef} className="bike" id="bike-scroll">
      <div
        className="bike__stage"
        style={{ ["--bg" as any]: `url(${bgRoad})` }}
      >
        {/* Background */}
        <motion.div
          className="bike__bg"
          style={{ y: shouldReduce ? undefined : bgY }}
        />

        <Container size={1400} className="bike__content">
          {/* Titles + copy */}
          <div className="bike__copy">
            <motion.h2
              className="bike__headline"
              initial={headlineInitial}
              whileInView={headlineAnimate}
              viewport={{ once: true, amount: 0.4 }}
              transition={headlineTransition}
              aria-label="Silence the noice. Embrace the moment."
            >
              {/* LEFT: outline SVG (RIGHT-ALIGNED) */}
              <svg
                className="bike__strokeTitle"
                viewBox="0 0 880 360"
                preserveAspectRatio="xMinYMin meet"
                aria-hidden="true"
              >
                <text x="100%" y="140" textAnchor="end">
                  SILENCE THE
                </text>
                <text x="100%" y="320" textAnchor="end">
                  NOICE
                </text>
              </svg>

              {/* RIGHT: fill SVG (LEFT-ALIGNED) */}
              <svg
                className="bike__fillTitleSvg"
                viewBox="0 0 880 360"
                preserveAspectRatio="xMaxYMin meet"
                aria-hidden="true"
              >
                <text x="0" y="140">
                  EMBRACE THE
                </text>
                <text x="0" y="320">
                  MOMENT
                </text>
              </svg>
            </motion.h2>

            <motion.div
              className="bike__blurb"
              initial={headlineInitial}
              whileInView={headlineAnimate}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ ...headlineTransition, delay: 0.15 }}
            >
              <h3 className="bike__kicker">BE BETTER</h3>
              <Text className="bike__text">
                Uncover your best self. Let this moment be your reset.
              </Text>
              <a className="bike__cta cta-pill" href="#contact">
                GET STARTED
              </a>
            </motion.div>
          </div>

          {/* Ground shadow */}
          {!shouldReduce && (
            <motion.div
              className="bike__shadow"
              style={{
                scale: shadowScale,
                opacity: shadowOpacity,
                filter: shadowFilter,
              }}
              aria-hidden
            />
          )}

          {/* Rider */}
          <motion.img
            src={riderPng}
            alt="Athlete on bike"
            className="bike__rider"
            style={
              shouldReduce
                ? undefined
                : { x: riderX, y: riderY, rotate: riderRot, scale: riderScale }
            }
            draggable={false}
          />

          {/* Brand */}
          <img
            src={brandMark}
            alt="Lighthouse Whole Body Health"
            className="bike__brand"
            draggable={false}
          />
        </Container>
      </div>
    </Box>
  );
}

export default BikeScroll;
