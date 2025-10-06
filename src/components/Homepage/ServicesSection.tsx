import { Box, Container, Text } from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";
import "../../styles/home/services.scss";
import "@mantine/carousel/styles.css";

import imgWL from "../../assets/images/Weight-Loss-Service.jpg";
import imgSR from "../../assets/images/System-Rebalance-Service.jpg";
import imgZC from "../../assets/images/Zone-Cardio-Service.jpg";
import imgWM from "../../assets/images/Weight-Management-Service.jpg";
import logo from "../../assets/images/LIGHTHOUSE_Extended-Fluro.png";

type Service = {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  href?: string;
};

const services: Service[] = [
  {
    id: "weight-loss",
    title: "Weight Loss",
    excerpt:
      "Lose fat without losing muscle. Structured training, dialed-in nutrition, and recovery that fits real life.",
    image: imgWL,
  },
  {
    id: "system-rebalance",
    title: "System Rebalance",
    excerpt:
      "Address stress load, sleep, hormones, and digestion—rebalance what drives performance.",
    image: imgSR,
  },
  {
    id: "zone-cardio",
    title: "Zone Cardio",
    excerpt:
      "Build an engine: right-zone aerobic work for endurance, recovery, and longevity.",
    image: imgZC,
  },
  {
    id: "weight-management",
    title: "Weight Management",
    excerpt:
      "Maintain results with sustainable habits and evolving training blocks.",
    image: imgWM,
  },
];

export function ServicesSection() {
  const autoplay = useRef(Autoplay({ delay: 4500, stopOnInteraction: false }));

  return (
    <Box className="services" id="services">
      <Container size={1400}>
        <div className="services__head">
          <h2 className="services__title">Your Journey to Vitality</h2>
        </div>

        {/* NEW: right-aligned rail */}
        <div className="services__rail">
          <Carousel
            className="services-carousel"
            withIndicators
            withControls
            slideSize={{ base: "100%", md: "50%", lg: "33.3333%" }} // 1/2/3 per view
            slideGap="lg"
            height="auto"
            plugins={[autoplay.current]}
            emblaOptions={{
              loop: true,
              align: "start",
              containScroll: "trimSnaps",
              slidesToScroll: 1,
            }}
            onMouseEnter={() => autoplay.current.stop()}
            onMouseLeave={() => autoplay.current.play()}
            onTouchStart={() => autoplay.current.stop()}
            onPointerLeave={() => autoplay.current.play()}
          >
            {services.map((s) => (
              <Carousel.Slide key={s.id}>
                <article
                  className="service-card"
                  role="group"
                  aria-label={s.title}
                >
                  <div className="service-card__media">
                    <img src={s.image} alt={s.title} loading="lazy" />
                  </div>
                  <div className="service-card__body">
                    <h3 className="service-card__title">{s.title}</h3>
                    <Text className="service-card__text">{s.excerpt}</Text>
                    <a className="service-card__cta" href={s.href ?? "#"}>
                      LEARN MORE
                    </a>
                  </div>
                </article>
              </Carousel.Slide>
            ))}
          </Carousel>
        </div>
      </Container>

      {/* NEW: bottom-left corner brand */}
      <img
        src={logo}
        alt="Lighthouse"
        className="services__cornerBrand"
        draggable={false}
      />
    </Box>
  );
}
