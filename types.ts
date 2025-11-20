export enum InvoiceStyle {
  CORPORATE = 'CORPORATE',
  LEGAL = 'LEGAL',
  LOCAL = 'LOCAL',
}

export interface LineItem {
  id: string;
  description: string;
  originalDescription: string; // Keep the simple version
  cost: number;
}

export interface InvoiceData {
  senderName: string;
  clientName: string;
  currency: string;
  dueDate: string;
  items: LineItem[];
  style: InvoiceStyle;
  invoiceNumber: string;
  createdAt: string;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  description: string;
  cost: number;
  icon: string;
}

export type AppMode = 'EDITOR' | 'PREVIEW';