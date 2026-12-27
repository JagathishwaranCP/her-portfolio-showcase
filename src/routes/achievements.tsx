import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/achievements")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "achievements", replace: true });
  },
});
