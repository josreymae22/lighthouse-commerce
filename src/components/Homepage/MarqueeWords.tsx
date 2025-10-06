import { Box } from "@mantine/core";
import "../../styles/home/marquee.scss";

const WORDS = ["FITNESS", "WELLNESS", "BODY", "WORK-OUT", "STRENGTH", "HEALTH"];

export function MarqueeWords() {
  // Make one long row and clone it once for seamless wrap
  const row = [...WORDS, ...WORDS];

  return (
    <Box className="marquee" aria-label="Key concepts">
      <div className="marquee__viewport">
        <div className="marquee__track" aria-hidden>
          {row.map((w, i) => (
            <span key={i} className="marquee__word">
              {w}
            </span>
          ))}
        </div>

        {/* Clone track overlaps the first one to avoid gaps on ultra-wide screens */}
        <div className="marquee__track marquee__track--clone" aria-hidden>
          {row.map((w, i) => (
            <span key={`c-${i}`} className="marquee__word">
              {w}
            </span>
          ))}
        </div>
      </div>
    </Box>
  );
}
