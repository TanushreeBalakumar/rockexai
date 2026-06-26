import { createFileRoute } from "@tanstack/react-router";
import ZoneOverview from "@/pages/ZoneOverview";

export const Route = createFileRoute("/zones")({
  component: ZoneOverview,
});
