// Magic values extracted as constants
const VIP_CUSTOMER = 'vip';
const VIP_DISCOUNT = 0.2;
const DISCOUNT_THRESHOLD = 100;
const THRESHOLD_DISCOUNT = 0.1;
const INVOICE_SEPARATOR = '-';

/**
 * Calculates a discount based on the total amount and customer type.
 *
 * @param {number} total - The total amount (must be a non‑negative number).
 * @param {string} customerType - The type of customer (e.g., "vip").
 * @returns {number} The discount amount to be applied.
 * @throws {TypeError} If the input types are invalid or total is negative.
 */
export function calculateDiscount(total, customerType) {
  if (typeof total !== 'number' || Number.isNaN(total)) {
    throw new TypeError('total must be a valid number');
  }
  if (total < 0) {
    throw new TypeError('total cannot be negative');
  }
  if (typeof customerType !== 'string') {
    throw new TypeError('customerType must be a string');
  }

  if (customerType === VIP_CUSTOMER) {
    return total * VIP_DISCOUNT;
  }

  if (total > DISCOUNT_THRESHOLD) {
    return total * THRESHOLD_DISCOUNT;
  }

  return 0;
}

/**
 * Builds an invoice number from a prefix and an identifier.
 *
 * @param {string} prefix - The invoice prefix (e.g., "INV").
 * @param {string|number} id - The identifier to append.
 * @returns {string} The formatted invoice number.
 * @throws {TypeError} If the inputs are not strings (or id is not a number/string).
 */
export function buildInvoiceNumber(prefix, id) {
  if (typeof prefix !== 'string') {
    throw new TypeError('prefix must be a string');
  }
  if (typeof id !== 'string' && typeof id !== 'number') {
    throw new TypeError('id must be a string or number');
  }

  return `${prefix}${INVOICE_SEPARATOR}${id}`;
}
