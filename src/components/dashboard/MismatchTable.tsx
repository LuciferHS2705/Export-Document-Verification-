import { GitCompare } from "lucide-react";

export interface Mismatch {
  id: string;
  field: string;
  invoiceValue: string;
  packingListValue: string;
}

interface MismatchTableProps {
  mismatches: Mismatch[];
}

const MismatchTable = ({ mismatches }: MismatchTableProps) => {
  if (mismatches.length === 0) {
    return (
      <div className="rounded-xl border border-success/20 bg-success/5 p-6 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10 text-success mx-auto mb-3">
          <GitCompare className="h-6 w-6" />
        </div>
        <p className="font-medium text-success">No Mismatches Found</p>
        <p className="text-sm text-muted-foreground mt-1">
          Commercial Invoice and Packing List are consistent
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border/50 overflow-hidden">
      <div className="bg-muted/30 px-4 py-3 border-b border-border/50">
        <div className="flex items-center gap-2">
          <GitCompare className="h-5 w-5 text-warning" />
          <h3 className="font-semibold">Cross-Document Mismatches</h3>
          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-warning/10 text-warning">
            {mismatches.length} found
          </span>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50 bg-muted/20">
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Field
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Commercial Invoice
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Packing List
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {mismatches.map((mismatch) => (
              <tr key={mismatch.id} className="hover:bg-muted/20 transition-colors">
                <td className="px-4 py-3 text-sm font-medium text-foreground">
                  {mismatch.field}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  <span className="px-2 py-1 rounded bg-destructive/10 text-destructive">
                    {mismatch.invoiceValue}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  <span className="px-2 py-1 rounded bg-destructive/10 text-destructive">
                    {mismatch.packingListValue}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MismatchTable;
