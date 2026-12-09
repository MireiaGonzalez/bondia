import { Box, Stack, Title, Text } from "@mantine/core";
import styles from "./LoginPage.module.css";
import { Logo } from "../components/logo/Logo";

export function LoginPage() {
  return (
    <div className={styles.main}>
      <Box className={styles.brandSection}>
        <Stack align="flex-start" gap="lg">
          <Logo />
          <Stack gap="xs">
            <Title order={2} className={styles.title}>
              Make your life easier
            </Title>
            <Text className={styles.description}>
              Understand yourself better and make taking care of yourself part
              of your everyday life.
            </Text>
          </Stack>
        </Stack>
      </Box>
      <Box className={styles.loginSection}>
        <Title>Login</Title>
      </Box>
    </div>
  );
}
