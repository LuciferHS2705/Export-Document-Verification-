import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatusCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  variant: "success" | "warning" | "error" | "info";
  subtitle?: string;
}

const variantStyles = {
  success: {
    bg: "bg-success/10",
    icon: "bg-success/20 text-success",
    text: "text-success",
  },
  warning: {
    bg: "bg-warning/10",
    icon: "bg-warning/20 text-warning",
    text: "text-warning",
  },
  error: {
    bg: "bg-destructive/10",
    icon: "bg-destructive/20 text-destructive",
    text: "text-destructive",
  },
  info: {
    bg: "bg-info/10",
    icon: "bg-info/20 text-info",
    text: "text-info",
  },
};

const StatusCard = ({ title, value, icon: Icon, variant, subtitle }: StatusCardProps) => {
  const styles = variantStyles[variant];

  return (
    <div className={cn("p-5 rounded-xl border border-border/50 shadow-soft", styles.bg)}>
      <div className="flex items-start justify-between mb-3">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", styles.icon)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
      <p className={cn("text-2xl font-bold", styles.text)}>{value}</p>
      {subtitle && (
        <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
      )}
    </div>
  );
};

export default StatusCard;
