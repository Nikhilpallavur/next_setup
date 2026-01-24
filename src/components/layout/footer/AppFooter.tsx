import { Button, Text } from "@/components/ui";
import { PADDING } from "@/styles/common";
import clsx from "clsx";

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterProps = {
  brandName?: string;
  description?: string;

  links?: FooterLink[];
  secondaryLinks?: FooterLink[];

  copyrightText?: string;

  className?: string;
};

export function Footer({
  brandName = "MyApp",
  description = "Building reliable products for modern users.",

  links = [],
  secondaryLinks = [],

  copyrightText = `© ${new Date().getFullYear()} MyApp. All rights reserved.`,
  className,
}: FooterProps) {
  return (
    <footer
      className={clsx(
        "bg-bg-secondary text-text border-border border-t",
        PADDING.appVerticalPadding,
        PADDING.appHorizontalPadding,
        className
      )}
    >
      <div className="grid gap-8 md:grid-cols-3">
        {/* Brand */}
        <div>
          <Text variant="heading">{brandName}</Text>
          <Text variant="caption" className="mt-2 max-w-xs">
            {description}
          </Text>
        </div>

        {/* Primary links */}
        {links.length > 0 && (
          <div>
            <Text variant="subheading" className="mb-3">
              Links
            </Text>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Button
                    as="link"
                    href={link.href}
                    variant="ghost"
                    hoverAnimation="underline"
                    className="p-0"
                  >
                    {link.label}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Secondary links */}
        {secondaryLinks.length > 0 && (
          <div>
            <Text variant="subheading" className="mb-3">
              More
            </Text>
            <ul className="space-y-2">
              {secondaryLinks.map((link) => (
                <li key={link.href}>
                  <Button
                    as="link"
                    href={link.href}
                    variant="ghost"
                    hoverAnimation="underline"
                    className="p-0"
                  >
                    {link.label}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Bottom bar */}
      <div className="border-border mt-10 border-t pt-6">
        <Text variant="caption">{copyrightText}</Text>
      </div>
    </footer>
  );
}
