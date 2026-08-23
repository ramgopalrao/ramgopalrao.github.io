import { SupplyRecord, Customer } from '../types';

const STORAGE_KEY = 'supply_logistics_database_v1';
const CUSTOMERS_STORAGE_KEY = 'supply_customers_database_v1';
const PASSWORD_KEY = 'supply_tracker_admin_password_v1';
export const DEFAULT_ADMIN_PASSWORD = 'admin123';

export const SEED_CUSTOMERS: Customer[] = [
  {
    id: 'CUST-101',
    customerName: 'Tata Steel Ltd',
    customerGstNo: '20AAACT2727Q1ZT',
    contactPerson: 'Rajesh Sharma (Logistics Manager)',
    contactNumber: '+91 98230 44120',
    createdAt: '2026-08-01T09:00:00.000Z',
    updatedAt: '2026-08-01T09:00:00.000Z',
  },
  {
    id: 'CUST-102',
    customerName: 'Larsen & Toubro Infra',
    customerGstNo: '33AAACL0140P1ZM',
    contactPerson: 'Anand Varma (Procurement Head)',
    contactNumber: '+91 97401 22890',
    createdAt: '2026-08-02T10:30:00.000Z',
    updatedAt: '2026-08-02T10:30:00.000Z',
  },
  {
    id: 'CUST-103',
    customerName: 'JSW Energy Project Ltd',
    customerGstNo: '27AAACJ2023K1ZV',
    contactPerson: 'Pooja Deshmukh (Supply Coordinator)',
    contactNumber: '+91 99304 88710',
    createdAt: '2026-08-03T11:15:00.000Z',
    updatedAt: '2026-08-03T11:15:00.000Z',
  },
  {
    id: 'CUST-104',
    customerName: 'Adani Ports & SEZ',
    customerGstNo: '24AABCA2804L1ZS',
    contactPerson: 'Vikram Patel (Freight Lead)',
    contactNumber: '+91 98791 55300',
    createdAt: '2026-08-04T14:00:00.000Z',
    updatedAt: '2026-08-04T14:00:00.000Z',
  },
  {
    id: 'CUST-105',
    customerName: 'UltraTech Cement Works',
    customerGstNo: '08AAACU3456N1ZQ',
    contactPerson: 'Suresh Mehta (Dispatch Incharge)',
    contactNumber: '+91 94140 77650',
    createdAt: '2026-08-05T15:45:00.000Z',
    updatedAt: '2026-08-05T15:45:00.000Z',
  },
];

/**
 * Returns current admin authorization password for deleting records
 */
export function getAdminPassword(): string {
  try {
    return localStorage.getItem(PASSWORD_KEY) || DEFAULT_ADMIN_PASSWORD;
  } catch {
    return DEFAULT_ADMIN_PASSWORD;
  }
}

/**
 * Updates administrator password in persistent storage
 */
export function setAdminPassword(newPassword: string): boolean {
  try {
    if (!newPassword || newPassword.trim().length === 0) return false;
    localStorage.setItem(PASSWORD_KEY, newPassword.trim());
    return true;
  } catch (error) {
    console.error('Error saving admin password:', error);
    return false;
  }
}

/**
 * Validates password attempt against stored admin password
 */
export function verifyAdminPassword(attempt: string): boolean {
  const currentPassword = getAdminPassword();
  return attempt.trim() === currentPassword.trim();
}

const SEED_DATA: SupplyRecord[] = [
  {
    id: 'REC-1001',
    currentPhase: 5,
    createdAt: '2026-08-10T08:00:00.000Z',
    updatedAt: '2026-08-18T14:30:00.000Z',
    // Phase 1
    customerName: 'Tata Steel Ltd',
    customerBranch: 'Jamshedpur Hub',
    poNumber: 'PO-TSL-2026-889',
    loadingPlannedDate: '2026-08-11',
    materialRequiredDate: '2026-08-18',
    itemName: 'Hot Rolled Steel Coils 2.5mm',
    poQty: 45,
    itemPrice: 58000,
    // Phase 2
    loadedDate: '2026-08-11',
    loadingPort: 'Haldia Sea Port Berth 4',
    vehicleNumber: 'JH-05-AB-7712',
    transporterName: 'Blue Dart Freight Logistics',
    lrNumber: 'LR-BDF-89412',
    loadedQty: 45,
    // Phase 3
    vehicleReportDate: '2026-08-15',
    // Phase 4
    unloadDate: '2026-08-16',
    unloadedQty: 45,
    shortageQty: 0,
    materialQuality: 'Approved - Grade A',
    // Phase 5
    transporterInvNo: 'INV-BDF-2026-092',
    invDate: '2026-08-18',
    invRate: 2400,
    invTax: 19440,
    additionalCharges: 1500,
    totalInvValue: 128940,
    deductions: 0
  },
  {
    id: 'REC-1002',
    currentPhase: 4,
    createdAt: '2026-08-12T09:15:00.000Z',
    updatedAt: '2026-08-20T11:00:00.000Z',
    // Phase 1
    customerName: 'Larsen & Toubro Infra',
    customerBranch: 'Chennai Metro Project Site 3',
    poNumber: 'PO-LT-INF-7721',
    loadingPlannedDate: '2026-08-14',
    materialRequiredDate: '2026-08-22',
    itemName: 'Reinforcement TMT Bars Fe 550D',
    poQty: 60,
    itemPrice: 52500,
    // Phase 2
    loadedDate: '2026-08-14',
    loadingPort: 'Visakhapatnam Port Quay 2',
    vehicleNumber: 'TN-04-E-4590',
    transporterName: 'VRL Heavy Carriers',
    lrNumber: 'LR-VRL-33019',
    loadedQty: 60,
    // Phase 3
    vehicleReportDate: '2026-08-19',
    // Phase 4
    unloadDate: '2026-08-20',
    unloadedQty: 58,
    shortageQty: 2,
    materialQuality: 'Accepted with 2 MT Shortage Claim',
  },
  {
    id: 'REC-1003',
    currentPhase: 3,
    createdAt: '2026-08-15T10:00:00.000Z',
    updatedAt: '2026-08-21T16:20:00.000Z',
    // Phase 1
    customerName: 'JSW Energy Corporation',
    customerBranch: 'Vijayanagar Plant Gate 1',
    poNumber: 'PO-JSW-EN-3304',
    loadingPlannedDate: '2026-08-16',
    materialRequiredDate: '2026-08-24',
    itemName: 'Industrial Coal Grade G4',
    poQty: 120,
    itemPrice: 9400,
    // Phase 2
    loadedDate: '2026-08-16',
    loadingPort: 'Mormugao Cargo Pier 9',
    vehicleNumber: 'KA-34-M-9021',
    transporterName: 'South Express Heavy Haulage',
    lrNumber: 'LR-SEH-55102',
    loadedQty: 120,
    // Phase 3
    vehicleReportDate: '2026-08-21'
  },
  {
    id: 'REC-1004',
    currentPhase: 2,
    createdAt: '2026-08-18T14:00:00.000Z',
    updatedAt: '2026-08-19T10:00:00.000Z',
    // Phase 1
    customerName: 'Adani Cement & Infra',
    customerBranch: 'Dahej Terminal',
    poNumber: 'PO-AD-CEM-4412',
    loadingPlannedDate: '2026-08-19',
    materialRequiredDate: '2026-08-26',
    itemName: 'Raw Gypsum Bulk Cargo',
    poQty: 85,
    itemPrice: 4200,
    // Phase 2
    loadedDate: '2026-08-19',
    loadingPort: 'Mundra Port Basin 6',
    vehicleNumber: 'GJ-12-Z-1188',
    transporterName: 'Western Fleet Movers',
    lrNumber: 'LR-WFM-77821',
    loadedQty: 85
  },
  {
    id: 'REC-1005',
    currentPhase: 1,
    createdAt: '2026-08-21T09:30:00.000Z',
    updatedAt: '2026-08-21T09:30:00.000Z',
    // Phase 1
    customerName: 'Godrej Construction',
    customerBranch: 'Vikhroli Mega Depot',
    poNumber: 'PO-GC-MUM-991',
    loadingPlannedDate: '2026-08-23',
    materialRequiredDate: '2026-08-29',
    itemName: 'Structural Steel I-Beams ISMB 400',
    poQty: 35,
    itemPrice: 64500
  },
  {
    id: 'REC-1006',
    currentPhase: 4,
    createdAt: '2026-08-08T11:00:00.000Z',
    updatedAt: '2026-08-17T15:45:00.000Z',
    // Phase 1
    customerName: 'Mahindra Logistics Infra',
    customerBranch: 'Chakan Plant Phase II',
    poNumber: 'PO-ML-CHK-504',
    loadingPlannedDate: '2026-08-10',
    materialRequiredDate: '2026-08-17',
    itemName: 'Cold Rolled Sheets 1.2mm',
    poQty: 40,
    itemPrice: 62000,
    // Phase 2
    loadedDate: '2026-08-10',
    loadingPort: 'JNPT Nhava Sheva Terminal 2',
    vehicleNumber: 'MH-14-CW-9923',
    transporterName: 'Gati KWE Cargo',
    lrNumber: 'LR-GAT-9104',
    loadedQty: 40,
    // Phase 3
    vehicleReportDate: '2026-08-14',
    // Phase 4
    unloadDate: '2026-08-15',
    unloadedQty: 36.5,
    shortageQty: 3.5,
    materialQuality: 'Minor transit rust & 3.5 MT shortage',
  }
];

export function getDatabaseRecords(): SupplyRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Initialize with seed data
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
      return SEED_DATA;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return SEED_DATA;
  } catch (error) {
    console.error('Error loading records from database:', error);
    return SEED_DATA;
  }
}

export function saveDatabaseRecords(records: SupplyRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    // Trigger custom event so any active component updates immediately
    window.dispatchEvent(new CustomEvent('supply_database_updated', { detail: { records } }));
  } catch (error) {
    console.error('Error saving records to database:', error);
  }
}

export function updateRecord(id: string, updates: Partial<SupplyRecord>): SupplyRecord | null {
  const records = getDatabaseRecords();
  const index = records.findIndex(r => r.id === id);
  if (index === -1) return null;

  const existing = records[index];
  const updated: SupplyRecord = {
    ...existing,
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  records[index] = updated;
  saveDatabaseRecords(records);
  return updated;
}

export function createRecord(phase1: Partial<SupplyRecord>): SupplyRecord {
  const records = getDatabaseRecords();
  const nextIdNum = records.length > 0
    ? Math.max(...records.map(r => parseInt(r.id.replace(/\D/g, '') || '1000', 10))) + 1
    : 1001;
  
  const newRecord: SupplyRecord = {
    id: `REC-${nextIdNum}`,
    currentPhase: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...phase1,
  };

  const updatedList = [newRecord, ...records];
  saveDatabaseRecords(updatedList);
  return newRecord;
}

export function updateRecordPhase(
  id: string,
  targetPhase: number,
  phaseData: Partial<SupplyRecord>
): SupplyRecord | null {
  const records = getDatabaseRecords();
  const index = records.findIndex(r => r.id === id);
  if (index === -1) return null;

  const existing = records[index];
  const updated: SupplyRecord = {
    ...existing,
    ...phaseData,
    currentPhase: Math.max(existing.currentPhase, targetPhase),
    updatedAt: new Date().toISOString(),
  };

  records[index] = updated;
  saveDatabaseRecords(records);
  return updated;
}

export function deleteRecord(id: string): boolean {
  const records = getDatabaseRecords();
  const filtered = records.filter(r => r.id !== id);
  if (filtered.length !== records.length) {
    saveDatabaseRecords(filtered);
    return true;
  }
  return false;
}

export function resetToSeedData(): SupplyRecord[] {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
  return SEED_DATA;
}

export function getCustomers(): Customer[] {
  try {
    const raw = localStorage.getItem(CUSTOMERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(SEED_CUSTOMERS));
      return SEED_CUSTOMERS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(SEED_CUSTOMERS));
    return SEED_CUSTOMERS;
  } catch (error) {
    console.error('Error loading customers from database:', error);
    return SEED_CUSTOMERS;
  }
}

export function saveCustomers(customers: Customer[]): void {
  try {
    localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(customers));
    window.dispatchEvent(new CustomEvent('supply_customers_updated', { detail: { customers } }));
  } catch (error) {
    console.error('Error saving customers to database:', error);
  }
}

export function createCustomer(data: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>): Customer {
  const customers = getCustomers();
  const nextIdNum = customers.length > 0
    ? Math.max(...customers.map(c => parseInt(c.id.replace(/\D/g, '') || '100', 10))) + 1
    : 101;

  const newCustomer: Customer = {
    id: `CUST-${nextIdNum}`,
    customerName: data.customerName.trim(),
    customerGstNo: (data.customerGstNo || '').trim().toUpperCase(),
    contactPerson: (data.contactPerson || '').trim(),
    contactNumber: (data.contactNumber || '').trim(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const updatedList = [newCustomer, ...customers];
  saveCustomers(updatedList);
  return newCustomer;
}

export function updateCustomer(id: string, updates: Partial<Customer>): Customer | null {
  const customers = getCustomers();
  const index = customers.findIndex(c => c.id === id);
  if (index === -1) return null;

  const existing = customers[index];
  const updated: Customer = {
    ...existing,
    ...updates,
    customerName: updates.customerName !== undefined ? updates.customerName.trim() : existing.customerName,
    customerGstNo: updates.customerGstNo !== undefined ? updates.customerGstNo.trim().toUpperCase() : existing.customerGstNo,
    contactPerson: updates.contactPerson !== undefined ? updates.contactPerson.trim() : existing.contactPerson,
    contactNumber: updates.contactNumber !== undefined ? updates.contactNumber.trim() : existing.contactNumber,
    updatedAt: new Date().toISOString(),
  };

  customers[index] = updated;
  saveCustomers(customers);
  return updated;
}

export function deleteCustomer(id: string): boolean {
  const customers = getCustomers();
  const filtered = customers.filter(c => c.id !== id);
  if (filtered.length !== customers.length) {
    saveCustomers(filtered);
    return true;
  }
  return false;
}

export function exportCustomersToCSV(customers: Customer[]): void {
  const headers = [
    'Customer ID',
    'Customer Name',
    'Customer GST No',
    'Contact Person',
    'Contact Number',
    'Created Date'
  ];

  const rows = customers.map(c => [
    c.id,
    `"${(c.customerName || '').replace(/"/g, '""')}"`,
    `"${(c.customerGstNo || '').replace(/"/g, '""')}"`,
    `"${(c.contactPerson || '').replace(/"/g, '""')}"`,
    `"${(c.contactNumber || '').replace(/"/g, '""')}"`,
    c.createdAt ? c.createdAt.slice(0, 10) : ''
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `customer_details_master_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportToCSV(records: SupplyRecord[]): void {
  const headers = [
    'Record ID',
    'Completed Phase',
    'Customer Name',
    'Customer Branch',
    'PO Number',
    'Loading Planned Date',
    'Material Required Date',
    'Item Name',
    'PO Qty',
    'Item Price',
    'Loaded Date',
    'Loading Port',
    'Vehicle Number',
    'Transporter Name',
    'LR Number',
    'Loaded Qty',
    'Vehicle Report Date',
    'Vehicle Unload Date',
    'Unloaded Qty',
    'Shortage Qty',
    'Material Quality',
    'Transporter Invoice No',
    'Invoice Date',
    'Invoice Rate',
    'Invoice Tax',
    'Additional Charges',
    'Total Invoice Value',
    'Deductions'
  ];

  const rows = records.map(r => [
    r.id,
    r.currentPhase,
    `"${(r.customerName || '').replace(/"/g, '""')}"`,
    `"${(r.customerBranch || '').replace(/"/g, '""')}"`,
    `"${(r.poNumber || '').replace(/"/g, '""')}"`,
    r.loadingPlannedDate || '',
    r.materialRequiredDate || '',
    `"${(r.itemName || '').replace(/"/g, '""')}"`,
    r.poQty ?? '',
    r.itemPrice ?? '',
    r.loadedDate || '',
    `"${(r.loadingPort || '').replace(/"/g, '""')}"`,
    `"${(r.vehicleNumber || '').replace(/"/g, '""')}"`,
    `"${(r.transporterName || '').replace(/"/g, '""')}"`,
    `"${(r.lrNumber || '').replace(/"/g, '""')}"`,
    r.loadedQty ?? '',
    r.vehicleReportDate || '',
    r.unloadDate || '',
    r.unloadedQty ?? '',
    r.shortageQty ?? '',
    `"${(r.materialQuality || '').replace(/"/g, '""')}"`,
    `"${(r.transporterInvNo || '').replace(/"/g, '""')}"`,
    r.invDate || '',
    r.invRate ?? '',
    r.invTax ?? '',
    r.additionalCharges ?? '',
    r.totalInvValue ?? '',
    r.deductions ?? ''
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `material_supply_logistics_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
