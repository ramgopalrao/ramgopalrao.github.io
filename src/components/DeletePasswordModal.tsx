import React, { useState, useEffect } from 'react';
import { SupplyRecord, Customer } from '../types';
import { verifyAdminPassword, getAdminPassword } from '../utils/storage';
import { ShieldAlert, Eye, EyeOff, AlertCircle, Trash2, X, Lock, Building2, Layers } from 'lucide-react';

interface DeletePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: SupplyRecord | null;
  customer?: Customer | null;
  onConfirmDelete: (id: string, type: 'record' | 'customer') => void;
}

export const DeletePasswordModal: React.FC<DeletePasswordModalProps> = ({
  isOpen,
  onClose,
  record,
  customer,
  onConfirmDelete,
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const targetType = customer ? 'customer' : 'record';

  useEffect(() => {
    if (isOpen) {
      setPassword('');
      setErrorMessage(null);
      setShowPassword(false);
      setIsSubmitting(false);
    }
  }, [isOpen, record, customer]);

  if (!isOpen || (!record && !customer)) return null;

  const currentPass = getAdminPassword();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!password) {
      setErrorMessage('Please enter the administrator authorization password.');
      return;
    }

    setIsSubmitting(true);

    const isValid = verifyAdminPassword(password);
    if (!isValid) {
      setIsSubmitting(false);
      setErrorMessage('Incorrect password. Please enter the valid authorization password.');
      return;
    }

    // Password is valid - proceed with immediate deletion
    const targetId = customer ? customer.id : record!.id;
    onConfirmDelete(targetId, targetType);
    onClose();
  };

  const handleUseDefaultPassword = () => {
    setPassword(currentPass);
    setErrorMessage(null);
  };

  return (
    <div
      id="modal-delete-password"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-2xl border border-rose-200 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-rose-600 text-white px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-rose-700/80 flex items-center justify-center border border-rose-400/50">
              <ShieldAlert className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-semibold tracking-wide">
                Delete {customer ? 'Customer' : 'Supply Record'} Authorization
              </h2>
              <p className="text-[11px] text-rose-100">Password required for permanent deletion</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-white/80 hover:text-white hover:bg-rose-700 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Target Info Box */}
          <div className="p-3 bg-rose-50/70 border border-rose-200 rounded-md text-xs text-slate-800 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-rose-800 uppercase tracking-wider flex items-center gap-1">
                {customer ? <Building2 className="w-3.5 h-3.5" /> : <Layers className="w-3.5 h-3.5" />}
                Target {customer ? 'Customer' : 'Record'}
              </span>
              <span className="font-mono font-bold px-2 py-0.5 bg-rose-100 text-rose-900 rounded border border-rose-300 text-xs">
                {customer ? customer.id : record?.id}
              </span>
            </div>

            {customer ? (
              <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                <div className="col-span-2">
                  <span className="text-slate-400 block text-[10px]">Customer Name</span>
                  <span className="font-semibold text-slate-900 text-xs">{customer.customerName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">GST No</span>
                  <span className="font-mono font-medium text-slate-800">{customer.customerGstNo || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Contact Person</span>
                  <span className="font-medium text-slate-800 truncate block">{customer.contactPerson || 'N/A'}</span>
                </div>
              </div>
            ) : record ? (
              <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                <div>
                  <span className="text-slate-400 block text-[10px]">Customer</span>
                  <span className="font-medium text-slate-900 truncate block">{record.customerName || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">PO Number</span>
                  <span className="font-mono font-medium text-slate-900">{record.poNumber || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Item</span>
                  <span className="font-medium text-slate-800 truncate block">{record.itemName || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Status</span>
                  <span className="font-medium text-emerald-800">
                    {record.currentPhase === 5 ? '5/5 Completed' : `Phase ${record.currentPhase}/5`}
                  </span>
                </div>
              </div>
            ) : null}

            <p className="text-[11px] text-rose-700 font-medium pt-1 border-t border-rose-200/80">
              ⚠️ Warning: This will permanently remove this item from the database.
            </p>
          </div>

          {/* Error message */}
          {errorMessage && (
            <div className="p-3 bg-rose-100 border border-rose-300 text-rose-900 text-xs rounded-md flex items-center gap-2 animate-in shake duration-150">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Password Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-slate-500" />
                Enter Authorization Password <span className="text-rose-500">*</span>
              </span>
              <button
                type="button"
                onClick={handleUseDefaultPassword}
                className="text-[10px] text-blue-600 hover:text-blue-800 underline cursor-pointer font-normal"
                title="Fill default authorization password"
              >
                Auto-fill default ({currentPass})
              </button>
            </label>
            <div className="relative">
              <input
                id="input-delete-password"
                type={showPassword ? 'text' : 'password'}
                autoFocus
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="Enter password to confirm delete"
                className="w-full pl-3 pr-10 py-2 text-xs border border-slate-300 rounded focus:ring-2 focus:ring-rose-500 focus:border-rose-500 focus:outline-none font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[10px] text-slate-500 mt-1 flex items-center justify-between">
              <span>Default authorization password: <strong className="font-mono text-slate-700">{currentPass}</strong></span>
            </p>
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition cursor-pointer border border-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              id="btn-confirm-delete"
              disabled={isSubmitting}
              className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium text-white bg-rose-600 hover:bg-rose-700 active:scale-98 rounded transition shadow-xs cursor-pointer disabled:opacity-50"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Verify & Delete {customer ? 'Customer' : 'Record'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
