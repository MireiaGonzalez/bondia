import {
  Button,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
  Anchor,
} from "@mantine/core";
import { Link } from "react-router";

export function LoginForm() {
  return (
    <Stack gap="md" w="100%" maw={400}>
      <Stack gap="xs">
        <Title order={1} c="var(--bondia-color-forest)" fw={600}>
          Welcome back!
        </Title>
        <Text size="sm" c="var(--mantine-color-sage-8)">
          Log in to your BonDia account.
        </Text>
      </Stack>
      <form onSubmit={(e) => e.preventDefault()}>
        <Stack gap="md">
          <TextInput
            label="Username"
            placeholder="Enter your username"
            name="username"
            autoComplete="username"
            required
          />
          <PasswordInput
            label="Password"
            placeholder="Enter your password"
            name="password"
            autoComplete="current-password"
            required
          />
          <Button type="submit">Login</Button>
        </Stack>
      </form>
      <Text size="sm">
        Don't have an account yet?{" "}
        <Anchor
          component={Link}
          to="/register"
          size="sm"
          style={{ cursor: "pointer" }}
        >
          Sign up
        </Anchor>
      </Text>
    </Stack>
  );
}
