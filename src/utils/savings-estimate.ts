/**
 * The one savings estimate used by the homepage field and the calculator page.
 * Percentages are a share of the TOTAL electricity bill: cooling is typically
 * 40–55% of a facility's electricity and we save about 10–35% of the cooling
 * load, so savings land at roughly 8–18% of the bill. Always show the range.
 */
export const SAVINGS_LOW = 0.08;
export const SAVINGS_HIGH = 0.18;

export interface SavingsEstimate {
  monthly: number;
  /** THB per year. */
  low: number;
  high: number;
}

export const parseBill = (text: string): number =>
  Number(text.replace(/[^0-9.]/g, '')) || 0;

/** "1200000" -> "1,200,000", so long bills stay readable while typing. */
export const formatBillInput = (text: string): string => {
  const digits = text.replace(/[^0-9]/g, '').slice(0, 11);
  return digits ? Number(digits).toLocaleString('en-US') : '';
};

export const formatThb = (value: number): string =>
  '฿' + Math.round(value).toLocaleString('en-US');

export const estimateSavings = (monthly: number): SavingsEstimate | null =>
  monthly > 0
    ? {
        monthly,
        low: monthly * 12 * SAVINGS_LOW,
        high: monthly * 12 * SAVINGS_HIGH,
      }
    : null;
