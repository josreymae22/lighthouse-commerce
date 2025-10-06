import { Group, Text } from "@mantine/core";

export function FooterBar() {
  return (
    <Group
      justify="space-between"
      px="md"
      py="lg"
      style={{ borderTop: "1px solid var(--mantine-color-dark-5)" }}
    >
      <Text size="sm" c="dimmed">
        © {new Date().getFullYear()} Lighthouse
      </Text>
      <Text size="sm" c="dimmed">
        Terms • Privacy
      </Text>
    </Group>
  );
}
