"use client";

import { Footer, Header } from "@/components/layout";
import { Button, Card, Image, Text } from "@/components/ui";

import { useUserProfile } from "@/hooks/useUserProfile";
import { useQuery } from "@tanstack/react-query";
import { getExternalTodos } from "@/services/external.service";

export default function Home() {
  /* ---------- Internal API ---------- */
  const {
    data: user,
    isLoading: userLoading,
    error: userError,
  } = useUserProfile();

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
      <main className="flex flex-1 items-center justify-center px-header-x-md py-card-y-lg">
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

          {/* User Profile */}
          <div className="flex flex-col gap-4">
            <Text variant="heading">
              Welcome{user ? `, ${user.name}` : ""}
            </Text>

            {userLoading && (
              <Text variant="body">Loading your profile...</Text>
            )}

            {userError && (
              <Text variant="body" className="text-red-500">
                Failed to load profile
              </Text>
            )}

            {user && (
              <Text variant="body" className="max-w-md">
                You are logged in with <strong>{user.email}</strong>.
              </Text>
            )}
          </div>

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
      </main>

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
