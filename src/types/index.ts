// Mendefinisikan tipe data statis agar kode lebih terstruktur dan strict
export type CatalogSummary = {
  total: number;
  byCategory: Map<string, number>;
};

export type MemberStats = {
  totalBorrowed: number;
  activeLoans: number;
  totalFine: number;
};