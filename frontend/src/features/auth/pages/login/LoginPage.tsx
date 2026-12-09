import { Box, Stack, Title, Text } from "@mantine/core";
import styles from "./LoginPage.module.css";
import { Logo } from "../../../../components/logo/Logo";
import { SunriseIllustration } from "../../../../components/illustrations/SunriseIllustration";
import { LoginForm } from "../../components/login-form/LoginForm";

export function LoginPage() {
  return (
    <div className={styles.main}>
      <Box className={styles.brandSection}>
        <Stack align="flex-start" gap="lg" className={styles.brandContent}>
          <Logo />
          <Stack gap="xs">
            <Title order={2} c="var(--bondia-color-forest)" fw={600}>
              Make your life easier
            </Title>
            <Text c="sage.8" maw="40ch">
              Understand yourself better and make taking care of yourself part
              of your everyday life.
            </Text>
          </Stack>
        </Stack>
        <div className={styles.illustration}>
          <SunriseIllustration />
        </div>
      </Box>
      <Box className={styles.loginSection}>
        <LoginForm />
      </Box>
    </div>
  );
}
