import { Globe, Package, Plane } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  countries,
  productCategories,
  ShipmentContext,
} from "@/lib/shipmentContext";

interface ShipmentContextCardProps {
  context: ShipmentContext;
  onChange: (context: ShipmentContext) => void;
}

const ShipmentContextCard = ({ context, onChange }: ShipmentContextCardProps) => {
  return (
    <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Plane className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Shipment Context</h3>
          <p className="text-sm text-muted-foreground">
            These details determine which validation rules are applied
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {/* Origin Country */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Globe className="h-4 w-4 text-primary" />
            Export Origin
          </label>
          <Select
            value={context.originCountry}
            onValueChange={(value) =>
              onChange({ ...context, originCountry: value })
            }
          >
            <SelectTrigger className="bg-background">
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent className="bg-background border border-border z-50 max-h-[300px]">
              {countries.map((country) => (
                <SelectItem key={country.code} value={country.code}>
                  {country.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Destination Country */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Globe className="h-4 w-4 text-primary" />
            Destination
          </label>
          <Select
            value={context.destinationCountry}
            onValueChange={(value) =>
              onChange({ ...context, destinationCountry: value })
            }
          >
            <SelectTrigger className="bg-background">
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent className="bg-background border border-border z-50 max-h-[300px]">
              {countries.map((country) => (
                <SelectItem key={country.code} value={country.code}>
                  {country.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Product Category */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Package className="h-4 w-4 text-primary" />
            Product Category
          </label>
          <Select
            value={context.productCategory}
            onValueChange={(value) =>
              onChange({ ...context, productCategory: value })
            }
          >
            <SelectTrigger className="bg-background">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent className="bg-background border border-border z-50 max-h-[300px]">
              {productCategories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default ShipmentContextCard;
