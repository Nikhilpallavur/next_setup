import { Button, Text } from "@/components/ui";

export function Header() {
  return (
    <header className="flex items-center justify-between px-horizontal py-4">
      <Text variant="heading">MyApp</Text>
      <Button as="link" href="/login" variant="ghost">
        Login
      </Button>
    </header>
  );
}
