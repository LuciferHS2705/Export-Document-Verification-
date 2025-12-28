
import { GoogleGenerativeAI } from "@google/generative-ai";
import { ShipmentContext, getCountryName, getCategoryName } from "@/lib/shipmentContext";
import { ValidationError } from "@/components/dashboard/ErrorCard";
import { Mismatch } from "@/components/dashboard/MismatchTable";

// Validation Report Interface
export interface ValidationReport {
    errors: ValidationError[];
    mismatches: Mismatch[];
    invoiceData: {
        fileName?: string;
        status: 'valid' | 'invalid' | 'warning';
        fieldCount: number;
        errorCount: number;
    };
    packingListData: {
        fileName?: string;
        status: 'valid' | 'invalid' | 'warning';
        fieldCount: number;
        errorCount: number;
    };
}

// Initialize Gemini API
// NOTE: In production, this key should be used in a backend service, not verified in client code
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(API_KEY);

const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = reader.result as string;
            // Remove data URL prefix (e.g., "data:application/pdf;base64,")
            const base64Data = base64String.split(",")[1];
            resolve({
                inlineData: {
                    data: base64Data,
                    mimeType: file.type,
                },
            });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
};

export const validateDocumentsWithGemini = async (
    invoice: File,
    packingList: File,
    context: ShipmentContext
): Promise<ValidationReport> => {
    if (!API_KEY) {
        throw new Error("Gemini API Key is missing. Please set VITE_GEMINI_API_KEY in .env");
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const invoicePart = await fileToGenerativePart(invoice);
    const packingListPart = await fileToGenerativePart(packingList);

    const origin = getCountryName(context.originCountry);
    const destination = getCountryName(context.destinationCountry);
    const category = getCategoryName(context.productCategory);

    const prompt = `
    You are an expert AI in Export Documentation Validation.
    Analyze the attached Commercial Invoice and Packing List for an export shipment.
    
    Shipment Context:
    - Origin: ${origin}
    - Destination: ${destination}
    - Product Category: ${category}
    
    Your Task:
    1. Extract key details from both documents.
    2. Check for internal consistency (Invoice totals, dates, requirements).
    3. Check for cross-document consistency (Weights, Quantities, Buyer/Seller names matching).
    4. Validate against specific requirement for ${destination} customs (e.g., HS Code format, Incoterms).
    5. Return a detailed validation report in strict JSON format.

    Output Schema (JSON only, no markdown):
    {
      "errors": [
        {
          "id": "unique_string",
          "field": "Field Name (e.g., HS Code)",
          "document": "Commercial Invoice" or "Packing List" or "Cross-Document",
          "severity": "error" or "warning",
          "message": "Short error message",
          "explanation": "Detailed explanation of why this is invalid for ${destination} or inconsistent."
        }
      ],
      "mismatches": [
        {
          "id": "unique_string",
          "field": "Field Name (e.g., Net Weight)",
          "invoiceValue": "Value from Invoice",
          "packingListValue": "Value from Packing List"
        }
      ],
      "invoiceData": {
        "status": "valid" or "invalid" or "warning",
        "fieldCount": number (fields identified),
        "errorCount": number
      },
      "packingListData": {
        "status": "valid" or "invalid" or "warning",
        "fieldCount": number,
        "errorCount": number
      }
    }
    
    If no errors/mismatches found, return empty arrays.
  `;

    try {
        const result = await model.generateContent([
            prompt,
            invoicePart,
            packingListPart
        ]);

        const response = result.response;
        const text = response.text();

        // Clean markdown code blocks if present
        const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();

        const parsedReport = JSON.parse(cleanedText) as ValidationReport;

        // Inject filenames from original files
        return {
            ...parsedReport,
            invoiceData: {
                ...parsedReport.invoiceData,
                fileName: invoice.name
            },
            packingListData: {
                ...parsedReport.packingListData,
                fileName: packingList.name
            }
        };
    } catch (error) {
        console.error("Gemini Validation Error:", error);
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        throw new Error(`Gemini Error: ${errorMessage}`);
    }
};
