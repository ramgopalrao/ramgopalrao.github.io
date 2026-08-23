export interface Customer {
  id: string;
  customerName: string;
  customerGstNo: string;
  contactPerson: string;
  contactNumber: string;
  createdAt: string;
  updatedAt: string;
}

export interface Phase1Data {
  customerName: string;
  customerBranch: string;
  poNumber: string;
  loadingPlannedDate: string; // ISO YYYY-MM-DD
  materialRequiredDate: string; // ISO YYYY-MM-DD
  itemName: string;
  poQty: number;
  itemPrice: number;
}

export interface Phase2Data {
  loadedDate: string; // ISO YYYY-MM-DD
  loadingPort: string;
  vehicleNumber: string;
  transporterName: string;
  lrNumber: string;
  loadedQty: number;
}

export interface Phase3Data {
  vehicleReportDate: string; // ISO YYYY-MM-DD
}

export interface Phase4Data {
  unloadDate: string; // ISO YYYY-MM-DD
  unloadedQty: number;
  shortageQty: number;
  materialQuality: string; // e.g. "Approved", "Grade A", "Accepted with Deviation", "Rejected"
}

export interface Phase5Data {
  transporterInvNo: string;
  invDate: string; // ISO YYYY-MM-DD
  invRate: number;
  invTax: number;
  additionalCharges: number;
  totalInvValue: number;
  deductions: number;
}

export interface SupplyRecord extends Partial<Phase1Data>, Partial<Phase2Data>, Partial<Phase3Data>, Partial<Phase4Data>, Partial<Phase5Data> {
  id: string;
  currentPhase: number; // 1, 2, 3, 4, 5 (0 if draft)
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export type FilterCategory = 'all' | 'progress' | 'logged' | 'shortage';

export type SortDirection = 'asc' | 'desc';

export interface SortState {
  key: keyof SupplyRecord;
  direction: SortDirection;
  secondaryKey?: keyof SupplyRecord;
  secondaryDirection?: SortDirection;
}

export type TableViewMode = 'standard' | 'logistics' | 'financials' | 'all';
