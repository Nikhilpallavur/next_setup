import clsx from "clsx";
import { Button, Text } from "@/components/ui";
import { PADDING } from "@/styles/common";

export function Header() {
  return (
    <header
      className={clsx(
        "flex items-center justify-between ",  PADDING.appVerticalPadding,PADDING.appHorizontalPadding
      )}
    >
      <Text variant="heading">MyApp</Text>
      <Button as="link" href="/login" variant="ghost">
        Login
      </Button>
    </header>
  );
}