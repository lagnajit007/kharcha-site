import { live } from "@/content/features";
export function StatusPill() {
  return live("goals") ? null : <span className="status">Coming soon</span>;
}
