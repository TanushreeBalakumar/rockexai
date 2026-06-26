import { createFileRoute } from "@tanstack/react-router";
import ZoneDetail from "@/pages/ZoneDetail";

export const Route = createFileRoute("/zone/$zoneId")({
  component: ZoneDetail,
});
