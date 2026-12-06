import { createFileRoute } from "@tanstack/react-router";
import { RestaurantPage } from "@/components/restaurant-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jinu's Corner | Late-Night Food in Kharghar" },
      { name: "description", content: "Maggi, Momos, Chinese Bhel and a casual BYOB-friendly hangout vibe at Shilp Chowk, Kharghar." },
      { property: "og:title", content: "Jinu's Corner — Kharghar's Late-Night Food Spot" },
      { property: "og:description", content: "Come for the Maggi, Momos and Chinese Bhel. Stay for the casual late-night vibe in Kharghar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <RestaurantPage />;
}
