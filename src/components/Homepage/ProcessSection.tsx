import { Accordion, Box, Container, Grid, Text, Title } from "@mantine/core";
import "../../styles/home/process.scss";
import "../../styles/ui.scss";
import lhMark from "../../assets/images/LIGHTHOUSE_Extended-Fluro.png";

const steps = [
  {
    label: "Doctors Consult",
    content:
      "Empowering men to unlock their potential through health, fitness and wellness. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper.",
  },
  {
    label: "Discovery",
    content:
      "We learn your goals, history, and constraints to tailor your plan.",
  },
  {
    label: "Baselines",
    content:
      "Establish movement, sleep, and nutrition baselines to measure progress.",
  },
  {
    label: "Doctor Consult",
    content:
      "Review labs + history with a qualified professional and align the plan.",
  },
  {
    label: "Ongoing Support",
    content: "Weekly check-ins, adjustments, and education to keep momentum.",
  },
  {
    label: "Care Plan",
    content:
      "A practical, sustainable protocol across training, sleep, and nutrition.",
  },
  {
    label: "Retesting",
    content:
      "Periodic assessments to verify progress and recalibrate as needed.",
  },
  {
    label: "We Do It All Again",
    content: "Iterate with new data to continuously optimize outcomes.",
  },
];

export function ProcessSection() {
  return (
    <Box className="process" id="process">
      <Container size={1400}>
        <Title order={1} className="process__title">
          THE PROCESS
        </Title>

        <Grid gutter="xl" className="process__grid">
          <Grid.Col span={{ base: 12, md: 6 }} className="process__left">
            <Text className="process__lead">
              Empowering men to unlock their potential through health, fitness
              and wellness. Lorem ipsum dolor sit amet, consectetur adipiscing
              elit. Ut elit tellus, luctus nec ullamcorper.
            </Text>

            <Text className="process__body">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper.
            </Text>

            <button className="cta-pill process__cta">BOOK A CONSULT</button>

            <img
              src={lhMark}
              alt="Lighthouse Whole Body Health"
              className="process__badge"
              draggable={false}
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }}>
            <Accordion
              multiple={false}
              disableChevronRotation
              classNames={{
                root: "proc-acc",
                item: "proc-acc__item",
                control: "proc-acc__control",
                label: "proc-acc__label",
                panel: "proc-acc__panel",
                chevron: "proc-acc__chevron",
                content: "proc-acc__content",
              }}
              defaultValue="Discovery"
            >
              {steps.map((s) => (
                <Accordion.Item key={s.label} value={s.label}>
                  <Accordion.Control>{s.label}</Accordion.Control>
                  <Accordion.Panel>
                    <Text className="process__panel-text">{s.content}</Text>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}
