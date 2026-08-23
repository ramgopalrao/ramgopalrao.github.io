/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { SupplyRecord, Customer, FilterCategory, SortState, TableViewMode } from './types';
import {
  getDatabaseRecords,
  createRecord,
  updateRecordPhase,
  deleteRecord,
  exportToCSV,
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  exportCustomersToCSV,
} from './utils/storage';
import { ExcelToolbar, MainNavTab } from './components/ExcelToolbar';
import { ExcelGrid } from './components/ExcelGrid';
import { CustomerGrid } from './components/CustomerGrid';
import { CustomerModal } from './components/CustomerModal';
import { PhaseEntryModal } from './components/PhaseEntryModal';
import { RecordDetailsDrawer } from './components/RecordDetailsDrawer';
import { StatsBar } from './components/StatsBar';
import { DeletePasswordModal } from './components/DeletePasswordModal';
import { AdminSettingsModal } from './components/AdminSettingsModal';
import { ToastContainer, ToastMessage } from './components/Toast';

export default function App() {
  // Navigation Tab ('supply_tracker' vs 'customer_details')
  const [activeTab, setActiveTab] = useState<MainNavTab>('supply_tracker');

  // Database state - immediately loads from localStorage
  const [records, setRecords] = useState<SupplyRecord[]>(() => getDatabaseRecords());
  const [customers, setCustomers] = useState<Customer[]>(() => getCustomers());

  // Filter state
  const [currentFilter, setCurrentFilter] = useState<FilterCategory>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<TableViewMode>('standard');

  // Sorting state - Default: "Loading Planned Date" (asc) then "Item Name" (asc)
  const [sortState, setSortState] = useState<SortState>({
    key: 'loadingPlannedDate',
    direction: 'asc',
    secondaryKey: 'itemName',
    secondaryDirection: 'asc',
  });

  // Modal / Drawer state
  const [isPhaseModalOpen, setIsPhaseModalOpen] = useState(false);
  const [activeModalRecord, setActiveModalRecord] = useState<SupplyRecord | null>(null);
  const [activeTargetPhase, setActiveTargetPhase] = useState<number>(1);

  // Customer Modal state
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [selectedCustomerToEdit, setSelectedCustomerToEdit] = useState<Customer | null>(null);

  // Selected Record Drawer state
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Password Delete Modal state
  const [isDeletePasswordModalOpen, setIsDeletePasswordModalOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<SupplyRecord | null>(null);
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null);

  // Admin Security Settings Modal state
  const [isAdminSettingsOpen, setIsAdminSettingsOpen] = useState(false);

  // Toast notifications state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((type: ToastMessage['type'], title: string, description?: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setToasts((prev) => [...prev, { id, type, title, description }]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Synchronize on mount and storage / database custom events
  useEffect(() => {
    const handleStorageChange = () => {
      setRecords(getDatabaseRecords());
      setCustomers(getCustomers());
    };
    const handleDbUpdate = (e: Event) => {
      const custom = e as CustomEvent<{ records: SupplyRecord[] }>;
      if (custom.detail && custom.detail.records) {
        setRecords(custom.detail.records);
      } else {
        setRecords(getDatabaseRecords());
      }
    };
    const handleCustomersUpdate = (e: Event) => {
      const custom = e as CustomEvent<{ customers: Customer[] }>;
      if (custom.detail && custom.detail.customers) {
        setCustomers(custom.detail.customers);
      } else {
        setCustomers(getCustomers());
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('supply_database_updated', handleDbUpdate);
    window.addEventListener('supply_customers_updated', handleCustomersUpdate);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('supply_database_updated', handleDbUpdate);
      window.removeEventListener('supply_customers_updated', handleCustomersUpdate);
    };
  }, []);

  // Filter counts
  const counts = useMemo(() => {
    return {
      total: records.length,
      inProgress: records.filter((r) => r.currentPhase < 5).length,
      completed: records.filter((r) => r.currentPhase === 5).length,
      withShortages: records.filter((r) => Number(r.shortageQty) > 0).length,
    };
  }, [records]);

  // Handle Sort changes
  const handleSortChange = useCallback((key: keyof SupplyRecord) => {
    setSortState((prev) => {
      if (prev.key === key) {
        return {
          ...prev,
          direction: prev.direction === 'asc' ? 'desc' : 'asc',
        };
      }
      return {
        key,
        direction: 'asc',
        secondaryKey: key === 'loadingPlannedDate' ? 'itemName' : undefined,
        secondaryDirection: 'asc',
      };
    });
  }, []);

  // Filter and Sort Data
  const filteredAndSortedRecords = useMemo(() => {
    let result = [...records];

    // 1. Primary Filter Category
    if (currentFilter === 'progress') {
      result = result.filter((r) => r.currentPhase < 5);
    } else if (currentFilter === 'logged') {
      result = result.filter((r) => r.currentPhase === 5);
    } else if (currentFilter === 'shortage') {
      result = result.filter((r) => Number(r.shortageQty) > 0);
    }

    // 2. Search Filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter((r) => {
        return (
          r.id.toLowerCase().includes(term) ||
          (r.customerName && r.customerName.toLowerCase().includes(term)) ||
          (r.customerBranch && r.customerBranch.toLowerCase().includes(term)) ||
          (r.poNumber && r.poNumber.toLowerCase().includes(term)) ||
          (r.itemName && r.itemName.toLowerCase().includes(term)) ||
          (r.vehicleNumber && r.vehicleNumber.toLowerCase().includes(term)) ||
          (r.transporterName && r.transporterName.toLowerCase().includes(term)) ||
          (r.lrNumber && r.lrNumber.toLowerCase().includes(term)) ||
          (r.transporterInvNo && r.transporterInvNo.toLowerCase().includes(term))
        );
      });
    }

    // 3. Sorting logic (default: Loading Planned Date, then Item)
    result.sort((a, b) => {
      const primaryA = a[sortState.key];
      const primaryB = b[sortState.key];

      let comparison = 0;

      if (primaryA === undefined || primaryA === null) comparison = 1;
      else if (primaryB === undefined || primaryB === null) comparison = -1;
      else if (typeof primaryA === 'number' && typeof primaryB === 'number') {
        comparison = primaryA - primaryB;
      } else {
        // String or Date comparison
        comparison = String(primaryA).localeCompare(String(primaryB), undefined, {
          numeric: true,
          sensitivity: 'base',
        });
      }

      if (sortState.direction === 'desc') {
        comparison = -comparison;
      }

      // If primary keys are equal, apply secondary sort (e.g. Item Name)
      if (comparison === 0 && sortState.secondaryKey) {
        const secA = a[sortState.secondaryKey];
        const secB = b[sortState.secondaryKey];
        if (secA !== undefined && secB !== undefined) {
          const secComp = String(secA).localeCompare(String(secB), undefined, {
            numeric: true,
            sensitivity: 'base',
          });
          return sortState.secondaryDirection === 'desc' ? -secComp : secComp;
        }
      }

      return comparison;
    });

    return result;
  }, [records, currentFilter, searchTerm, sortState]);

  // Open New Supply (Phase 1) Modal
  const handleOpenNewSupply = useCallback(() => {
    setActiveModalRecord(null);
    setActiveTargetPhase(1);
    setIsPhaseModalOpen(true);
  }, []);

  // Open New Customer Modal
  const handleOpenNewCustomer = useCallback(() => {
    setSelectedCustomerToEdit(null);
    setIsCustomerModalOpen(true);
  }, []);

  // Open Edit Customer Modal
  const handleEditCustomer = useCallback((customer: Customer) => {
    setSelectedCustomerToEdit(customer);
    setIsCustomerModalOpen(true);
  }, []);

  // Save Customer (Immediate persistence)
  const handleSaveCustomer = useCallback(
    (data: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>, customerId?: string) => {
      if (customerId) {
        const updated = updateCustomer(customerId, data);
        if (updated) {
          setCustomers(getCustomers());
          addToast('save', `Customer ${updated.customerName} Updated`, 'Customer master record saved immediately.');
        }
      } else {
        const created = createCustomer(data);
        setCustomers(getCustomers());
        addToast('save', `Customer ${created.customerName} Registered`, `Assigned ID ${created.id} and saved immediately.`);
      }
    },
    [addToast]
  );

  // Quick inline customer creator from PhaseEntryModal
  const handleQuickCreateCustomer = useCallback(
    (data: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>): Customer => {
      const created = createCustomer(data);
      setCustomers(getCustomers());
      addToast('save', `Customer ${created.customerName} Created`, 'Added to Master Customer Table.');
      return created;
    },
    [addToast]
  );

  // Row selection handler
  const handleSelectRecord = useCallback((record: SupplyRecord) => {
    setSelectedRecordId(record.id);

    if (record.currentPhase < 5) {
      const nextPhase = record.currentPhase + 1;
      setActiveModalRecord(record);
      setActiveTargetPhase(nextPhase);
      setIsPhaseModalOpen(true);
    } else {
      setIsDrawerOpen(true);
    }
  }, []);

  // Save Phase Entry (immediately saved to database)
  const handleSavePhase = useCallback(
    (recordId: string | null, phaseNum: number, formData: Partial<SupplyRecord>) => {
      let savedRecord: SupplyRecord | null = null;

      if (!recordId) {
        // Creating new Phase 1 record
        savedRecord = createRecord(formData);
        const updated = getDatabaseRecords();
        setRecords(updated);
        setSelectedRecordId(savedRecord.id);
        addToast(
          'save',
          `Record ${savedRecord.id} Created`,
          `Phase 1 data saved immediately to database.`
        );
      } else {
        // Updating existing record for phaseNum
        savedRecord = updateRecordPhase(recordId, phaseNum, formData);
        const updated = getDatabaseRecords();
        setRecords(updated);
        addToast(
          'save',
          `Record ${recordId} Saved`,
          `Phase ${phaseNum} details committed to database immediately.`
        );
      }

      // Close modal and clear active modal
      setIsPhaseModalOpen(false);
      setActiveModalRecord(null);
    },
    [addToast]
  );

  // Handle direct Phase trigger from Drawer
  const handleOpenPhaseFromDrawer = useCallback((record: SupplyRecord, phaseNum: number) => {
    setIsDrawerOpen(false);
    setActiveModalRecord(record);
    setActiveTargetPhase(phaseNum);
    setIsPhaseModalOpen(true);
  }, []);

  // Prompt Password Protected Record Deletion
  const handlePromptDeleteRecord = useCallback((record: SupplyRecord) => {
    setCustomerToDelete(null);
    setRecordToDelete(record);
    setIsDeletePasswordModalOpen(true);
  }, []);

  // Prompt Password Protected Customer Deletion
  const handlePromptDeleteCustomer = useCallback((customer: Customer) => {
    setRecordToDelete(null);
    setCustomerToDelete(customer);
    setIsDeletePasswordModalOpen(true);
  }, []);

  // Confirm and execute item deletion upon valid password entry
  const handleConfirmDelete = useCallback(
    (id: string, type: 'record' | 'customer') => {
      if (type === 'record') {
        const success = deleteRecord(id);
        if (success) {
          const updated = getDatabaseRecords();
          setRecords(updated);
          if (selectedRecordId === id) {
            setSelectedRecordId(null);
            setIsDrawerOpen(false);
          }
          addToast(
            'delete',
            `Record ${id} Deleted`,
            'Supply logistics record authorized and deleted from database.'
          );
        }
      } else {
        const success = deleteCustomer(id);
        if (success) {
          const updated = getCustomers();
          setCustomers(updated);
          addToast(
            'delete',
            `Customer ${id} Deleted`,
            'Customer master entry authorized and removed from database.'
          );
        }
      }
    },
    [selectedRecordId, addToast]
  );

  // Export to CSV
  const handleExportCsv = useCallback(() => {
    if (activeTab === 'supply_tracker') {
      exportToCSV(records);
      addToast('info', 'Supply Export Complete', `${records.length} supply records exported to CSV.`);
    } else {
      exportCustomersToCSV(customers);
      addToast('info', 'Customer Export Complete', `${customers.length} customer records exported to CSV.`);
    }
  }, [activeTab, records, customers, addToast]);

  // Jump to tracker filtered by customer name
  const handleFilterByCustomerInTracker = useCallback((customerName: string) => {
    setActiveTab('supply_tracker');
    setCurrentFilter('all');
    setSearchTerm(customerName);
    addToast('info', `Filtered by ${customerName}`, 'Displaying all matching logistics orders.');
  }, [addToast]);

  const selectedRecord = useMemo(() => {
    return records.find((r) => r.id === selectedRecordId) || null;
  }, [records, selectedRecordId]);

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-100 overflow-hidden font-sans text-slate-900">
      {/* Top Excel Ribbon Toolbar */}
      <ExcelToolbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        currentFilter={currentFilter}
        onFilterChange={setCurrentFilter}
        counts={counts}
        customerCount={customers.length}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onOpenNewSupplyModal={handleOpenNewSupply}
        onOpenNewCustomerModal={handleOpenNewCustomer}
        onOpenAdminSettings={() => setIsAdminSettingsOpen(true)}
        onExportCsv={handleExportCsv}
      />

      {/* Main View Switcher */}
      <main className="flex-1 overflow-hidden relative flex">
        {activeTab === 'supply_tracker' ? (
          <ExcelGrid
            records={filteredAndSortedRecords}
            sortState={sortState}
            onSortChange={handleSortChange}
            onSelectRecord={handleSelectRecord}
            onDeleteRecordClick={handlePromptDeleteRecord}
            selectedRecordId={selectedRecordId}
            viewMode={viewMode}
          />
        ) : (
          <CustomerGrid
            customers={customers}
            records={records}
            onOpenCreateCustomer={handleOpenNewCustomer}
            onEditCustomer={handleEditCustomer}
            onDeleteCustomerClick={handlePromptDeleteCustomer}
            onExportCsv={handleExportCsv}
            onFilterByCustomerInTracker={handleFilterByCustomerInTracker}
          />
        )}

        {/* Record Details Slide-out Drawer */}
        {isDrawerOpen && activeTab === 'supply_tracker' && (
          <RecordDetailsDrawer
            record={selectedRecord}
            customers={customers}
            onClose={() => setIsDrawerOpen(false)}
            onOpenPhaseEntry={handleOpenPhaseFromDrawer}
            onRequestDelete={handlePromptDeleteRecord}
          />
        )}
      </main>

      {/* Bottom Status & Summary Bar (Active on supply tracker) */}
      {activeTab === 'supply_tracker' && (
        <StatsBar
          totalRecordsCount={records.length}
          filteredRecords={filteredAndSortedRecords}
          allRecords={records}
        />
      )}

      {/* Phase Entry Modal */}
      <PhaseEntryModal
        isOpen={isPhaseModalOpen}
        onClose={() => {
          setIsPhaseModalOpen(false);
          setActiveModalRecord(null);
        }}
        record={activeModalRecord}
        targetPhase={activeTargetPhase}
        customers={customers}
        onSavePhase={handleSavePhase}
        onQuickCreateCustomer={handleQuickCreateCustomer}
      />

      {/* Customer Master Create/Edit Modal */}
      <CustomerModal
        isOpen={isCustomerModalOpen}
        onClose={() => {
          setIsCustomerModalOpen(false);
          setSelectedCustomerToEdit(null);
        }}
        customer={selectedCustomerToEdit}
        onSaveCustomer={handleSaveCustomer}
        onDeleteCustomer={handlePromptDeleteCustomer}
      />

      {/* Password-Protected Delete Verification Modal */}
      <DeletePasswordModal
        isOpen={isDeletePasswordModalOpen}
        onClose={() => {
          setIsDeletePasswordModalOpen(false);
          setRecordToDelete(null);
          setCustomerToDelete(null);
        }}
        record={recordToDelete}
        customer={customerToDelete}
        onConfirmDelete={handleConfirmDelete}
      />

      {/* Admin Security Settings Modal */}
      <AdminSettingsModal
        isOpen={isAdminSettingsOpen}
        onClose={() => setIsAdminSettingsOpen(false)}
        onPasswordChanged={() => {
          addToast('save', 'Security Settings Updated', 'Delete authorization password was updated.');
        }}
      />

      {/* Real-time Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

