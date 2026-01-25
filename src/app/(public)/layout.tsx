import ConditionalLayout from "@/components/layout/conditionalLayout";
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ConditionalLayout>
        <main>{children}</main>
      </ConditionalLayout>
    </>
  );
}
