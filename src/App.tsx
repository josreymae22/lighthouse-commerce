import { useEffect, useRef, useState } from "react";
import { Box } from "@mantine/core";
import { HeaderBar } from "./components/HeaderBar";
import { HeroVideo } from "././components/Homepage/Hero";
import { ProcessSection } from "././components/Homepage/ProcessSection";
import { VisionSection } from "././components/Homepage/VisionSection";
import { ServicesSection } from "././components/Homepage/ServicesSection";
import { MarqueeWords } from "././components/Homepage/MarqueeWords";
import { BikeScroll } from "./components/Homepage/BikeScroll";
import { FooterBar } from "./components/FooterBar";

export default function App() {
  const [hideHeader, setHideHeader] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null); // ⬅️ sentinel

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;

    // When the sentinel is NOT intersecting (scrolled past), hide header.
    const io = new IntersectionObserver(
      ([entry]) => {
        setHideHeader(!entry.isIntersecting);
      },
      {
        // fire as soon as the top edge of the sentinel goes above the viewport
        threshold: 0,
      }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Box style={{ minHeight: "100dvh", background: "#0f231d" }}>
      <HeaderBar hidden={hideHeader} />
      <main>
        <HeroVideo />

        <div ref={triggerRef} style={{ height: 1 }} />

        <ProcessSection />
        <VisionSection />
        <MarqueeWords />
        <ServicesSection />
        <BikeScroll />
      </main>
      <FooterBar />
    </Box>
  );
}
