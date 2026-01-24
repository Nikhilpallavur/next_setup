"use client";

import { Footer, Header, Section } from "@/components/layout";
import { Button, Card, Image, Text } from "@/components/ui";

import { useQuery } from "@tanstack/react-query";
import { getExternalTodos } from "@/services/external.service";

export default function Home() {
  /* ---------- Internal API ---------- */


  /* ---------- External API ---------- */
  const {
    data: todos,
    isLoading: todosLoading,
  } = useQuery({
    queryKey: ["external-todos"],
    queryFn: getExternalTodos,
  });

  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <Section>
        <Card className="flex w-full max-w-3xl flex-col items-center gap-10 text-center sm:items-start sm:text-left">
          {/* Logo */}
          <Image
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
            className="self-center"
          />

          {/* External Todos */}
          <div className="flex w-full flex-col gap-3">
            <Text variant="subheading">External Todos</Text>

            {todosLoading && (
              <Text variant="body">Loading todos...</Text>
            )}

            {todos?.slice(0, 5).map((todo) => (
              <Text
                key={todo.id}
                variant="body"
                className={
                  todo.completed
                    ? "line-through text-text-secondary"
                    : ""
                }
              >
                • {todo.title}
              </Text>
            ))}
          </div>

          {/* Actions */}
          <div className="flex w-full flex-col gap-4 sm:flex-row">
            <Button
              as="link"
              href="https://vercel.com/new"
              target="_blank"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Deploy Now
            </Button>

            <Button
              as="link"
              href="https://nextjs.org/docs"
              target="_blank"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Documentation
            </Button>
          </div>
        </Card>
      </Section>

      {/* Footer */}
      <Footer
        brandName="GlowHer"
        description="Building elegant, scalable, and modern web experiences."
        links={[
          { label: "Home", href: "/" },
          { label: "Docs", href: "/docs" },
          { label: "About", href: "/about" },
        ]}
        secondaryLinks={[
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Terms of Service", href: "/terms" },
        ]}
      />
    </div>
  );
}
