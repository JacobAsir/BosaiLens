import { cn } from "@/lib/utils";
import { SEVERITY_COLORS } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";

interface SeverityBadgeProps {
  severity: "advisory" | "watch" | "warning" | "emergency" | "unknown";
  label: string;
  className?: string;
}

export function SeverityBadge({ severity, label, className }: SeverityBadgeProps) {
  const colorClass = SEVERITY_COLORS[severity] || SEVERITY_COLORS.unknown;
  
  return (
    <Badge 
      variant="outline" 
      className={cn("font-medium shadow-sm transition-colors", colorClass, className)}
      data-testid={`badge-severity-${severity}`}
    >
      {label}
    </Badge>
  );
}
