export type Contribution = {
  id: string;
  title: string;
  description: string;
  amount: string; // e.g. "TZS 20,000" or "Kiasi kadri ya uwezo"
  accountName: string;
  accountNumber: string;
  paymentMethod: string; // e.g. "NMB Bank", "M-Pesa", "Tigo Pesa"
  deadline: string; // free text, e.g. "30 Novemba 2026" — empty string if none
  active: boolean;
  createdAt: string;
  updatedAt: string;
};
