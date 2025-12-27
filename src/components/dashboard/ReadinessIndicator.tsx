import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReadinessIndicatorProps {
  errorCount: number;
  warningCount: number;
}

const ReadinessIndicator = ({ errorCount, warningCount }: ReadinessIndicatorProps) => {
  const isReady = errorCount === 0;
  const hasWarnings = warningCount > 0;

  return (
    <div
      className={cn(
        "relative rounded-2xl border-2 p-8 text-center overflow-hidden transition-all duration-500",
        isReady
          ? "border-success/30 bg-gradient-to-br from-success/5 to-success/10"
          : "border-destructive/30 bg-gradient-to-br from-destructive/5 to-destructive/10"
      )}
    >
      {/* Background glow */}
      <div
        className={cn(
          "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-3xl opacity-20",
          isReady ? "bg-success" : "bg-destructive"
        )}
      />

      <div className="relative">
        <div
          className={cn(
            "flex h-20 w-20 items-center justify-center rounded-full mx-auto mb-4 animate-scale-in",
            isReady ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"
          )}
        >
          {isReady ? (
            <CheckCircle2 className="h-10 w-10" />
          ) : (
            <XCircle className="h-10 w-10" />
          )}
        </div>

        <h2
          className={cn(
            "text-2xl font-bold mb-2",
            isReady ? "text-success" : "text-destructive"
          )}
        >
          {isReady ? "Submission Ready" : "Needs Attention"}
        </h2>

        <p className="text-muted-foreground mb-4">
          {isReady
            ? "Your documents appear to be compliant and consistent. You can proceed with submission to your bank or CHA."
            : `Found ${errorCount} error${errorCount !== 1 ? "s" : ""} that need${errorCount === 1 ? "s" : ""} to be fixed before submission.`}
        </p>

        {hasWarnings && isReady && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warning/10 text-warning text-sm">
            <AlertTriangle className="h-4 w-4" />
            <span>{warningCount} warning{warningCount !== 1 ? "s" : ""} to review</span>
          </div>
        )}

        {!isReady && (
          <p className="text-sm text-muted-foreground">
            Review the errors below and update your documents accordingly.
          </p>
        )}
      </div>
    </div>
  );
};

export default ReadinessIndicator;
