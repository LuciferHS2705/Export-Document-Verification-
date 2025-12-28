import { FileText, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface DocumentSummaryProps {
  name: string;
  fileName: string;
  status: "valid" | "invalid" | "processing" | "warning";
  fieldCount: number;
  errorCount: number;
}

const statusConfig = {
  valid: {
    icon: CheckCircle2,
    bg: "bg-success/10 border-success/20",
    iconColor: "text-success",
    label: "Valid",
    labelBg: "bg-success/10 text-success",
  },
  invalid: {
    icon: AlertCircle,
    bg: "bg-destructive/10 border-destructive/20",
    iconColor: "text-destructive",
    label: "Issues Found",
    labelBg: "bg-destructive/10 text-destructive",
  },
  processing: {
    icon: FileText,
    bg: "bg-muted border-border",
    iconColor: "text-muted-foreground",
    label: "Processing",
    labelBg: "bg-muted text-muted-foreground",
  },
  warning: {
    icon: AlertCircle,
    bg: "bg-warning/10 border-warning/20",
    iconColor: "text-warning",
    label: "Warnings",
    labelBg: "bg-warning/10 text-warning",
  },
};

const DocumentSummary = ({
  name,
  fileName,
  status,
  fieldCount,
  errorCount,
}: DocumentSummaryProps) => {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className={cn("rounded-xl border p-5 transition-all", config.bg)}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-background shadow-soft">
            <FileText className="h-5 w-5 text-foreground" />
          </div>
          <div>
            <p className="font-semibold text-foreground">{name}</p>
            <p className="text-xs text-muted-foreground truncate max-w-[150px]">
              {fileName}
            </p>
          </div>
        </div>
        <span className={cn("text-xs font-medium px-2 py-1 rounded-full", config.labelBg)}>
          {config.label}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-lg bg-background/50">
          <p className="text-xs text-muted-foreground mb-1">Fields Checked</p>
          <p className="text-lg font-bold text-foreground">{fieldCount}</p>
        </div>
        <div className="p-3 rounded-lg bg-background/50">
          <p className="text-xs text-muted-foreground mb-1">Issues</p>
          <p className={cn("text-lg font-bold", errorCount > 0 ? "text-destructive" : "text-success")}>
            {errorCount}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DocumentSummary;
