// src/components/HeaderBar.tsx
import { Box, Group, UnstyledButton } from "@mantine/core";
import logo from "../assets/images/lighthouse-logo.png";
import "../styles/header.scss"; // 👈 add this

type HeaderBarProps = { hidden?: boolean };

function NavPill({ children }: { children: React.ReactNode }) {
  return (
    <UnstyledButton className="navpill">
      <span className="navpill-underline" />
      <span>{children}</span>
    </UnstyledButton>
  );
}

function FilledCTA({ children }: { children: React.ReactNode }) {
  return (
    <UnstyledButton
      className="cta-pill"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 9999,
        paddingBlock: 10,
        paddingInline: 18,
        textTransform: "uppercase",
        letterSpacing: 1,
        fontSize: 18,
        fontWeight: 800,
        background: "var(--mantine-color-brand-4)",
        color: "#0e211c",
        cursor: "pointer",
        transition: "background-color .18s ease",
      }}
    >
      {children}
    </UnstyledButton>
  );
}

export function HeaderBar({ hidden = false }: HeaderBarProps) {
  return (
    <Box
      px="lg"
      pt={40}
      pb={40}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center",
        borderBottom: "2px solid var(--mantine-color-brand-4)",
        background: "#122823",
        position: "sticky",
        top: 0,
        zIndex: 50,
        transform: hidden ? "translateY(-110%)" : "translateY(0)",
        transition: "transform .32s ease",
        pointerEvents: hidden ? "none" : "auto",
      }}
    >
      <Group gap="sm">
        <NavPill>Home</NavPill>
        <NavPill>About</NavPill>
        <NavPill>Team</NavPill>
        <NavPill>Shop</NavPill>
      </Group>

      <Box
        component="a"
        href="/"
        style={{ display: "flex", justifyContent: "center" }}
      >
        <img
          src={logo}
          alt="Lighthouse"
          draggable={false}
          style={{ height: 28, objectFit: "contain" }}
        />
      </Box>

      <Group gap="sm" justify="flex-end">
        <NavPill>Services</NavPill>
        <NavPill>Contact Us</NavPill>
        <FilledCTA>Book a Consult</FilledCTA>
      </Group>
    </Box>
  );
}
