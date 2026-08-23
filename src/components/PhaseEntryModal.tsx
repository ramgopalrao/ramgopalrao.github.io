import React, { useState, useEffect, useMemo } from 'react';
import { SupplyRecord, Customer } from '../types';
import { formatDate, getTodayIsoDate } from '../utils/dateUtils';
import { X, Check, ArrowRight, ShieldCheck, AlertCircle, Calculator, Building2, Plus, Phone, ReceiptText, User } from 'lucide-react';

interface PhaseEntryModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: SupplyRecord | null;
  targetPhase: number; // 1, 2, 3, 4, 5
  customers?: Customer[];
  onSavePhase: (recordId: string | null, phaseNumber: number, formData: Partial<SupplyRecord>) => void;
  onQuickCreateCustomer?: (data: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) => Customer;
}

export const PhaseEntryModal: React.FC<PhaseEntryModalProps> = ({
  isOpen,
  onClose,
  record,
  targetPhase,
  customers = [],
  onSavePhase,
  onQuickCreateCustomer,
}) => {
  // Phase 1 State
  const [customerName, setCustomerName] = useState('');
  const [customerBranch, setCustomerBranch] = useState('');
  const [poNumber, setPoNumber] = useState('');
  const [loadingPlannedDate, setLoadingPlannedDate] = useState('');
  const [materialRequiredDate, setMaterialRequiredDate] = useState('');
  const [itemName, setItemName] = useState('');
  const [poQty, setPoQty] = useState<number | ''>('');
  const [itemPrice, setItemPrice] = useState<number | ''>('');

  // Inline Quick Add Customer State
  const [isQuickAddCustomerOpen, setIsQuickAddCustomerOpen] = useState(false);
  const [quickCustName, setQuickCustName] = useState('');
  const [quickCustGst, setQuickCustGst] = useState('');
  const [quickCustContactPerson, setQuickCustContactPerson] = useState('');
  const [quickCustPhone, setQuickCustPhone] = useState('');
  const [quickAddError, setQuickAddError] = useState<string | null>(null);

  // Phase 2 State
  const [loadedDate, setLoadedDate] = useState('');
  const [loadingPort, setLoadingPort] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [transporterName, setTransporterName] = useState('');
  const [lrNumber, setLrNumber] = useState('');
  const [loadedQty, setLoadedQty] = useState<number | ''>('');

  // Phase 3 State
  const [vehicleReportDate, setVehicleReportDate] = useState('');

  // Phase 4 State
  const [unloadDate, setUnloadDate] = useState('');
  const [unloadedQty, setUnloadedQty] = useState<number | ''>('');
  const [shortageQty, setShortageQty] = useState<number | ''>(0);
  const [materialQuality, setMaterialQuality] = useState('Approved - Grade A');

  // Phase 5 State
  const [transporterInvNo, setTransporterInvNo] = useState('');
  const [invDate, setInvDate] = useState('');
  const [invRate, setInvRate] = useState<number | ''>('');
  const [invTax, setInvTax] = useState<number | ''>('');
  const [additionalCharges, setAdditionalCharges] = useState<number | ''>(0);
  const [totalInvValue, setTotalInvValue] = useState<number | ''>('');
  const [deductions, setDeductions] = useState<number | ''>(0);

  const [validationError, setValidationError] = useState<string | null>(null);

  // Lookup selected customer object from Customer Details Table
  const selectedCustomerObj = useMemo(() => {
    if (!customerName) return null;
    return customers.find(
      (c) => c.customerName.trim().toLowerCase() === customerName.trim().toLowerCase()
    ) || null;
  }, [customerName, customers]);

  const handleQuickAddCustomerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuickAddError(null);

    if (!quickCustName.trim()) {
      setQuickAddError('Customer Name is required');
      return;
    }

    if (onQuickCreateCustomer) {
      const created = onQuickCreateCustomer({
        customerName: quickCustName.trim(),
        customerGstNo: quickCustGst.trim().toUpperCase(),
        contactPerson: quickCustContactPerson.trim(),
        contactNumber: quickCustPhone.trim(),
      });
      setCustomerName(created.customerName);
    } else {
      setCustomerName(quickCustName.trim());
    }

    // Reset quick add form and close
    setQuickCustName('');
    setQuickCustGst('');
    setQuickCustContactPerson('');
    setQuickCustPhone('');
    setIsQuickAddCustomerOpen(false);
  };

  // Populate state when modal opens or record changes
  useEffect(() => {
    if (!isOpen) return;

    setValidationError(null);
    setIsQuickAddCustomerOpen(false);
    setQuickAddError(null);

    if (record) {
      // Pre-fill existing record data
      setCustomerName(record.customerName || '');
      setCustomerBranch(record.customerBranch || '');
      setPoNumber(record.poNumber || '');
      setLoadingPlannedDate(record.loadingPlannedDate || getTodayIsoDate());
      setMaterialRequiredDate(record.materialRequiredDate || '');
      setItemName(record.itemName || '');
      setPoQty(record.poQty ?? '');
      setItemPrice(record.itemPrice ?? '');

      setLoadedDate(record.loadedDate || getTodayIsoDate());
      setLoadingPort(record.loadingPort || '');
      setVehicleNumber(record.vehicleNumber || '');
      setTransporterName(record.transporterName || '');
      setLrNumber(record.lrNumber || '');
      setLoadedQty(record.loadedQty ?? record.poQty ?? '');

      setVehicleReportDate(record.vehicleReportDate || getTodayIsoDate());

      setUnloadDate(record.unloadDate || getTodayIsoDate());
      setUnloadedQty(record.unloadedQty ?? record.loadedQty ?? record.poQty ?? '');
      setShortageQty(record.shortageQty ?? 0);
      setMaterialQuality(record.materialQuality || 'Approved - Grade A');

      setTransporterInvNo(record.transporterInvNo || '');
      setInvDate(record.invDate || getTodayIsoDate());
      setInvRate(record.invRate ?? '');
      setInvTax(record.invTax ?? '');
      setAdditionalCharges(record.additionalCharges ?? 0);
      setTotalInvValue(record.totalInvValue ?? '');
      setDeductions(record.deductions ?? 0);
    } else {
      // Fresh new Phase 1 entry
      setCustomerName('');
      setCustomerBranch('');
      setPoNumber('');
      setLoadingPlannedDate(getTodayIsoDate());
      setMaterialRequiredDate('');
      setItemName('');
      setPoQty('');
      setItemPrice('');

      setLoadedDate(getTodayIsoDate());
      setLoadingPort('');
      setVehicleNumber('');
      setTransporterName('');
      setLrNumber('');
      setLoadedQty('');

      setVehicleReportDate(getTodayIsoDate());

      setUnloadDate(getTodayIsoDate());
      setUnloadedQty('');
      setShortageQty(0);
      setMaterialQuality('Approved - Grade A');

      setTransporterInvNo('');
      setInvDate(getTodayIsoDate());
      setInvRate('');
      setInvTax('');
      setAdditionalCharges(0);
      setTotalInvValue('');
      setDeductions(0);
    }
  }, [isOpen, record, targetPhase]);

  // Auto-calculate shortage qty in Phase 4 if loadedQty and unloadedQty are provided
  const handleAutoCalcShortage = () => {
    const loaded = Number(loadedQty || record?.loadedQty || record?.poQty || 0);
    const unloaded = Number(unloadedQty || 0);
    const diff = Math.max(0, loaded - unloaded);
    setShortageQty(Number(diff.toFixed(2)));
  };

  // Auto-calculate invoice total in Phase 5
  const handleAutoCalcInvoice = () => {
    const qty = Number(record?.unloadedQty || record?.loadedQty || record?.poQty || 1);
    const rate = Number(invRate || 0);
    const tax = Number(invTax || 0);
    const addl = Number(additionalCharges || 0);
    const calculatedTotal = qty * rate + tax + addl;
    setTotalInvValue(Number(calculatedTotal.toFixed(2)));
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const formData: Partial<SupplyRecord> = {};

    if (targetPhase === 1) {
      if (!customerName.trim()) {
        setValidationError('Customer Name is required');
        return;
      }
      if (!poNumber.trim()) {
        setValidationError('PO Number is required');
        return;
      }
      if (!loadingPlannedDate) {
        setValidationError('Loading Planned Date is required');
        return;
      }
      if (!itemName.trim()) {
        setValidationError('Item Name is required');
        return;
      }
      if (poQty === '' || Number(poQty) <= 0) {
        setValidationError('PO Quantity must be greater than 0');
        return;
      }
      if (itemPrice === '' || Number(itemPrice) < 0) {
        setValidationError('Item Price must be valid');
        return;
      }

      Object.assign(formData, {
        customerName: customerName.trim(),
        customerBranch: customerBranch.trim(),
        poNumber: poNumber.trim(),
        loadingPlannedDate,
        materialRequiredDate: materialRequiredDate || loadingPlannedDate,
        itemName: itemName.trim(),
        poQty: Number(poQty),
        itemPrice: Number(itemPrice),
      });
    } else if (targetPhase === 2) {
      if (!loadedDate) {
        setValidationError('Loaded Date is required');
        return;
      }
      if (!loadingPort.trim()) {
        setValidationError('Loading Port is required');
        return;
      }
      if (!vehicleNumber.trim()) {
        setValidationError('Vehicle Number is required');
        return;
      }
      if (!transporterName.trim()) {
        setValidationError('Transporter Name is required');
        return;
      }
      if (!lrNumber.trim()) {
        setValidationError('LR Number is required');
        return;
      }
      if (loadedQty === '' || Number(loadedQty) <= 0) {
        setValidationError('Loaded Qty must be greater than 0');
        return;
      }

      Object.assign(formData, {
        loadedDate,
        loadingPort: loadingPort.trim(),
        vehicleNumber: vehicleNumber.trim().toUpperCase(),
        transporterName: transporterName.trim(),
        lrNumber: lrNumber.trim(),
        loadedQty: Number(loadedQty),
      });
    } else if (targetPhase === 3) {
      if (!vehicleReportDate) {
        setValidationError('Vehicle Report Date is required');
        return;
      }

      Object.assign(formData, {
        vehicleReportDate,
      });
    } else if (targetPhase === 4) {
      if (!unloadDate) {
        setValidationError('Vehicle Unload Date is required');
        return;
      }
      if (unloadedQty === '' || Number(unloadedQty) < 0) {
        setValidationError('Unloaded Qty must be a valid number');
        return;
      }

      Object.assign(formData, {
        unloadDate,
        unloadedQty: Number(unloadedQty),
        shortageQty: Number(shortageQty || 0),
        materialQuality: materialQuality.trim() || 'Approved',
      });
    } else if (targetPhase === 5) {
      if (!transporterInvNo.trim()) {
        setValidationError('Transporter Invoice Number is required');
        return;
      }
      if (!invDate) {
        setValidationError('Invoice Date is required');
        return;
      }
      if (totalInvValue === '' || Number(totalInvValue) < 0) {
        setValidationError('Total Invoice Value is required');
        return;
      }

      Object.assign(formData, {
        transporterInvNo: transporterInvNo.trim(),
        invDate,
        invRate: Number(invRate || 0),
        invTax: Number(invTax || 0),
        additionalCharges: Number(additionalCharges || 0),
        totalInvValue: Number(totalInvValue),
        deductions: Number(deductions || 0),
      });
    }

    onSavePhase(record ? record.id : null, targetPhase, formData);
  };

  const getPhaseTitle = () => {
    switch (targetPhase) {
      case 1:
        return 'Phase 1: Customer Order & Material Planning';
      case 2:
        return 'Phase 2: Loading & Dispatch Logistics';
      case 3:
        return 'Phase 3: Vehicle Destination Reporting';
      case 4:
        return 'Phase 4: Vehicle Unloading & Quality Inspection';
      case 5:
        return 'Phase 5: Transporter Invoice & Financial Settlement';
      default:
        return `Phase ${targetPhase} Entry`;
    }
  };

  const getPhaseDescription = () => {
    switch (targetPhase) {
      case 1:
        return 'Record customer details, purchase order numbers, material requirements, and planned dispatch schedule.';
      case 2:
        return 'Log dispatch details including loaded date, port of origin, vehicle and transporter registration, LR number, and dispatch quantity.';
      case 3:
        return 'Confirm destination transit tracking and record the exact vehicle report date.';
      case 4:
        return 'Inspect arrival at destination, record unloading date, verified quantity, shortage amount, and quality grading.';
      case 5:
        return 'Finalize transporter billing, tax calculation, additional charges, and payor deductions.';
      default:
        return '';
    }
  };

  return (
    <div
      id="modal-phase-entry"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        className="bg-white rounded-lg shadow-2xl border border-slate-300 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#107c41] text-white px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-white text-[#107c41] font-bold text-xs flex items-center justify-center shadow-xs">
              P{targetPhase}
            </span>
            <div>
              <h2 className="text-sm font-semibold text-white tracking-wide">{getPhaseTitle()}</h2>
              <p className="text-[11px] text-emerald-100">
                {record ? `Record: ${record.id} • ${record.customerName || 'Pending'}` : 'New Material Supply Order'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-white/80 hover:text-white hover:bg-emerald-800/80 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Phase Pipeline Breadcrumb */}
        <div className="bg-slate-100 px-5 py-2.5 border-b border-slate-200 flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-1.5 flex-wrap">
            {[1, 2, 3, 4, 5].map((step) => {
              const isCurrent = step === targetPhase;
              const isPast = record && record.currentPhase >= step;
              return (
                <div key={step} className="flex items-center gap-1">
                  <span
                    className={`px-2 py-0.5 rounded font-medium ${
                      isCurrent
                        ? 'bg-emerald-700 text-white font-bold ring-1 ring-emerald-600'
                        : isPast
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    Phase {step}
                  </span>
                  {step < 5 && <span className="text-slate-400">→</span>}
                </div>
              );
            })}
          </div>
          <span className="text-slate-500 font-medium hidden sm:inline">{getPhaseDescription()}</span>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
          {validationError && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Quick Context Summary if logging Phase 2..5 */}
          {record && targetPhase > 1 && (
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-md grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Customer</span>
                <span className="font-medium text-slate-800 truncate block">{record.customerName}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">PO Number</span>
                <span className="font-mono text-blue-700 font-medium">{record.poNumber}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Item & Qty</span>
                <span className="font-medium text-slate-800 truncate block">
                  {record.itemName} ({record.poQty} MT/Units)
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Planned Loading</span>
                <span className="font-mono text-slate-700">{formatDate(record.loadingPlannedDate)}</span>
              </div>
            </div>
          )}

          {/* PHASE 1 FORM FIELDS */}
          {targetPhase === 1 && (
            <div className="space-y-3.5">
              {/* Customer Selector from Customer Details Table */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-md space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Customer Name (Derived from Customer Details)</span>
                    <span className="text-rose-500">*</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => setIsQuickAddCustomerOpen(!isQuickAddCustomerOpen)}
                    className="text-[11px] text-emerald-700 hover:text-emerald-900 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>{isQuickAddCustomerOpen ? 'Close Add Form' : '+ New Customer'}</span>
                  </button>
                </div>

                {/* Inline Quick Add Form if opened */}
                {isQuickAddCustomerOpen && (
                  <div className="p-3 bg-emerald-50/70 border border-emerald-300 rounded-md text-xs space-y-2.5 animate-in fade-in duration-150">
                    <div className="flex items-center justify-between text-emerald-900 font-semibold">
                      <span className="flex items-center gap-1 text-[11px]">
                        <Building2 className="w-3.5 h-3.5" />
                        Quick Create Customer Record
                      </span>
                      <span className="text-[10px] text-emerald-700 font-normal">Saves immediately to Customer Details table</span>
                    </div>

                    {quickAddError && (
                      <div className="p-2 bg-rose-100 text-rose-800 rounded text-[11px] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{quickAddError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-700 mb-0.5">
                          Customer Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={quickCustName}
                          onChange={(e) => setQuickCustName(e.target.value)}
                          placeholder="e.g. Jindal Stainless Ltd"
                          className="w-full px-2.5 py-1 text-xs bg-white border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-700 mb-0.5">Customer GST No</label>
                        <input
                          type="text"
                          value={quickCustGst}
                          onChange={(e) => setQuickCustGst(e.target.value)}
                          placeholder="e.g. 21AAACJ5512L1ZZ"
                          className="w-full px-2.5 py-1 text-xs bg-white border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono uppercase"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-700 mb-0.5">Contact Person</label>
                        <input
                          type="text"
                          value={quickCustContactPerson}
                          onChange={(e) => setQuickCustContactPerson(e.target.value)}
                          placeholder="e.g. Amit Sen"
                          className="w-full px-2.5 py-1 text-xs bg-white border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-700 mb-0.5">Contact Number</label>
                        <input
                          type="text"
                          value={quickCustPhone}
                          onChange={(e) => setQuickCustPhone(e.target.value)}
                          placeholder="e.g. +91 98310 99880"
                          className="w-full px-2.5 py-1 text-xs bg-white border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setIsQuickAddCustomerOpen(false)}
                        className="px-2.5 py-1 text-[11px] text-slate-600 bg-white border border-slate-300 rounded hover:bg-slate-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleQuickAddCustomerSubmit}
                        className="px-3 py-1 text-[11px] text-white bg-emerald-700 rounded hover:bg-emerald-800 font-medium cursor-pointer shadow-xs"
                      >
                        Save & Select Customer
                      </button>
                    </div>
                  </div>
                )}

                {/* Customer Dropdown Select */}
                <div>
                  <select
                    id="f_customerName"
                    required
                    value={customerName}
                    onChange={(e) => {
                      if (e.target.value === '__add_new__') {
                        setIsQuickAddCustomerOpen(true);
                      } else {
                        setCustomerName(e.target.value);
                      }
                    }}
                    className="w-full px-3 py-2 text-xs border border-slate-300 bg-white rounded focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none font-medium text-slate-900"
                  >
                    <option value="">— Select Customer from Registered Master List —</option>
                    {customers.map((c) => (
                      <option key={c.id} value={c.customerName}>
                        {c.customerName} {c.customerGstNo ? `(GST: ${c.customerGstNo})` : ''}
                      </option>
                    ))}
                    {customerName && !customers.some(c => c.customerName.toLowerCase() === customerName.toLowerCase()) && (
                      <option value={customerName}>{customerName} (Legacy Entry)</option>
                    )}
                    <option value="__add_new__" className="text-emerald-700 font-bold bg-emerald-50">
                      ➕ + Add New Customer to Master Table...
                    </option>
                  </select>
                </div>

                {/* Live Derived Customer Details Badge/Card */}
                {selectedCustomerObj ? (
                  <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded text-[11px] text-emerald-950 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div>
                      <span className="text-[10px] text-emerald-700 uppercase font-semibold flex items-center gap-1">
                        <ReceiptText className="w-3 h-3" /> Customer GST No
                      </span>
                      <span className="font-mono font-medium">{selectedCustomerObj.customerGstNo || 'Not Provided'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-700 uppercase font-semibold flex items-center gap-1">
                        <User className="w-3 h-3" /> Contact Person
                      </span>
                      <span className="font-medium truncate block">{selectedCustomerObj.contactPerson || 'Not Provided'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-700 uppercase font-semibold flex items-center gap-1">
                        <Phone className="w-3 h-3" /> Contact Phone
                      </span>
                      <span className="font-mono font-medium">{selectedCustomerObj.contactNumber || 'Not Provided'}</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-[10px] text-slate-400">
                    Select a customer to automatically link GST and verified logistics contact details.
                  </p>
                )}
              </div>

              {/* Other Phase 1 Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Customer Branch / Site</label>
                  <input
                    id="f_customerBranch"
                    type="text"
                    value={customerBranch}
                    onChange={(e) => setCustomerBranch(e.target.value)}
                    placeholder="e.g. Jamshedpur Works Gate 4"
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    PO Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="f_poNumber"
                    type="text"
                    required
                    value={poNumber}
                    onChange={(e) => setPoNumber(e.target.value)}
                    placeholder="e.g. PO-TSL-2026-900"
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Item Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="f_itemName"
                    type="text"
                    required
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                    placeholder="e.g. Hot Rolled Coils 2.5mm"
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Loading Planned Date <span className="text-rose-500">*</span>
                    <span className="font-normal text-slate-400 ml-1">({formatDate(loadingPlannedDate)})</span>
                  </label>
                  <input
                    id="f_loadingPlannedDate"
                    type="date"
                    required
                    value={loadingPlannedDate}
                    onChange={(e) => setLoadingPlannedDate(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Material Required Date <span className="text-rose-500">*</span>
                    <span className="font-normal text-slate-400 ml-1">({formatDate(materialRequiredDate)})</span>
                  </label>
                  <input
                    id="f_materialRequiredDate"
                    type="date"
                    required
                    value={materialRequiredDate}
                    onChange={(e) => setMaterialRequiredDate(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    PO Quantity (MT/Units) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="f_poQty"
                    type="number"
                    step="any"
                    required
                    value={poQty}
                    onChange={(e) => setPoQty(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="e.g. 50"
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Item Price (₹/Unit) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="f_itemPrice"
                    type="number"
                    step="any"
                    required
                    value={itemPrice}
                    onChange={(e) => setItemPrice(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="e.g. 58000"
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono"
                  />
                </div>
              </div>
            </div>
          )}

          {/* PHASE 2 FORM FIELDS */}
          {targetPhase === 2 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Loaded Date <span className="text-rose-500">*</span>
                  <span className="font-normal text-slate-400 ml-1">({formatDate(loadedDate)})</span>
                </label>
                <input
                  id="f_loadedDate"
                  type="date"
                  required
                  value={loadedDate}
                  onChange={(e) => setLoadedDate(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Loading Port / Origin <span className="text-rose-500">*</span>
                </label>
                <input
                  id="f_loadingPort"
                  type="text"
                  required
                  value={loadingPort}
                  onChange={(e) => setLoadingPort(e.target.value)}
                  placeholder="e.g. Haldia Sea Port Berth 4"
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Vehicle Number <span className="text-rose-500">*</span>
                </label>
                <input
                  id="f_vehicleNumber"
                  type="text"
                  required
                  value={vehicleNumber}
                  onChange={(e) => setVehicleNumber(e.target.value)}
                  placeholder="e.g. JH-05-AB-7712"
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono uppercase"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Transporter Name <span className="text-rose-500">*</span>
                </label>
                <input
                  id="f_transporterName"
                  type="text"
                  required
                  value={transporterName}
                  onChange={(e) => setTransporterName(e.target.value)}
                  placeholder="e.g. Blue Dart Freight Logistics"
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  LR Number (Lorry Receipt) <span className="text-rose-500">*</span>
                </label>
                <input
                  id="f_lrNumber"
                  type="text"
                  required
                  value={lrNumber}
                  onChange={(e) => setLrNumber(e.target.value)}
                  placeholder="e.g. LR-BDF-89412"
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Loaded Quantity (MT/Units) <span className="text-rose-500">*</span>
                </label>
                <input
                  id="f_loadedQty"
                  type="number"
                  step="any"
                  required
                  value={loadedQty}
                  onChange={(e) => setLoadedQty(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="e.g. 45"
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono"
                />
              </div>
            </div>
          )}

          {/* PHASE 3 FORM FIELDS */}
          {targetPhase === 3 && (
            <div className="space-y-4 max-w-md mx-auto py-2">
              <div className="p-3 bg-blue-50 border border-blue-200 rounded text-xs text-blue-900">
                <p className="font-semibold mb-1">Vehicle Destination Reporting</p>
                <p className="text-blue-700 text-[11px]">
                  Vehicle{' '}
                  <span className="font-mono font-bold">{record?.vehicleNumber || 'Registered Vehicle'}</span> is
                  in transit. Confirm and log the date the vehicle reached/reported at the destination site.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Vehicle Report Date <span className="text-rose-500">*</span>
                  <span className="font-normal text-slate-400 ml-1">({formatDate(vehicleReportDate)})</span>
                </label>
                <input
                  id="f_vehicleReportDate"
                  type="date"
                  required
                  value={vehicleReportDate}
                  onChange={(e) => setVehicleReportDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* PHASE 4 FORM FIELDS */}
          {targetPhase === 4 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Vehicle Unload Date <span className="text-rose-500">*</span>
                    <span className="font-normal text-slate-400 ml-1">({formatDate(unloadDate)})</span>
                  </label>
                  <input
                    id="f_unloadDate"
                    type="date"
                    required
                    value={unloadDate}
                    onChange={(e) => setUnloadDate(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Material Quality Status <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="f_materialQuality"
                    value={materialQuality}
                    onChange={(e) => setMaterialQuality(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none bg-white"
                  >
                    <option value="Approved - Grade A">Approved - Grade A (No defect)</option>
                    <option value="Approved - Standard Quality">Approved - Standard Quality</option>
                    <option value="Accepted with Deviation">Accepted with Deviation</option>
                    <option value="Accepted with Shortage Claim">Accepted with Shortage Claim</option>
                    <option value="Under Inspection">Under Inspection</option>
                    <option value="Rejected - Quality Failure">Rejected - Quality Failure</option>
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-slate-700">
                      Unloaded Qty <span className="text-rose-500">*</span>
                    </label>
                    <span className="text-[10px] text-slate-500">
                      Loaded: {record?.loadedQty ?? record?.poQty ?? 0} MT
                    </span>
                  </div>
                  <input
                    id="f_unloadedQty"
                    type="number"
                    step="any"
                    required
                    value={unloadedQty}
                    onChange={(e) => setUnloadedQty(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="e.g. 45"
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-slate-700">Shortage Qty</label>
                    <button
                      type="button"
                      onClick={handleAutoCalcShortage}
                      className="text-[10px] text-blue-600 hover:text-blue-800 flex items-center gap-0.5 cursor-pointer font-medium"
                    >
                      <Calculator className="w-3 h-3" />
                      Auto-Calculate
                    </button>
                  </div>
                  <input
                    id="f_shortageQty"
                    type="number"
                    step="any"
                    value={shortageQty}
                    onChange={(e) => setShortageQty(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="0"
                    className={`w-full px-3 py-1.5 text-xs border rounded focus:ring-1 focus:outline-none font-mono font-bold ${
                      Number(shortageQty) > 0
                        ? 'border-rose-300 bg-rose-50 text-rose-700 focus:ring-rose-500'
                        : 'border-slate-300 focus:ring-emerald-500'
                    }`}
                  />
                </div>
              </div>
            </div>
          )}

          {/* PHASE 5 FORM FIELDS */}
          {targetPhase === 5 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Transporter Invoice Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="f_transporterInvNo"
                    type="text"
                    required
                    value={transporterInvNo}
                    onChange={(e) => setTransporterInvNo(e.target.value)}
                    placeholder="e.g. INV-BDF-2026-092"
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Invoice Date <span className="text-rose-500">*</span>
                    <span className="font-normal text-slate-400 ml-1">({formatDate(invDate)})</span>
                  </label>
                  <input
                    id="f_invDate"
                    type="date"
                    required
                    value={invDate}
                    onChange={(e) => setInvDate(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Invoice Rate (₹/MT or Unit)</label>
                  <input
                    id="f_invRate"
                    type="number"
                    step="any"
                    value={invRate}
                    onChange={(e) => setInvRate(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="e.g. 2400"
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Invoice Tax / GST (₹)</label>
                  <input
                    id="f_invTax"
                    type="number"
                    step="any"
                    value={invTax}
                    onChange={(e) => setInvTax(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="e.g. 19440"
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Additional Charges (₹)</label>
                  <input
                    id="f_additionalCharges"
                    type="number"
                    step="any"
                    value={additionalCharges}
                    onChange={(e) => setAdditionalCharges(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="0"
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-slate-700">
                      Total Invoice Value (₹) <span className="text-rose-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={handleAutoCalcInvoice}
                      className="text-[10px] text-blue-600 hover:text-blue-800 flex items-center gap-0.5 cursor-pointer font-medium"
                    >
                      <Calculator className="w-3 h-3" />
                      Auto-Sum Total
                    </button>
                  </div>
                  <input
                    id="f_totalInvValue"
                    type="number"
                    step="any"
                    required
                    value={totalInvValue}
                    onChange={(e) => setTotalInvValue(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="e.g. 128940"
                    className="w-full px-3 py-1.5 text-xs border border-emerald-400 bg-emerald-50/50 text-emerald-950 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono font-bold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Deductions by Transportation Payee (₹) (Shortage/Demurrage Penalties)
                  </label>
                  <input
                    id="f_deductions"
                    type="number"
                    step="any"
                    value={deductions}
                    onChange={(e) => setDeductions(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="0"
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-emerald-500 focus:outline-none font-mono"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <div className="text-[11px] text-slate-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Saves directly to local storage database upon submission</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition cursor-pointer border border-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                id="btn-save-phase"
                className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium text-white bg-[#107c41] hover:bg-[#0e6b37] rounded transition shadow-xs cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save Phase {targetPhase} Entry</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
