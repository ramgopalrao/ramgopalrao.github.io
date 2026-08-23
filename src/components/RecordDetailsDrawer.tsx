import React, { useMemo } from 'react';
import { SupplyRecord, Customer } from '../types';
import { formatDate, formatCurrency, formatQty } from '../utils/dateUtils';
import { X, CheckCircle2, Clock, Truck, ShieldAlert, FileText, ChevronRight, Edit3, Trash2, Building2, ReceiptText, Phone, User } from 'lucide-react';

interface RecordDetailsDrawerProps {
  record: SupplyRecord | null;
  customers?: Customer[];
  onClose: () => void;
  onOpenPhaseEntry: (record: SupplyRecord, phaseNum: number) => void;
  onRequestDelete: (record: SupplyRecord) => void;
}

export const RecordDetailsDrawer: React.FC<RecordDetailsDrawerProps> = ({
  record,
  customers = [],
  onClose,
  onOpenPhaseEntry,
  onRequestDelete,
}) => {
  if (!record) return null;

  const nextPhase = record.currentPhase < 5 ? record.currentPhase + 1 : 5;
  const isAllLogged = record.currentPhase === 5;

  const linkedCustomer = useMemo(() => {
    if (!record.customerName) return null;
    return customers.find(
      (c) => c.customerName.trim().toLowerCase() === record.customerName.trim().toLowerCase()
    ) || null;
  }, [record.customerName, customers]);

  return (
    <div
      className="fixed inset-y-0 right-0 z-40 w-full max-w-md bg-white border-l border-slate-300 shadow-2xl flex flex-col animate-in slide-in-from-right duration-200"
      id="drawer-record-details"
    >
      {/* Drawer Header */}
      <div className="bg-slate-900 text-white px-4 py-3.5 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-xs bg-emerald-700 text-white px-2 py-0.5 rounded">
              {record.id}
            </span>
            <span className="text-xs text-slate-300 font-medium">
              Phase {record.currentPhase} of 5 Completed
            </span>
          </div>
          <h3 className="text-sm font-semibold text-white mt-1 truncate">{record.customerName || 'Customer Order'}</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Next Phase Action Banner */}
      {!isAllLogged ? (
        <div className="bg-emerald-50 border-b border-emerald-200 p-3 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-900">Next Action Required</p>
            <p className="text-[11px] text-emerald-700">Enter details for Phase {nextPhase}</p>
          </div>
          <button
            onClick={() => onOpenPhaseEntry(record, nextPhase)}
            className="flex items-center gap-1 px-3 py-1.5 bg-[#107c41] text-white text-xs font-medium rounded hover:bg-[#0e6b37] transition shadow-xs cursor-pointer"
          >
            <span>Log Phase {nextPhase}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="bg-emerald-100/80 border-b border-emerald-300 p-3 flex items-center gap-2 text-xs text-emerald-900 font-medium">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>All 5 logistics & billing phases are completed for this record.</span>
        </div>
      )}

      {/* Phase Timeline & Cards */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
        {/* PHASE 1 CARD */}
        <div className="border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
          <div className="bg-slate-100 px-3 py-2 border-b border-slate-200 flex items-center justify-between">
            <span className="font-semibold text-slate-800 flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-emerald-700 text-white text-[10px] flex items-center justify-center font-bold">
                1
              </span>
              Phase 1: Customer & PO Planning
            </span>
            <button
              onClick={() => onOpenPhaseEntry(record, 1)}
              className="text-slate-500 hover:text-emerald-700 p-1 rounded hover:bg-slate-200 transition cursor-pointer"
              title="Edit Phase 1"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="p-3 grid grid-cols-2 gap-2 text-[11px]">
            <div>
              <span className="text-slate-400 block text-[10px]">Customer Name</span>
              <span className="font-medium text-slate-800">{record.customerName || '-'}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Branch / Site</span>
              <span className="text-slate-700">{record.customerBranch || '-'}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">PO Number</span>
              <span className="font-mono font-medium text-blue-700">{record.poNumber || '-'}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Item Name</span>
              <span className="font-medium text-slate-800">{record.itemName || '-'}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Loading Planned Date</span>
              <span className="font-mono text-slate-700">{formatDate(record.loadingPlannedDate)}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Material Required Date</span>
              <span className="font-mono text-slate-700">{formatDate(record.materialRequiredDate)}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">PO Qty</span>
              <span className="font-mono font-medium text-slate-800">{formatQty(record.poQty)} MT</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Item Price</span>
              <span className="font-mono font-medium text-slate-800">{formatCurrency(record.itemPrice)}</span>
            </div>

            {/* Linked Customer Details from Customer Master */}
            {linkedCustomer && (
              <div className="col-span-2 mt-1 p-2 bg-emerald-50/80 border border-emerald-200 rounded text-[10px] space-y-1 text-emerald-950">
                <div className="flex items-center justify-between font-semibold text-emerald-800">
                  <span className="flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-emerald-600" />
                    Customer Details Master
                  </span>
                  <span className="font-mono text-[9px] bg-emerald-100 px-1 py-0.2 rounded border border-emerald-300">
                    {linkedCustomer.id}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                  <div>
                    <span className="text-slate-500 block text-[9px]">GST No:</span>
                    <span className="font-mono font-medium">{linkedCustomer.customerGstNo || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9px]">Contact Person:</span>
                    <span className="font-medium truncate block">{linkedCustomer.contactPerson || 'N/A'}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-500 block text-[9px]">Contact Phone:</span>
                    <span className="font-mono font-medium">{linkedCustomer.contactNumber || 'N/A'}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* PHASE 2 CARD */}
        <div
          className={`border rounded-lg overflow-hidden ${
            record.currentPhase >= 2 ? 'border-slate-200 bg-slate-50' : 'border-dashed border-slate-300 bg-slate-50/50'
          }`}
        >
          <div className="bg-slate-100 px-3 py-2 border-b border-slate-200 flex items-center justify-between">
            <span className="font-semibold text-slate-800 flex items-center gap-1.5">
              <span
                className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold ${
                  record.currentPhase >= 2 ? 'bg-emerald-700 text-white' : 'bg-slate-300 text-slate-600'
                }`}
              >
                2
              </span>
              Phase 2: Dispatch Logistics
            </span>
            {record.currentPhase >= 2 && (
              <button
                onClick={() => onOpenPhaseEntry(record, 2)}
                className="text-slate-500 hover:text-emerald-700 p-1 rounded hover:bg-slate-200 transition cursor-pointer"
                title="Edit Phase 2"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {record.currentPhase >= 2 ? (
            <div className="p-3 grid grid-cols-2 gap-2 text-[11px]">
              <div>
                <span className="text-slate-400 block text-[10px]">Loaded Date</span>
                <span className="font-mono text-slate-700">{formatDate(record.loadedDate)}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Loading Port</span>
                <span className="text-slate-800">{record.loadingPort || '-'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Vehicle Number</span>
                <span className="font-mono font-semibold text-slate-900 bg-slate-200/70 px-1 py-0.5 rounded">
                  {record.vehicleNumber || '-'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Transporter</span>
                <span className="text-slate-700">{record.transporterName || '-'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">LR Number</span>
                <span className="font-mono text-slate-700">{record.lrNumber || '-'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Loaded Qty</span>
                <span className="font-mono font-medium text-slate-800">{formatQty(record.loadedQty)} MT</span>
              </div>
            </div>
          ) : (
            <div className="p-3 text-center text-slate-400 text-xs">
              Phase 2 Pending —{' '}
              <button
                onClick={() => onOpenPhaseEntry(record, 2)}
                className="text-blue-600 font-medium hover:underline cursor-pointer"
              >
                Log Now
              </button>
            </div>
          )}
        </div>

        {/* PHASE 3 CARD */}
        <div
          className={`border rounded-lg overflow-hidden ${
            record.currentPhase >= 3 ? 'border-slate-200 bg-slate-50' : 'border-dashed border-slate-300 bg-slate-50/50'
          }`}
        >
          <div className="bg-slate-100 px-3 py-2 border-b border-slate-200 flex items-center justify-between">
            <span className="font-semibold text-slate-800 flex items-center gap-1.5">
              <span
                className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold ${
                  record.currentPhase >= 3 ? 'bg-emerald-700 text-white' : 'bg-slate-300 text-slate-600'
                }`}
              >
                3
              </span>
              Phase 3: Vehicle Report Date
            </span>
            {record.currentPhase >= 3 && (
              <button
                onClick={() => onOpenPhaseEntry(record, 3)}
                className="text-slate-500 hover:text-emerald-700 p-1 rounded hover:bg-slate-200 transition cursor-pointer"
                title="Edit Phase 3"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {record.currentPhase >= 3 ? (
            <div className="p-3 grid grid-cols-2 gap-2 text-[11px]">
              <div>
                <span className="text-slate-400 block text-[10px]">Vehicle Report Date</span>
                <span className="font-mono font-semibold text-slate-800">{formatDate(record.vehicleReportDate)}</span>
              </div>
            </div>
          ) : (
            <div className="p-3 text-center text-slate-400 text-xs">
              Phase 3 Pending —{' '}
              <button
                onClick={() => onOpenPhaseEntry(record, 3)}
                className="text-blue-600 font-medium hover:underline cursor-pointer"
              >
                Log Now
              </button>
            </div>
          )}
        </div>

        {/* PHASE 4 CARD */}
        <div
          className={`border rounded-lg overflow-hidden ${
            record.currentPhase >= 4 ? 'border-slate-200 bg-slate-50' : 'border-dashed border-slate-300 bg-slate-50/50'
          }`}
        >
          <div className="bg-slate-100 px-3 py-2 border-b border-slate-200 flex items-center justify-between">
            <span className="font-semibold text-slate-800 flex items-center gap-1.5">
              <span
                className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold ${
                  record.currentPhase >= 4 ? 'bg-emerald-700 text-white' : 'bg-slate-300 text-slate-600'
                }`}
              >
                4
              </span>
              Phase 4: Unloading & Quality
            </span>
            {record.currentPhase >= 4 && (
              <button
                onClick={() => onOpenPhaseEntry(record, 4)}
                className="text-slate-500 hover:text-emerald-700 p-1 rounded hover:bg-slate-200 transition cursor-pointer"
                title="Edit Phase 4"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {record.currentPhase >= 4 ? (
            <div className="p-3 grid grid-cols-2 gap-2 text-[11px]">
              <div>
                <span className="text-slate-400 block text-[10px]">Unload Date</span>
                <span className="font-mono text-slate-700">{formatDate(record.unloadDate)}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Unloaded Qty</span>
                <span className="font-mono font-medium text-slate-800">{formatQty(record.unloadedQty)} MT</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Shortage Qty</span>
                <span
                  className={`font-mono font-bold ${
                    Number(record.shortageQty) > 0 ? 'text-rose-600' : 'text-slate-700'
                  }`}
                >
                  {formatQty(record.shortageQty)} MT
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Material Quality</span>
                <span className="font-medium text-slate-800">{record.materialQuality || '-'}</span>
              </div>
            </div>
          ) : (
            <div className="p-3 text-center text-slate-400 text-xs">
              Phase 4 Pending —{' '}
              <button
                onClick={() => onOpenPhaseEntry(record, 4)}
                className="text-blue-600 font-medium hover:underline cursor-pointer"
              >
                Log Now
              </button>
            </div>
          )}
        </div>

        {/* PHASE 5 CARD */}
        <div
          className={`border rounded-lg overflow-hidden ${
            record.currentPhase >= 5 ? 'border-slate-200 bg-slate-50' : 'border-dashed border-slate-300 bg-slate-50/50'
          }`}
        >
          <div className="bg-slate-100 px-3 py-2 border-b border-slate-200 flex items-center justify-between">
            <span className="font-semibold text-slate-800 flex items-center gap-1.5">
              <span
                className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold ${
                  record.currentPhase >= 5 ? 'bg-emerald-700 text-white' : 'bg-slate-300 text-slate-600'
                }`}
              >
                5
              </span>
              Phase 5: Invoice & Financials
            </span>
            {record.currentPhase >= 5 && (
              <button
                onClick={() => onOpenPhaseEntry(record, 5)}
                className="text-slate-500 hover:text-emerald-700 p-1 rounded hover:bg-slate-200 transition cursor-pointer"
                title="Edit Phase 5"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {record.currentPhase >= 5 ? (
            <div className="p-3 grid grid-cols-2 gap-2 text-[11px]">
              <div>
                <span className="text-slate-400 block text-[10px]">Transporter Invoice No</span>
                <span className="font-mono font-medium text-slate-800">{record.transporterInvNo || '-'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Invoice Date</span>
                <span className="font-mono text-slate-700">{formatDate(record.invDate)}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Invoice Rate</span>
                <span className="font-mono text-slate-700">{formatCurrency(record.invRate)}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Invoice Tax</span>
                <span className="font-mono text-slate-700">{formatCurrency(record.invTax)}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Additional Charges</span>
                <span className="font-mono text-slate-700">{formatCurrency(record.additionalCharges)}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Total Invoice Value</span>
                <span className="font-mono font-bold text-emerald-800">{formatCurrency(record.totalInvValue)}</span>
              </div>
              <div className="col-span-2">
                <span className="text-slate-400 block text-[10px]">Deductions by Payee</span>
                <span
                  className={`font-mono ${
                    Number(record.deductions) > 0 ? 'text-rose-600 font-semibold' : 'text-slate-700'
                  }`}
                >
                  {formatCurrency(record.deductions)}
                </span>
              </div>
            </div>
          ) : (
            <div className="p-3 text-center text-slate-400 text-xs">
              Phase 5 Pending —{' '}
              <button
                onClick={() => onOpenPhaseEntry(record, 5)}
                className="text-blue-600 font-medium hover:underline cursor-pointer"
              >
                Log Now
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Drawer Footer Actions */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onRequestDelete(record)}
          className="text-rose-600 hover:text-rose-800 text-xs flex items-center gap-1.5 p-1.5 rounded hover:bg-rose-50 cursor-pointer font-medium border border-transparent hover:border-rose-200 transition"
          title={`Delete record ${record.id} with administrator password`}
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete Record</span>
        </button>

        <button
          type="button"
          onClick={onClose}
          className="px-3.5 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-medium rounded transition cursor-pointer"
        >
          Close Panel
        </button>
      </div>
    </div>
  );
};
