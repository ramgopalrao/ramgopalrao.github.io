import React from 'react';
import { SupplyRecord, SortState, TableViewMode } from '../types';
import { formatDate, formatCurrency, formatQty } from '../utils/dateUtils';
import { ArrowUpDown, ArrowUp, ArrowDown, Sparkles, Trash2 } from 'lucide-react';

interface ExcelGridProps {
  records: SupplyRecord[];
  sortState: SortState;
  onSortChange: (key: keyof SupplyRecord) => void;
  onSelectRecord: (record: SupplyRecord) => void;
  onDeleteRecordClick?: (record: SupplyRecord) => void;
  selectedRecordId: string | null;
  viewMode: TableViewMode;
}

interface ColumnDef {
  key: keyof SupplyRecord;
  label: string;
  phase: number;
  align?: 'left' | 'center' | 'right';
  width?: string;
  render?: (record: SupplyRecord) => React.ReactNode;
}

export const ExcelGrid: React.FC<ExcelGridProps> = ({
  records,
  sortState,
  onSortChange,
  onSelectRecord,
  onDeleteRecordClick,
  selectedRecordId,
  viewMode,
}) => {
  // Define all columns across all 5 phases
  const allColumns: ColumnDef[] = [
    // Completed Phase (Strict requirement: just show completed Phase Number only)
    {
      key: 'currentPhase',
      label: 'Phases',
      phase: 0,
      align: 'center',
      width: '70px',
      render: (r) => (
        <span
          className={`inline-flex items-center justify-center font-bold text-xs px-2 py-0.5 rounded ${
            r.currentPhase === 5
              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
              : r.currentPhase >= 3
              ? 'bg-amber-100 text-amber-800 border border-amber-300'
              : 'bg-slate-100 text-slate-700 border border-slate-300'
          }`}
          title={`Completed Phase ${r.currentPhase} of 5. Click row to log Phase ${r.currentPhase < 5 ? r.currentPhase + 1 : 5}`}
        >
          {r.currentPhase || 0}
        </span>
      ),
    },

    // Phase 1 Fields
    {
      key: 'customerName',
      label: 'Customer Name',
      phase: 1,
      align: 'left',
      width: '170px',
      render: (r) => <span className="font-medium text-slate-900">{r.customerName || '-'}</span>,
    },
    {
      key: 'customerBranch',
      label: 'Customer Branch',
      phase: 1,
      align: 'left',
      width: '160px',
      render: (r) => <span className="text-slate-700">{r.customerBranch || '-'}</span>,
    },
    {
      key: 'poNumber',
      label: 'PO Number',
      phase: 1,
      align: 'left',
      width: '140px',
      render: (r) => <span className="font-mono text-xs text-blue-700 font-semibold">{r.poNumber || '-'}</span>,
    },
    {
      key: 'loadingPlannedDate',
      label: 'Loading Planned Date',
      phase: 1,
      align: 'center',
      width: '140px',
      render: (r) => <span className="text-slate-800 font-mono text-[11px]">{formatDate(r.loadingPlannedDate)}</span>,
    },
    {
      key: 'materialRequiredDate',
      label: 'Material Required Date',
      phase: 1,
      align: 'center',
      width: '145px',
      render: (r) => <span className="text-slate-800 font-mono text-[11px]">{formatDate(r.materialRequiredDate)}</span>,
    },
    {
      key: 'itemName',
      label: 'Item Name',
      phase: 1,
      align: 'left',
      width: '200px',
      render: (r) => <span className="font-medium text-slate-800">{r.itemName || '-'}</span>,
    },
    {
      key: 'poQty',
      label: 'PO Qty',
      phase: 1,
      align: 'right',
      width: '90px',
      render: (r) => <span className="font-mono text-slate-800">{formatQty(r.poQty)}</span>,
    },
    {
      key: 'itemPrice',
      label: 'Item Price',
      phase: 1,
      align: 'right',
      width: '110px',
      render: (r) => <span className="font-mono text-slate-700">{formatCurrency(r.itemPrice)}</span>,
    },

    // Phase 2 Fields
    {
      key: 'loadedDate',
      label: 'Loaded Date',
      phase: 2,
      align: 'center',
      width: '120px',
      render: (r) => <span className="text-slate-800 font-mono text-[11px]">{formatDate(r.loadedDate)}</span>,
    },
    {
      key: 'loadingPort',
      label: 'Loading Port',
      phase: 2,
      align: 'left',
      width: '170px',
      render: (r) => <span className="text-slate-700">{r.loadingPort || '-'}</span>,
    },
    {
      key: 'vehicleNumber',
      label: 'Vehicle Number',
      phase: 2,
      align: 'left',
      width: '130px',
      render: (r) => (
        <span className="font-mono text-xs font-medium text-slate-900 bg-slate-100 px-1 py-0.5 rounded border border-slate-200">
          {r.vehicleNumber || '-'}
        </span>
      ),
    },
    {
      key: 'transporterName',
      label: 'Transporter Name',
      phase: 2,
      align: 'left',
      width: '160px',
      render: (r) => <span className="text-slate-700">{r.transporterName || '-'}</span>,
    },
    {
      key: 'lrNumber',
      label: 'LR Number',
      phase: 2,
      align: 'left',
      width: '120px',
      render: (r) => <span className="font-mono text-slate-700">{r.lrNumber || '-'}</span>,
    },
    {
      key: 'loadedQty',
      label: 'Loaded Qty',
      phase: 2,
      align: 'right',
      width: '100px',
      render: (r) => <span className="font-mono text-slate-800">{formatQty(r.loadedQty)}</span>,
    },

    // Phase 3 Fields
    {
      key: 'vehicleReportDate',
      label: 'Vehicle Report Date',
      phase: 3,
      align: 'center',
      width: '135px',
      render: (r) => <span className="text-slate-800 font-mono text-[11px]">{formatDate(r.vehicleReportDate)}</span>,
    },

    // Phase 4 Fields
    {
      key: 'unloadDate',
      label: 'Vehicle Unload Date',
      phase: 4,
      align: 'center',
      width: '135px',
      render: (r) => <span className="text-slate-800 font-mono text-[11px]">{formatDate(r.unloadDate)}</span>,
    },
    {
      key: 'unloadedQty',
      label: 'Unloaded Qty',
      phase: 4,
      align: 'right',
      width: '105px',
      render: (r) => <span className="font-mono text-slate-800">{formatQty(r.unloadedQty)}</span>,
    },
    {
      key: 'shortageQty',
      label: 'Shortage Qty',
      phase: 4,
      align: 'right',
      width: '105px',
      render: (r) => {
        const hasShortage = Number(r.shortageQty) > 0;
        return (
          <span
            className={`font-mono font-semibold ${
              hasShortage ? 'text-rose-600 bg-rose-50 px-1 rounded' : 'text-slate-600'
            }`}
          >
            {formatQty(r.shortageQty ?? 0)}
          </span>
        );
      },
    },
    {
      key: 'materialQuality',
      label: 'Material Quality',
      phase: 4,
      align: 'left',
      width: '180px',
      render: (r) => (
        <span
          className={`text-xs truncate block ${
            r.materialQuality?.toLowerCase().includes('reject') || (r.shortageQty && r.shortageQty > 0)
              ? 'text-amber-800 font-medium'
              : 'text-slate-700'
          }`}
        >
          {r.materialQuality || '-'}
        </span>
      ),
    },

    // Phase 5 Fields
    {
      key: 'transporterInvNo',
      label: 'Transporter Inv No',
      phase: 5,
      align: 'left',
      width: '140px',
      render: (r) => <span className="font-mono text-slate-700">{r.transporterInvNo || '-'}</span>,
    },
    {
      key: 'invDate',
      label: 'Invoice Date',
      phase: 5,
      align: 'center',
      width: '120px',
      render: (r) => <span className="text-slate-800 font-mono text-[11px]">{formatDate(r.invDate)}</span>,
    },
    {
      key: 'invRate',
      label: 'Invoice Rate',
      phase: 5,
      align: 'right',
      width: '100px',
      render: (r) => <span className="font-mono text-slate-700">{formatCurrency(r.invRate)}</span>,
    },
    {
      key: 'invTax',
      label: 'Invoice Tax',
      phase: 5,
      align: 'right',
      width: '100px',
      render: (r) => <span className="font-mono text-slate-700">{formatCurrency(r.invTax)}</span>,
    },
    {
      key: 'additionalCharges',
      label: 'Additional Charges',
      phase: 5,
      align: 'right',
      width: '120px',
      render: (r) => <span className="font-mono text-slate-700">{formatCurrency(r.additionalCharges)}</span>,
    },
    {
      key: 'totalInvValue',
      label: 'Total Invoice Value',
      phase: 5,
      align: 'right',
      width: '130px',
      render: (r) => (
        <span className="font-mono font-medium text-emerald-800">{formatCurrency(r.totalInvValue)}</span>
      ),
    },
    {
      key: 'deductions',
      label: 'Deductions by Payee',
      phase: 5,
      align: 'right',
      width: '130px',
      render: (r) => (
        <span
          className={`font-mono ${
            Number(r.deductions) > 0 ? 'text-rose-600 font-semibold' : 'text-slate-600'
          }`}
        >
          {formatCurrency(r.deductions)}
        </span>
      ),
    },
  ];

  // Always show all fields across all 5 phases in the Supply Tracker
  const visibleColumns = allColumns;

  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden select-none">
      {/* Excel Formula / Quick Action bar */}
      <div className="bg-slate-50 px-3 py-1.5 border-b border-slate-300 flex items-center justify-between text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-500 font-mono text-[11px] bg-white px-2 py-0.5 border border-slate-300 rounded shadow-2xs">
            fx
          </span>
          <span className="text-slate-600 text-[11px]">
            {records.length} records shown • Click any row to log next phase • Max row height: 10mm • Sorted by{' '}
            <span className="font-medium text-emerald-700">{String(sortState.key)}</span> (
            {sortState.direction.toUpperCase()})
          </span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-slate-500 hidden sm:flex">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-1 animate-pulse"></span>
          Direct DB Autosave Active
        </div>
      </div>

      {/* Table Container with custom scroll and sticky headers */}
      <div className="flex-1 overflow-auto bg-slate-100">
        <table
          id="dataTable"
          className="w-full border-collapse bg-white font-sans text-xs"
          style={{ tableLayout: 'auto' }}
        >
          {/* Excel-style Header */}
          <thead className="sticky top-0 z-10 bg-[#f3f4f6] text-slate-700 shadow-2xs">
            {/* Column Title Row */}
            <tr className="border-b border-slate-300 bg-[#e9edf0] text-[11px] font-semibold">
              {/* Row index header */}
              <th
                className="w-10 px-2 text-center text-slate-400 font-mono border-r border-b border-slate-300 bg-[#e2e8f0] select-none"
                style={{ height: '32px' }}
              >
                #
              </th>

              {visibleColumns.map((col) => {
                const isSorted = sortState.key === col.key;
                return (
                  <th
                    key={col.key}
                    id={`th-${col.key}`}
                    onClick={() => onSortChange(col.key)}
                    style={{ width: col.width, minWidth: col.width }}
                    className={`px-2.5 py-1.5 text-left border-r border-b border-slate-300 cursor-pointer hover:bg-slate-200 transition select-none ${
                      col.align === 'center'
                        ? 'text-center'
                        : col.align === 'right'
                        ? 'text-right'
                        : 'text-left'
                    } ${isSorted ? 'bg-emerald-100/70 text-emerald-950 font-bold' : ''}`}
                    title={`Click to sort by ${col.label}`}
                  >
                    <div
                      className={`flex items-center gap-1.5 ${
                        col.align === 'center'
                          ? 'justify-center'
                          : col.align === 'right'
                          ? 'justify-end'
                          : 'justify-start'
                      }`}
                    >
                      <span className="truncate">{col.label}</span>
                      <span className="inline-flex text-slate-400">
                        {isSorted ? (
                          sortState.direction === 'asc' ? (
                            <ArrowUp className="w-3 h-3 text-emerald-700 font-bold" />
                          ) : (
                            <ArrowDown className="w-3 h-3 text-emerald-700 font-bold" />
                          )
                        ) : (
                          <ArrowUpDown className="w-2.5 h-2.5 opacity-30 group-hover:opacity-70" />
                        )}
                      </span>
                    </div>
                  </th>
                );
              })}

              {/* Action column */}
              <th
                className="w-32 px-2 text-center text-slate-700 font-semibold border-b border-slate-300 bg-[#e9edf0]"
                style={{ height: '32px' }}
              >
                Actions / Next Step
              </th>
            </tr>
          </thead>

          {/* Table Body - Strictly capped at 10mm row height */}
          <tbody id="tableBody" className="divide-y divide-slate-200">
            {records.length === 0 ? (
              <tr>
                <td
                  colSpan={visibleColumns.length + 2}
                  className="py-12 text-center text-slate-400 bg-white"
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    <p className="text-sm font-medium text-slate-600">No matching supply records found</p>
                    <p className="text-xs text-slate-400">
                      Try selecting another filter or click "+ New Supply (Phase 1)" to log an order.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              records.map((record, index) => {
                const isSelected = selectedRecordId === record.id;
                const nextPhase = record.currentPhase < 5 ? record.currentPhase + 1 : 5;
                const isAllCompleted = record.currentPhase === 5;

                return (
                  <tr
                    key={record.id}
                    id={`row-${record.id}`}
                    onClick={() => onSelectRecord(record)}
                    className={`group cursor-pointer transition border-b border-slate-200 ${
                      isSelected
                        ? 'bg-emerald-50 hover:bg-emerald-100/80 ring-1 ring-emerald-500'
                        : index % 2 === 1
                        ? 'bg-slate-50/70 hover:bg-emerald-50/50'
                        : 'bg-white hover:bg-emerald-50/50'
                    }`}
                    style={{
                      height: '10mm',
                      maxHeight: '10mm',
                      lineHeight: '1.15',
                    }}
                    title={`Record ${record.id} • Completed Phase: ${record.currentPhase}. Click to enter Phase ${nextPhase} details`}
                  >
                    {/* Row Index Gutter */}
                    <td
                      className="px-1.5 text-center text-slate-400 font-mono text-[10px] bg-[#f8fafc] border-r border-slate-200 group-hover:bg-slate-200/60 overflow-hidden text-ellipsis whitespace-nowrap"
                      style={{ height: '10mm', maxHeight: '10mm' }}
                    >
                      {index + 1}
                    </td>

                    {/* Data Cells */}
                    {visibleColumns.map((col) => (
                      <td
                        key={col.key}
                        className={`px-2.5 py-0 border-r border-slate-200 text-xs overflow-hidden text-ellipsis whitespace-nowrap align-middle ${
                          col.align === 'center'
                            ? 'text-center'
                            : col.align === 'right'
                            ? 'text-right'
                            : 'text-left'
                        }`}
                        style={{ height: '10mm', maxHeight: '10mm' }}
                      >
                        {col.render ? col.render(record) : String(record[col.key] ?? '-')}
                      </td>
                    ))}

                    {/* Next Step & Quick Delete Actions */}
                    <td
                      className="px-2 py-0 text-center border-slate-200 overflow-hidden text-ellipsis whitespace-nowrap align-middle"
                      style={{ height: '10mm', maxHeight: '10mm' }}
                    >
                      <div className="flex items-center justify-center gap-1.5 h-full">
                        {isAllCompleted ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                            Complete ✓
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded group-hover:bg-blue-600 group-hover:text-white transition">
                            <Sparkles className="w-2.5 h-2.5" />
                            + Phase {nextPhase}
                          </span>
                        )}

                        {onDeleteRecordClick && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteRecordClick(record);
                            }}
                            className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer opacity-40 group-hover:opacity-100"
                            title={`Delete record ${record.id} (Password Protected)`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
