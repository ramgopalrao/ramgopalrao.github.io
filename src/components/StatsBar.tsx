import React from 'react';
import { SupplyRecord } from '../types';
import { formatCurrency, formatQty } from '../utils/dateUtils';
import { Database, AlertTriangle, PackageCheck, Truck } from 'lucide-react';

interface StatsBarProps {
  totalRecordsCount: number;
  filteredRecords: SupplyRecord[];
  allRecords: SupplyRecord[];
}

export const StatsBar: React.FC<StatsBarProps> = ({
  totalRecordsCount,
  filteredRecords,
  allRecords,
}) => {
  // Compute key summary totals from filtered records
  const totalPoValue = filteredRecords.reduce((acc, r) => {
    const qty = r.poQty || 0;
    const price = r.itemPrice || 0;
    return acc + qty * price;
  }, 0);

  const totalLoadedQty = filteredRecords.reduce((acc, r) => acc + (r.loadedQty || 0), 0);
  const totalUnloadedQty = filteredRecords.reduce((acc, r) => acc + (r.unloadedQty || 0), 0);
  const totalShortageQty = filteredRecords.reduce((acc, r) => acc + (r.shortageQty || 0), 0);
  const totalInvoiceValue = filteredRecords.reduce((acc, r) => acc + (r.totalInvValue || 0), 0);

  return (
    <footer className="bg-slate-800 text-slate-200 px-4 py-1.5 border-t border-slate-700 flex flex-wrap items-center justify-between gap-3 text-xs select-none">
      {/* Left side: Excel status & active records */}
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-1.5 text-slate-300 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>READY</span>
        </div>

        <div className="text-slate-400 text-[11px] border-l border-slate-700 pl-3">
          Showing <span className="text-white font-semibold">{filteredRecords.length}</span> of{' '}
          <span className="text-white font-semibold">{totalRecordsCount}</span> records
        </div>

        <div className="flex items-center gap-1.5 text-emerald-400 text-[11px] border-l border-slate-700 pl-3">
          <Database className="w-3 h-3" />
          <span>Local DB Synced</span>
        </div>
      </div>

      {/* Right side: Quick Excel Aggregates (Sum / Quantities) */}
      <div className="flex items-center gap-3.5 text-[11px] flex-wrap">
        <div className="flex items-center gap-1 text-slate-300">
          <span className="text-slate-400">Sum PO Value:</span>
          <span className="font-mono font-semibold text-emerald-300">{formatCurrency(totalPoValue)}</span>
        </div>

        <div className="flex items-center gap-1 text-slate-300 border-l border-slate-700 pl-3">
          <Truck className="w-3 h-3 text-sky-400" />
          <span className="text-slate-400">Loaded:</span>
          <span className="font-mono font-semibold text-sky-300">{formatQty(totalLoadedQty)} MT</span>
        </div>

        <div className="flex items-center gap-1 text-slate-300 border-l border-slate-700 pl-3">
          <PackageCheck className="w-3 h-3 text-emerald-400" />
          <span className="text-slate-400">Unloaded:</span>
          <span className="font-mono font-semibold text-emerald-300">{formatQty(totalUnloadedQty)} MT</span>
        </div>

        {totalShortageQty > 0 && (
          <div className="flex items-center gap-1 text-rose-300 border-l border-slate-700 pl-3 font-semibold bg-rose-950/60 px-2 py-0.5 rounded border border-rose-800/60">
            <AlertTriangle className="w-3 h-3 text-rose-400" />
            <span>Shortage:</span>
            <span className="font-mono">{formatQty(totalShortageQty)} MT</span>
          </div>
        )}

        {totalInvoiceValue > 0 && (
          <div className="flex items-center gap-1 text-slate-300 border-l border-slate-700 pl-3 hidden md:flex">
            <span className="text-slate-400">Total Invoiced:</span>
            <span className="font-mono font-semibold text-amber-300">{formatCurrency(totalInvoiceValue)}</span>
          </div>
        )}
      </div>
    </footer>
  );
};
