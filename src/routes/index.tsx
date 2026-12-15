import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Página em branco" },
      {
        name: "description",
        content: "Uma página em branco, pronta para receber conteúdo.",
      },
      { property: "og:title", content: "Página em branco" },
      {
        property: "og:description",
        content: "Uma página em branco, pronta para receber conteúdo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BlankPage,
});

function BlankPage() {
  return <div className="min-h-screen bg-background" />;
}
