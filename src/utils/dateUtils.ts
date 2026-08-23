const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Formats an ISO date string (YYYY-MM-DD or full ISO) into "dd-mmm-yyyy" (e.g., 23-Aug-2026)
 */
export function formatDate(dateInput?: string | null): string {
  if (!dateInput) return '-';
  
  try {
    // Handle 'YYYY-MM-DD' without timezone skewing
    const parts = dateInput.split('T')[0].split('-');
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      
      if (!isNaN(year) && !isNaN(month) && !isNaN(day) && month >= 0 && month < 12) {
        const dd = String(day).padStart(2, '0');
        const mmm = MONTH_NAMES[month];
        return `${dd}-${mmm}-${year}`;
      }
    }

    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return '-';
    
    const dd = String(d.getDate()).padStart(2, '0');
    const mmm = MONTH_NAMES[d.getMonth()];
    const yyyy = d.getFullYear();
    return `${dd}-${mmm}-${yyyy}`;
  } catch {
    return '-';
  }
}

/**
 * Returns today's date formatted as YYYY-MM-DD for standard HTML date input values
 */
export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Format currency with locale formatting
 */
export function formatCurrency(amount?: number | null): string {
  if (amount === undefined || amount === null || isNaN(amount)) return '-';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format numeric quantity
 */
export function formatQty(qty?: number | null): string {
  if (qty === undefined || qty === null || isNaN(qty)) return '-';
  return new Intl.NumberFormat('en-IN').format(qty);
}
