import { useState } from "react";
import { ChevronDown, ChevronUp, AlertCircle, AlertTriangle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ValidationError {
  id: string;
  field: string;
  document: "Commercial Invoice" | "Packing List" | "Cross-Document";
  severity: "error" | "warning" | "info";
  message: string;
  explanation: string;
}

interface ErrorCardProps {
  error: ValidationError;
}

const severityConfig = {
  error: {
    icon: AlertCircle,
    bg: "bg-destructive/5 border-destructive/20",
    iconBg: "bg-destructive/10 text-destructive",
    badge: "bg-destructive/10 text-destructive",
    label: "Error",
  },
  warning: {
    icon: AlertTriangle,
    bg: "bg-warning/5 border-warning/20",
    iconBg: "bg-warning/10 text-warning",
    badge: "bg-warning/10 text-warning",
    label: "Warning",
  },
  info: {
    icon: Info,
    bg: "bg-info/5 border-info/20",
    iconBg: "bg-info/10 text-info",
    badge: "bg-info/10 text-info",
    label: "Info",
  },
};

const ErrorCard = ({ error }: ErrorCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const config = severityConfig[error.severity];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "rounded-xl border overflow-hidden transition-all duration-300",
        config.bg
      )}
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 flex items-start gap-4 text-left hover:bg-foreground/5 transition-colors"
      >
        <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", config.iconBg)}>
          <Icon className="h-5 w-5" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", config.badge)}>
              {config.label}
            </span>
            <span className="text-xs text-muted-foreground">
              {error.document} • {error.field}
            </span>
          </div>
          <p className="font-medium text-foreground">{error.message}</p>
        </div>

        <div className="shrink-0 text-muted-foreground">
          {isExpanded ? (
            <ChevronUp className="h-5 w-5" />
          ) : (
            <ChevronDown className="h-5 w-5" />
          )}
        </div>
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 animate-slide-down">
          <div className="ml-14 p-4 rounded-lg bg-background/80 border border-border/50">
            <p className="text-sm font-medium text-foreground mb-2">Why this may cause rejection:</p>
            <p className="text-sm text-muted-foreground">{error.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ErrorCard;
