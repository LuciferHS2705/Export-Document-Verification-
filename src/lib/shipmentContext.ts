export interface Country {
  code: string;
  name: string;
}

export interface ProductCategory {
  id: string;
  name: string;
}

export interface ShipmentContext {
  originCountry: string;
  destinationCountry: string;
  productCategory: string;
}

export const countries: Country[] = [
  { code: "IN", name: "India" },
  { code: "US", name: "United States" },
  { code: "CN", name: "China" },
  { code: "DE", name: "Germany" },
  { code: "GB", name: "United Kingdom" },
  { code: "JP", name: "Japan" },
  { code: "FR", name: "France" },
  { code: "IT", name: "Italy" },
  { code: "CA", name: "Canada" },
  { code: "AU", name: "Australia" },
  { code: "BR", name: "Brazil" },
  { code: "MX", name: "Mexico" },
  { code: "KR", name: "South Korea" },
  { code: "ES", name: "Spain" },
  { code: "NL", name: "Netherlands" },
  { code: "TR", name: "Turkey" },
  { code: "SA", name: "Saudi Arabia" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "SG", name: "Singapore" },
  { code: "MY", name: "Malaysia" },
  { code: "TH", name: "Thailand" },
  { code: "ID", name: "Indonesia" },
  { code: "VN", name: "Vietnam" },
  { code: "PH", name: "Philippines" },
  { code: "BD", name: "Bangladesh" },
  { code: "PK", name: "Pakistan" },
  { code: "ZA", name: "South Africa" },
  { code: "EG", name: "Egypt" },
  { code: "NG", name: "Nigeria" },
  { code: "KE", name: "Kenya" },
  { code: "RU", name: "Russia" },
  { code: "PL", name: "Poland" },
  { code: "SE", name: "Sweden" },
  { code: "NO", name: "Norway" },
  { code: "DK", name: "Denmark" },
  { code: "FI", name: "Finland" },
  { code: "BE", name: "Belgium" },
  { code: "CH", name: "Switzerland" },
  { code: "AT", name: "Austria" },
  { code: "PT", name: "Portugal" },
  { code: "GR", name: "Greece" },
  { code: "CZ", name: "Czech Republic" },
  { code: "HU", name: "Hungary" },
  { code: "RO", name: "Romania" },
  { code: "IL", name: "Israel" },
  { code: "NZ", name: "New Zealand" },
  { code: "CL", name: "Chile" },
  { code: "AR", name: "Argentina" },
  { code: "CO", name: "Colombia" },
  { code: "PE", name: "Peru" },
];

export const productCategories: ProductCategory[] = [
  { id: "textiles", name: "Textiles & Apparel" },
  { id: "electronics", name: "Electronics & Components" },
  { id: "machinery", name: "Machinery & Equipment" },
  { id: "chemicals", name: "Chemicals & Pharmaceuticals" },
  { id: "food", name: "Food & Agricultural Products" },
  { id: "automotive", name: "Automotive Parts" },
  { id: "furniture", name: "Furniture & Home Goods" },
  { id: "metals", name: "Metals & Metal Products" },
  { id: "plastics", name: "Plastics & Rubber" },
  { id: "medical", name: "Medical Equipment" },
  { id: "jewelry", name: "Jewelry & Precious Stones" },
  { id: "leather", name: "Leather Goods" },
  { id: "handicrafts", name: "Handicrafts & Artisan Products" },
  { id: "toys", name: "Toys & Games" },
  { id: "cosmetics", name: "Cosmetics & Personal Care" },
];

export const defaultShipmentContext: ShipmentContext = {
  originCountry: "IN",
  destinationCountry: "US",
  productCategory: "textiles",
};

export function getCountryName(code: string): string {
  return countries.find((c) => c.code === code)?.name || code;
}

export function getCategoryName(id: string): string {
  return productCategories.find((c) => c.id === id)?.name || id;
}
