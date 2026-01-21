import { Text } from "@/components/ui";

type CardHeaderProps = {
  title: string;
  subtitle?: string;
};

export function CardHeader({ title, subtitle }: CardHeaderProps) {
  return (
    <div className="mb-4">
      <Text variant="heading">{title}</Text>
      {subtitle && <Text variant="caption">{subtitle}</Text>}
    </div>
  );
}
