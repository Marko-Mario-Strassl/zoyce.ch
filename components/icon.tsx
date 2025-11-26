import { Database, Monitor, Workflow } from "lucide-react";

const iconMap = {
  monitor: Monitor,
  workflow: Workflow,
  database: Database
};

export function getIcon(name?: string) {
  if (!name) return null;
  return iconMap[name as keyof typeof iconMap] ?? null;
}
