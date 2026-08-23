import React, { useState, useEffect } from 'react';
import { Customer } from '../types';
import { Building2, Check, X, AlertCircle, Phone, User, ReceiptText, Trash2 } from 'lucide-react';

interface CustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: Customer | null;
  onSaveCustomer: (data: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>, customerId?: string) => void;
  onDeleteCustomer?: (customer: Customer) => void;
}

export const CustomerModal: React.FC<CustomerModalProps> = ({
  isOpen,
  onClose,
  customer,
  onSaveCustomer,
  onDeleteCustomer,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerGstNo, setCustomerGstNo] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setValidationError(null);
      if (customer) {
        setCustomerName(customer.customerName || '');
        setCustomerGstNo(customer.customerGstNo || '');
        setContactPerson(customer.contactPerson || '');
        setContactNumber(customer.contactNumber || '');
      } else {
        setCustomerName('');
        setCustomerGstNo('');
        setContactPerson('');
        setContactNumber('');
      }
    }
  }, [isOpen, customer]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!customerName.trim()) {
      setValidationError('Customer Name is required');
      return;
    }

    onSaveCustomer(
      {
        customerName: customerName.trim(),
        customerGstNo: customerGstNo.trim().toUpperCase(),
        contactPerson: contactPerson.trim(),
        contactNumber: contactNumber.trim(),
      },
      customer?.id
    );

    onClose();
  };

  return (
    <div
      id="modal-customer"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-2xl border border-slate-300 w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#107c41] text-white px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-emerald-800 flex items-center justify-center border border-emerald-500">
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-semibold tracking-wide">
                {customer ? `Edit Customer (${customer.id})` : 'New Customer Entry'}
              </h2>
              <p className="text-[11px] text-emerald-100">
                Customer Master Database Record
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-white/80 hover:text-white hover:bg-emerald-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {validationError && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{validationError}</span>
            </div>
          )}

          <div className="space-y-3.5 text-xs">
            {/* Customer Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-slate-500" />
                Customer Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="input-customer-name"
                type="text"
                required
                autoFocus
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Tata Steel Ltd"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {/* Customer GST No */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <ReceiptText className="w-3.5 h-3.5 text-slate-500" />
                Customer GST No
              </label>
              <input
                id="input-customer-gst"
                type="text"
                value={customerGstNo}
                onChange={(e) => setCustomerGstNo(e.target.value)}
                placeholder="e.g. 20AAACT2727Q1ZT (15 alphanumeric characters)"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none font-mono uppercase"
              />
              <p className="text-[10px] text-slate-400 mt-1">15-digit Goods and Services Tax Identification Number</p>
            </div>

            {/* Contact Person */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-slate-500" />
                Contact Person
              </label>
              <input
                id="input-customer-contact-person"
                type="text"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                placeholder="e.g. Rajesh Sharma (Logistics Manager)"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {/* Contact Number */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-slate-500" />
                Contact Number
              </label>
              <input
                id="input-customer-contact-phone"
                type="text"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                placeholder="e.g. +91 98230 44120 / 022-22865500"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none font-mono"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
            <div>
              {customer && onDeleteCustomer && (
                <button
                  type="button"
                  id="btn-modal-delete-customer"
                  onClick={() => {
                    onClose();
                    onDeleteCustomer(customer);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded transition cursor-pointer border border-rose-200"
                  title={`Delete ${customer.customerName} with Password Authorization`}
                >
                  <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                  <span>Delete Customer</span>
                </button>
              )}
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
                id="btn-save-customer"
                className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium text-white bg-[#107c41] hover:bg-[#0e6b37] active:scale-98 rounded transition shadow-xs cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{customer ? 'Update Customer' : 'Save Customer Immediately'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
