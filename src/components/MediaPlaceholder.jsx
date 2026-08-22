import { CircuitBoard, Database, Gauge, MonitorCog, PanelsTopLeft, Wrench } from "lucide-react";

const icons = {
  device: CircuitBoard,
  wiring: Wrench,
  dashboard: Gauge,
  database: Database,
  experience: PanelsTopLeft,
  default: MonitorCog,
};

export default function MediaPlaceholder({ type = "default", label, compact = false }) {
  const Icon = icons[type] || icons.default;

  return (
    <div className={`media-placeholder ${compact ? "media-placeholder-compact" : ""}`} aria-label={`${label} placeholder`}>
      <span className="placeholder-grid" aria-hidden="true" />
      <div className="placeholder-content">
        <Icon size={compact ? 24 : 42} strokeWidth={1.5} aria-hidden="true" />
        <span>{label}</span>
      </div>
    </div>
  );
}
