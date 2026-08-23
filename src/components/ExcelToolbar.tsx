import React from 'react';
import { FilterCategory, TableViewMode } from '../types';
import {
  Plus,
  Download,
  Search,
  Layers,
  CheckCircle2,
  Clock,
  AlertTriangle,
  TableProperties,
  KeyRound,
  Building2,
  Truck,
} from 'lucide-react';

export type MainNavTab = 'supply_tracker' | 'customer_details';

interface ExcelToolbarProps {
  activeTab: MainNavTab;
  onTabChange: (tab: MainNavTab) => void;
  currentFilter: FilterCategory;
  onFilterChange: (filter: FilterCategory) => void;
  counts: {
    total: number;
    inProgress: number;
    completed: number;
    withShortages: number;
  };
  customerCount: number;
  searchTerm: string;
  onSearchChange: (search: string) => void;
  viewMode: TableViewMode;
  onViewModeChange: (mode: TableViewMode) => void;
  onOpenNewSupplyModal: () => void;
  onOpenNewCustomerModal: () => void;
  onOpenAdminSettings?: () => void;
  onExportCsv: () => void;
}

export const ExcelToolbar: React.FC<ExcelToolbarProps> = ({
  activeTab,
  onTabChange,
  currentFilter,
  onFilterChange,
  counts,
  customerCount,
  searchTerm,
  onSearchChange,
  viewMode,
  onViewModeChange,
  onOpenNewSupplyModal,
  onOpenNewCustomerModal,
  onOpenAdminSettings,
  onExportCsv,
}) => {
  return (
    <header className="bg-white border-b border-slate-300 select-none sticky top-0 z-20 shadow-xs">
      {/* Excel Ribbon Top Bar */}
      <div className="bg-[#107c41] text-white px-4 py-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-white/20 rounded flex items-center justify-center font-bold text-sm tracking-tight border border-white/30">
            XL
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-semibold text-sm tracking-wide">
                Supply Logistics & Customer Tracker
              </h1>
            </div>
            <p className="text-[11px] text-emerald-100 hidden sm:block">
              Multi-Phase Material Logistics Audit with Master Customer Registry
            </p>
          </div>
        </div>

        {/* Tab Switcher in Header */}
        <div className="flex items-center bg-emerald-950/70 p-0.5 rounded-md border border-emerald-700/60 shadow-inner gap-1">
          <button
            id="tab-supply-tracker"
            onClick={() => onTabChange('supply_tracker')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs transition cursor-pointer ${
              activeTab === 'supply_tracker'
                ? 'bg-yellow-400/50 text-white font-bold border border-yellow-300/80 shadow-xs'
                : 'text-emerald-100 hover:text-white hover:bg-emerald-800/60 font-medium'
            }`}
          >
            <Truck className={`w-3.5 h-3.5 ${activeTab === 'supply_tracker' ? 'text-yellow-200' : 'text-emerald-300'}`} />
            <span className="tracking-wide">Supply Tracker</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                activeTab === 'supply_tracker'
                  ? 'bg-yellow-400 text-slate-900 border border-yellow-300'
                  : 'bg-emerald-800 text-emerald-200'
              }`}
            >
              {counts.total}
            </span>
          </button>

          <button
            id="tab-customer-details"
            onClick={() => onTabChange('customer_details')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs transition cursor-pointer ${
              activeTab === 'customer_details'
                ? 'bg-yellow-400/50 text-white font-bold border border-yellow-300/80 shadow-xs'
                : 'text-emerald-100 hover:text-white hover:bg-emerald-800/60 font-medium'
            }`}
          >
            <Building2 className={`w-3.5 h-3.5 ${activeTab === 'customer_details' ? 'text-yellow-200' : 'text-emerald-300'}`} />
            <span className="tracking-wide">Customer Details Table</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                activeTab === 'customer_details'
                  ? 'bg-yellow-400 text-slate-900 border border-yellow-300'
                  : 'bg-emerald-800 text-emerald-200'
              }`}
            >
              {customerCount}
            </span>
          </button>
        </div>

        {/* Global Action Buttons */}
        <div className="flex items-center gap-2">
          {activeTab === 'supply_tracker' ? (
            <button
              id="btn-new-supply-primary"
              onClick={onOpenNewSupplyModal}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-800 text-white font-medium text-xs rounded hover:bg-emerald-700 active:scale-98 transition border border-emerald-600 cursor-pointer shadow-xs"
              title="Create Phase 1 Material Supply Order"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-200" />
              <span>+ New Supply (Phase 1)</span>
            </button>
          ) : (
            <button
              id="btn-new-customer-toolbar"
              onClick={onOpenNewCustomerModal}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-800 text-white font-medium text-xs rounded hover:bg-emerald-700 active:scale-98 transition border border-emerald-600 cursor-pointer shadow-xs"
              title="Create New Customer Record"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-200" />
              <span>+ New Customer</span>
            </button>
          )}

          {onOpenAdminSettings && (
            <button
              id="btn-admin-password"
              onClick={onOpenAdminSettings}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-800/90 text-white font-normal text-xs rounded hover:bg-emerald-700 active:scale-98 transition border border-emerald-600/60 cursor-pointer"
              title="Configure deletion authorization password"
            >
              <KeyRound className="w-3.5 h-3.5 text-emerald-200" />
              <span className="hidden md:inline">Delete Password</span>
            </button>
          )}

          <button
            id="btn-export-csv"
            onClick={onExportCsv}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-800/90 text-white font-normal text-xs rounded hover:bg-emerald-700 active:scale-98 transition border border-emerald-600/60 cursor-pointer"
            title={activeTab === 'supply_tracker' ? 'Export Supply Records to CSV' : 'Export Customer Records to CSV'}
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* Main Filter Tabs & Search Controls (For Supply Tracker View) */}
      {activeTab === 'supply_tracker' && (
        <div className="px-3 py-2 bg-slate-100 flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-200">
          {/* The 4 Core Required Filter Buttons */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              id="btn-all"
              onClick={() => onFilterChange('all')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition cursor-pointer border ${
                currentFilter === 'all'
                  ? 'bg-emerald-700 text-white border-emerald-800 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Total Records</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-semibold ${
                  currentFilter === 'all' ? 'bg-emerald-900 text-emerald-100' : 'bg-slate-200 text-slate-700'
                }`}
              >
                {counts.total}
              </span>
            </button>

            <button
              id="btn-progress"
              onClick={() => onFilterChange('progress')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition cursor-pointer border ${
                currentFilter === 'progress'
                  ? 'bg-amber-600 text-white border-amber-700 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Clock className="w-3.5 h-3.5 text-amber-500 group-hover:text-amber-600" />
              <span>In Progress</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-semibold ${
                  currentFilter === 'progress' ? 'bg-amber-800 text-amber-100' : 'bg-amber-100 text-amber-800'
                }`}
              >
                {counts.inProgress}
              </span>
            </button>

            <button
              id="btn-logged"
              onClick={() => onFilterChange('logged')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition cursor-pointer border ${
                currentFilter === 'logged'
                  ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>All Phases Logged</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-semibold ${
                  currentFilter === 'logged' ? 'bg-emerald-800 text-emerald-100' : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {counts.completed}
              </span>
            </button>

            <button
              id="btn-shortage"
              onClick={() => onFilterChange('shortage')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition cursor-pointer border ${
                currentFilter === 'shortage'
                  ? 'bg-rose-600 text-white border-rose-700 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
              <span>With Shortages</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-semibold ${
                  currentFilter === 'shortage' ? 'bg-rose-800 text-rose-100' : 'bg-rose-100 text-rose-800'
                }`}
              >
                {counts.withShortages}
              </span>
            </button>
          </div>

          {/* Search & View Mode Switcher */}
          <div className="flex items-center gap-2 flex-wrap ml-auto">
            {/* Quick Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                id="input-quick-search"
                type="text"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search PO, Customer, Item, Vehicle..."
                className="pl-8 pr-3 py-1 bg-white text-xs border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-emerald-500 w-48 sm:w-60"
              />
              {searchTerm && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs px-1"
                >
                  ✕
                </button>
              )}
            </div>

            {/* All Fields Indicator */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded text-emerald-800 text-[11px] font-medium">
              <TableProperties className="w-3.5 h-3.5 text-emerald-600" />
              <span>All 27 Supply Fields (Phases 1–5)</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
