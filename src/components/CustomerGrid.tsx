import React, { useState, useMemo } from 'react';
import { Customer, SupplyRecord } from '../types';
import {
  Building2,
  ReceiptText,
  Phone,
  User,
  Plus,
  Download,
  Search,
  Edit2,
  Trash2,
  Copy,
  Check,
  Layers,
  ArrowUpDown,
  ExternalLink,
} from 'lucide-react';

interface CustomerGridProps {
  customers: Customer[];
  records: SupplyRecord[];
  onOpenCreateCustomer: () => void;
  onEditCustomer: (customer: Customer) => void;
  onDeleteCustomerClick: (customer: Customer) => void;
  onExportCsv: () => void;
  onFilterByCustomerInTracker: (customerName: string) => void;
}

export const CustomerGrid: React.FC<CustomerGridProps> = ({
  customers,
  records,
  onOpenCreateCustomer,
  onEditCustomer,
  onDeleteCustomerClick,
  onExportCsv,
  onFilterByCustomerInTracker,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<keyof Customer>('customerName');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Map each customerName to count of linked supply orders
  const customerOrderCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const record of records) {
      if (record.customerName) {
        const key = record.customerName.trim().toLowerCase();
        map[key] = (map[key] || 0) + 1;
      }
    }
    return map;
  }, [records]);

  // Copy GST or contact to clipboard
  const handleCopy = (text: string, id: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Sort handler
  const handleSort = (key: keyof Customer) => {
    if (sortKey === key) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  // Filter and Sort Customers
  const filteredCustomers = useMemo(() => {
    let list = [...customers];

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      list = list.filter(
        (c) =>
          c.id.toLowerCase().includes(q) ||
          c.customerName.toLowerCase().includes(q) ||
          (c.customerGstNo && c.customerGstNo.toLowerCase().includes(q)) ||
          (c.contactPerson && c.contactPerson.toLowerCase().includes(q)) ||
          (c.contactNumber && c.contactNumber.toLowerCase().includes(q))
      );
    }

    list.sort((a, b) => {
      const valA = a[sortKey] || '';
      const valB = b[sortKey] || '';
      const comp = String(valA).localeCompare(String(valB), undefined, { numeric: true });
      return sortDirection === 'desc' ? -comp : comp;
    });

    return list;
  }, [customers, searchTerm, sortKey, sortDirection]);

  return (
    <div className="flex flex-col h-full bg-[#f8fafc] overflow-hidden">
      {/* Sub-header / Customer Table Controls */}
      <div className="bg-white border-b border-slate-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-emerald-100 text-emerald-800 rounded">
              <Building2 className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-xs font-bold text-slate-800 tracking-wide uppercase">
                Customer Details Master Table
              </h2>
              <p className="text-[11px] text-slate-500">
                Centralized registry for customer GST numbers, contacts, and supply routing
              </p>
            </div>
          </div>

          <span className="h-4 w-px bg-slate-200 hidden sm:block" />

          {/* Quick Metrics */}
          <div className="hidden md:flex items-center gap-3 text-xs text-slate-600">
            <span className="px-2 py-0.5 bg-slate-100 rounded text-[11px] font-medium border border-slate-200">
              Total Customers: <strong className="text-slate-900">{customers.length}</strong>
            </span>
            <span className="px-2 py-0.5 bg-emerald-50 rounded text-[11px] font-medium border border-emerald-200 text-emerald-800">
              GST Registered: <strong className="text-emerald-950">{customers.filter(c => c.customerGstNo).length}</strong>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search customer, GST, contact..."
              className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:outline-none w-56 sm:w-64 transition"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
              >
                ×
              </button>
            )}
          </div>

          {/* Export CSV Button */}
          <button
            id="btn-export-customers-csv"
            onClick={onExportCsv}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium rounded border border-slate-300 transition cursor-pointer shadow-2xs"
            title="Export Customer Details to CSV"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">Export Customers</span>
          </button>

          {/* New Customer Button */}
          <button
            id="btn-create-customer-primary"
            onClick={onOpenCreateCustomer}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#107c41] hover:bg-[#0e6b37] text-white text-xs font-medium rounded transition cursor-pointer shadow-xs active:scale-98"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ New Customer</span>
          </button>
        </div>
      </div>

      {/* Excel-style Data Grid */}
      <div className="flex-1 overflow-auto bg-white">
        <table
          id="customerTable"
          className="w-full border-collapse text-left text-xs select-text font-sans"
          style={{ minWidth: '850px' }}
        >
          {/* Header */}
          <thead className="sticky top-0 z-20 bg-[#f1f5f9] text-slate-700 border-b border-slate-300 text-[11px] uppercase tracking-wider font-semibold shadow-2xs">
            <tr style={{ height: '32px' }}>
              <th className="w-12 px-2 text-center border-r border-slate-300 bg-[#e9edf0]">#</th>
              
              <th
                onClick={() => handleSort('id')}
                className="w-28 px-3 border-r border-slate-300 hover:bg-slate-200 cursor-pointer transition select-none"
              >
                <div className="flex items-center justify-between">
                  <span>Customer ID</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>

              <th
                onClick={() => handleSort('customerName')}
                className="px-3 border-r border-slate-300 hover:bg-slate-200 cursor-pointer transition select-none"
              >
                <div className="flex items-center justify-between">
                  <span>Customer Name</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>

              <th
                onClick={() => handleSort('customerGstNo')}
                className="w-48 px-3 border-r border-slate-300 hover:bg-slate-200 cursor-pointer transition select-none"
              >
                <div className="flex items-center justify-between">
                  <span>Customer GST No</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>

              <th
                onClick={() => handleSort('contactPerson')}
                className="w-56 px-3 border-r border-slate-300 hover:bg-slate-200 cursor-pointer transition select-none"
              >
                <div className="flex items-center justify-between">
                  <span>Contact Person</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>

              <th
                onClick={() => handleSort('contactNumber')}
                className="w-44 px-3 border-r border-slate-300 hover:bg-slate-200 cursor-pointer transition select-none"
              >
                <div className="flex items-center justify-between">
                  <span>Contact Number</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>

              <th className="w-32 px-3 border-r border-slate-300 text-center">
                Linked Orders
              </th>

              <th className="w-32 px-3 text-center border-slate-300">
                Actions
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-200">
            {filteredCustomers.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-12 text-center text-slate-400 text-xs">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Building2 className="w-8 h-8 text-slate-300" />
                    <p className="font-medium text-slate-600">No customer records found.</p>
                    <p className="text-[11px] text-slate-400">
                      {searchTerm ? 'Try adjusting your search criteria.' : 'Click "+ New Customer" above to add your first customer.'}
                    </p>
                    {!searchTerm && (
                      <button
                        onClick={onOpenCreateCustomer}
                        className="mt-2 px-3 py-1 bg-emerald-700 text-white rounded text-xs hover:bg-emerald-800 cursor-pointer"
                      >
                        + Add Customer
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              filteredCustomers.map((cust, idx) => {
                const linkedCount = customerOrderCounts[cust.customerName.trim().toLowerCase()] || 0;
                return (
                  <tr
                    key={cust.id}
                    className="hover:bg-emerald-50/50 transition-colors group cursor-default"
                    style={{ height: '10mm', maxHeight: '10mm' }}
                  >
                    {/* Index */}
                    <td className="px-2 text-center font-mono text-[11px] text-slate-400 border-r border-slate-200 bg-slate-50/50">
                      {idx + 1}
                    </td>

                    {/* Customer ID */}
                    <td className="px-3 border-r border-slate-200 font-mono text-[11px] font-semibold text-emerald-800 whitespace-nowrap">
                      {cust.id}
                    </td>

                    {/* Customer Name */}
                    <td className="px-3 border-r border-slate-200 font-semibold text-slate-900 truncate">
                      <div className="flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{cust.customerName}</span>
                      </div>
                    </td>

                    {/* Customer GST No */}
                    <td className="px-3 border-r border-slate-200 font-mono text-[11px] text-slate-800 whitespace-nowrap">
                      {cust.customerGstNo ? (
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-semibold text-slate-800">{cust.customerGstNo}</span>
                          <button
                            type="button"
                            onClick={() => handleCopy(cust.customerGstNo, `gst-${cust.id}`)}
                            className="p-1 text-slate-400 hover:text-slate-700 opacity-0 group-hover:opacity-100 transition cursor-pointer"
                            title="Copy GST Number"
                          >
                            {copiedId === `gst-${cust.id}` ? (
                              <Check className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic text-[11px]">— Not Specified —</span>
                      )}
                    </td>

                    {/* Contact Person */}
                    <td className="px-3 border-r border-slate-200 text-slate-700 truncate">
                      {cust.contactPerson ? (
                        <div className="flex items-center gap-1.5">
                          <User className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="truncate">{cust.contactPerson}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic text-[11px]">—</span>
                      )}
                    </td>

                    {/* Contact Number */}
                    <td className="px-3 border-r border-slate-200 font-mono text-[11px] text-slate-700 whitespace-nowrap">
                      {cust.contactNumber ? (
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1">
                            <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                            <span>{cust.contactNumber}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy(cust.contactNumber, `ph-${cust.id}`)}
                            className="p-1 text-slate-400 hover:text-slate-700 opacity-0 group-hover:opacity-100 transition cursor-pointer"
                            title="Copy Contact Number"
                          >
                            {copiedId === `ph-${cust.id}` ? (
                              <Check className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic text-[11px]">—</span>
                      )}
                    </td>

                    {/* Linked Orders */}
                    <td className="px-3 border-r border-slate-200 text-center whitespace-nowrap">
                      {linkedCount > 0 ? (
                        <button
                          type="button"
                          onClick={() => onFilterByCustomerInTracker(cust.customerName)}
                          className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded border border-blue-200 text-[11px] font-semibold transition cursor-pointer"
                          title={`View ${linkedCount} supply record(s) for ${cust.customerName}`}
                        >
                          <Layers className="w-3 h-3" />
                          <span>{linkedCount} Orders</span>
                          <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                        </button>
                      ) : (
                        <span className="text-slate-400 text-[11px]">0 Orders</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-3 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          id={`btn-edit-cust-${cust.id}`}
                          onClick={() => onEditCustomer(cust)}
                          className="px-2 py-1 rounded text-slate-600 hover:text-emerald-800 hover:bg-emerald-50 border border-transparent hover:border-emerald-200 transition cursor-pointer flex items-center gap-1 text-[11px] font-medium"
                          title={`Edit ${cust.customerName}`}
                        >
                          <Edit2 className="w-3 h-3 text-emerald-600" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          id={`btn-delete-cust-${cust.id}`}
                          onClick={() => onDeleteCustomerClick(cust)}
                          className="px-2 py-1 rounded text-rose-600 hover:text-rose-800 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition cursor-pointer flex items-center gap-1 text-[11px] font-medium"
                          title={`Delete ${cust.customerName} (Password Authorization Required)`}
                        >
                          <Trash2 className="w-3 h-3 text-rose-600" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Grid Footer Bar */}
      <div className="bg-slate-100 border-t border-slate-200 px-4 py-2 flex items-center justify-between text-[11px] text-slate-600">
        <div>
          Showing <strong>{filteredCustomers.length}</strong> of <strong>{customers.length}</strong> registered customer(s)
        </div>
        <div className="text-slate-500">
          Customer Name in Supply Logistics entries is derived directly from this table.
        </div>
      </div>
    </div>
  );
};
