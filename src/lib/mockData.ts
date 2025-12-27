import { ValidationError } from "@/components/dashboard/ErrorCard";
import { Mismatch } from "@/components/dashboard/MismatchTable";

export const mockErrors: ValidationError[] = [
  {
    id: "1",
    field: "HS Code",
    document: "Commercial Invoice",
    severity: "error",
    message: "Invalid HS Code format detected",
    explanation:
      "The HS Code '520100' is incomplete. Indian textile exports typically require 8-digit HS codes (e.g., 52010011). Customs authorities will reject documents with invalid or incomplete HS codes, causing shipment delays of 5-10 days.",
  },
  {
    id: "2",
    field: "Incoterms",
    document: "Commercial Invoice",
    severity: "error",
    message: "Incoterms field is missing",
    explanation:
      "Incoterms (e.g., FOB, CIF, EXW) define delivery responsibilities. Banks require this for LC processing. Missing Incoterms can result in document rejection and payment delays.",
  },
  {
    id: "3",
    field: "Currency",
    document: "Commercial Invoice",
    severity: "warning",
    message: "Currency mismatch with destination country",
    explanation:
      "Invoice shows INR but exports to USA typically use USD. While not always required, using the destination country's currency or USD is recommended to avoid confusion during customs clearance.",
  },
  {
    id: "4",
    field: "Buyer Address",
    document: "Commercial Invoice",
    severity: "warning",
    message: "Incomplete buyer address - missing ZIP code",
    explanation:
      "The buyer's address is missing the ZIP/postal code. While this may not cause immediate rejection, incomplete addresses can delay customs clearance and may trigger additional verification.",
  },
  {
    id: "5",
    field: "Net Weight",
    document: "Cross-Document",
    severity: "error",
    message: "Net weight mismatch between documents",
    explanation:
      "Commercial Invoice shows 500 KG but Packing List shows 520 KG. This inconsistency will be flagged by customs, potentially resulting in cargo inspection and delays of 3-7 days.",
  },
];

export const mockMismatches: Mismatch[] = [
  {
    id: "1",
    field: "Total Quantity",
    invoiceValue: "1,000 pcs",
    packingListValue: "1,050 pcs",
  },
  {
    id: "2",
    field: "Net Weight",
    invoiceValue: "500 KG",
    packingListValue: "520 KG",
  },
  {
    id: "3",
    field: "Consignee Name",
    invoiceValue: "ABC Textiles Inc.",
    packingListValue: "ABC Textile Inc.",
  },
];

export const mockInvoiceData = {
  name: "Commercial Invoice",
  fileName: "invoice_exp_2024_001.pdf",
  status: "invalid" as const,
  fieldCount: 18,
  errorCount: 4,
};

export const mockPackingListData = {
  name: "Packing List",
  fileName: "packing_list_2024_001.pdf",
  status: "invalid" as const,
  fieldCount: 12,
  errorCount: 2,
};
