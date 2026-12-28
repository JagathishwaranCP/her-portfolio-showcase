import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/book-review")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "book-review", replace: true });
  },
});