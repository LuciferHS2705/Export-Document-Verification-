import { Globe, Package, ArrowRight } from "lucide-react";
import { ShipmentContext, getCountryName, getCategoryName } from "@/lib/shipmentContext";

interface ShipmentContextBadgeProps {
  context: ShipmentContext;
}

const ShipmentContextBadge = ({ context }: ShipmentContextBadgeProps) => {
  return (
    <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
      <h3 className="text-sm font-medium text-muted-foreground mb-3">Validation Context</h3>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background border border-border">
          <Globe className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">{getCountryName(context.originCountry)}</span>
        </div>
        <ArrowRight className="h-4 w-4 text-muted-foreground" />
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background border border-border">
          <Globe className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">{getCountryName(context.destinationCountry)}</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background border border-border">
          <Package className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">{getCategoryName(context.productCategory)}</span>
        </div>
      </div>
    </div>
  );
};

export default ShipmentContextBadge;
