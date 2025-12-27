import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Info, Globe, Package, Shield, Zap } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FileUploadCard from "@/components/upload/FileUploadCard";
import { Button } from "@/components/ui/button";

const Upload = () => {
  const navigate = useNavigate();
  const [commercialInvoice, setCommercialInvoice] = useState<File | null>(null);
  const [packingList, setPackingList] = useState<File | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  const canProceed = commercialInvoice && packingList;

  const handleValidate = async () => {
    if (!canProceed) return;
    
    setIsValidating(true);
    
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // Navigate to dashboard with mock data
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-16 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 tech-grid opacity-30" />
        <div className="absolute top-20 -right-40 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
        
        <div className="container max-w-3xl relative">
          {/* Page Header */}
          <div className="text-center mb-12">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-glow mb-6">
              <Zap className="h-8 w-8" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Upload Your Documents
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Upload your Commercial Invoice and Packing List to check for 
              compliance and consistency before submission.
            </p>
          </div>

          {/* Fixed Parameters Notice */}
          <div className="mb-10 p-5 rounded-2xl bg-primary/5 border border-primary/20 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Info className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-foreground mb-3">
                  MVP Scope: Fixed Export Parameters
                </p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background border border-border">
                    <Globe className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Destination:</span>
                    <span className="font-medium text-foreground">United States (USA)</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background border border-border">
                    <Package className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Category:</span>
                    <span className="font-medium text-foreground">Textiles</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Upload Cards */}
          <div className="space-y-6 mb-12">
            <FileUploadCard
              title="Commercial Invoice"
              description="PDF containing invoice details, HS codes, Incoterms, etc."
              file={commercialInvoice}
              onFileChange={setCommercialInvoice}
            />
            <FileUploadCard
              title="Packing List"
              description="PDF containing package details, weights, and quantities"
              file={packingList}
              onFileChange={setPackingList}
            />
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <Button
              variant="hero"
              size="xl"
              onClick={handleValidate}
              disabled={!canProceed || isValidating}
              className="gap-3 min-w-[240px]"
            >
              {isValidating ? (
                <>
                  <div className="h-5 w-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Validating...
                </>
              ) : (
                <>
                  Validate Documents
                  <ArrowRight className="h-5 w-5" />
                </>
              )}
            </Button>
            
            {!canProceed && (
              <p className="text-sm text-muted-foreground mt-4">
                Please upload both documents to proceed
              </p>
            )}
            
            {/* Trust badges */}
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <span>Secure Upload</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                <span>Instant Processing</span>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-16 p-5 rounded-2xl bg-muted/50 border border-border/50">
            <p className="text-xs text-muted-foreground text-center leading-relaxed">
              <strong className="text-foreground">Note:</strong> This is an MVP demonstration. In production, 
              documents would be processed using AI for intelligent field extraction and validation.
              Current demo uses mock validation data.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Upload;
