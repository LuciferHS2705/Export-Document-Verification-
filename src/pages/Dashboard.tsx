import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FileText,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ArrowLeft,
  Download,
  RefreshCw
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StatusCard from "@/components/dashboard/StatusCard";
import DocumentSummary from "@/components/dashboard/DocumentSummary";
import ErrorCard from "@/components/dashboard/ErrorCard";
import MismatchTable from "@/components/dashboard/MismatchTable";
import ReadinessIndicator from "@/components/dashboard/ReadinessIndicator";
import ShipmentContextBadge from "@/components/dashboard/ShipmentContextBadge";
import { Button } from "@/components/ui/button";
import {
  mockErrors,
  mockMismatches,
  mockInvoiceData,
  mockPackingListData
} from "@/lib/mockData";
import { defaultShipmentContext, ShipmentContext } from "@/lib/shipmentContext";
import { ValidationReport } from "@/services/geminiService";

const Dashboard = () => {
  const location = useLocation();
  const [activeFilter, setActiveFilter] = useState<"all" | "error" | "warning" | "info">("all");

  // Get shipment context from navigation state or use defaults
  // Get shipment context from navigation state or use defaults
  const shipmentContext: ShipmentContext = location.state?.shipmentContext || defaultShipmentContext;
  const report: ValidationReport | undefined = location.state?.validationReport;

  // Use report data if available, otherwise fall back to mock data
  const errors = report?.errors || mockErrors;
  const mismatches = report?.mismatches || mockMismatches;
  const invoiceData = report?.invoiceData || mockInvoiceData;
  const packingListData = report?.packingListData || mockPackingListData;

  const errorCount = errors.filter((e) => e.severity === "error").length;
  const warningCount = errors.filter((e) => e.severity === "warning").length;
  const infoCount = errors.filter((e) => e.severity === "info").length;

  const filteredErrors =
    activeFilter === "all"
      ? errors
      : errors.filter((e) => e.severity === activeFilter);

  return (
    <div className="min-h-screen flex flex-col bg-muted/20">
      <Header />

      <main className="flex-1 py-8">
        <div className="container">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <Link
                to="/upload"
                className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Upload
              </Link>
              <h1 className="text-2xl sm:text-3xl font-bold">
                Validation Results
              </h1>
              <p className="text-muted-foreground mt-1">
                Review your document validation status and fix any issues
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="default" className="gap-2">
                <Download className="h-4 w-4" />
                Export Report
              </Button>
              <Link to="/upload">
                <Button variant="default" size="default" className="gap-2">
                  <RefreshCw className="h-4 w-4" />
                  New Validation
                </Button>
              </Link>
            </div>
          </div>

          {/* Shipment Context Badge */}
          <div className="mb-8">
            <ShipmentContextBadge context={shipmentContext} />
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatusCard
              title="Errors"
              value={errorCount}
              icon={AlertCircle}
              variant="error"
              subtitle="Must be fixed"
            />
            <StatusCard
              title="Warnings"
              value={warningCount}
              icon={AlertTriangle}
              variant="warning"
              subtitle="Review recommended"
            />
            <StatusCard
              title="Total Fields"
              value={invoiceData.fieldCount + packingListData.fieldCount}
              icon={FileText}
              variant="info"
              subtitle="Checked"
            />
            <StatusCard
              title="Documents"
              value="2"
              icon={CheckCircle2}
              variant="success"
              subtitle="Processed"
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Document Summary & Readiness */}
            <div className="lg:col-span-1 space-y-6">
              <div>
                <h2 className="text-lg font-semibold mb-4">Document Status</h2>
                <div className="space-y-4">
                  <DocumentSummary {...invoiceData} fileName={invoiceData.fileName || "commercial_invoice.pdf"} name="Commercial Invoice" />
                  <DocumentSummary {...packingListData} fileName={packingListData.fileName || "packing_list.pdf"} name="Packing List" />
                </div>
              </div>

              <ReadinessIndicator
                errorCount={errorCount}
                warningCount={warningCount}
              />
            </div>

            {/* Right Column - Errors & Mismatches */}
            <div className="lg:col-span-2 space-y-6">
              {/* Cross-Document Mismatches */}
              <div>
                <h2 className="text-lg font-semibold mb-4">
                  Cross-Document Consistency
                </h2>
                <MismatchTable mismatches={mismatches} />
              </div>

              {/* Validation Issues */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <h2 className="text-lg font-semibold">Validation Issues</h2>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={() => setActiveFilter("all")}
                      className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${activeFilter === "all"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                    >
                      All ({errors.length})
                    </button>
                    <button
                      onClick={() => setActiveFilter("error")}
                      className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${activeFilter === "error"
                        ? "bg-destructive text-destructive-foreground"
                        : "bg-destructive/10 text-destructive hover:bg-destructive/20"
                        }`}
                    >
                      Errors ({errorCount})
                    </button>
                    <button
                      onClick={() => setActiveFilter("warning")}
                      className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${activeFilter === "warning"
                        ? "bg-warning text-warning-foreground"
                        : "bg-warning/10 text-warning hover:bg-warning/20"
                        }`}
                    >
                      Warnings ({warningCount})
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredErrors.map((error, index) => (
                    <div
                      key={error.id}
                      className="animate-slide-up"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <ErrorCard error={error} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-12 p-4 rounded-lg bg-muted/50 border border-border/50">
            <p className="text-xs text-muted-foreground text-center">
              <strong>Disclaimer:</strong> This validation is for guidance only.
              Always verify final documents with your bank or CHA before submission.
              Xpo does not guarantee acceptance by regulatory authorities.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;