import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/research-paper")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "research-paper", replace: true });
  },
});