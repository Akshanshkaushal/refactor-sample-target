const DISCOUNT_VIP = 0.2;
const DISCOUNT_THRESHOLD = 100;
const DISCOUNT_HIGH_VALUE = 0.1;
const INVOICE_PREFIX_SEPARATOR = '-';

/**
 * Calculates discount based on customer type and total amount.
 * @param {number} total - Total amount.
 * @param {string} customerType - Customer type.
 * @returns {number} Discount amount.
 */
export function calculateDiscount(total, customerType) {
  if (typeof total !== "number" || Number.isNaN(total)) {
    throw new TypeError("total must be a valid number");
  }
  if (typeof customerType !== "string") {
    throw new TypeError("customerType must be a string");
  }

  if (customerType === "vip") {
    return total * DISCOUNT_VIP;
  }

  if (total > DISCOUNT_THRESHOLD) {
    return total * DISCOUNT_HIGH_VALUE;
  }

  return 0;
}

/**
 * Builds an invoice number with a prefix and ID.
 * @param {string} prefix - Invoice prefix.
 * @param {string} id - Invoice ID.
 * @returns {string} Invoice number.
 */
export function buildInvoiceNumber(prefix, id) {
  if (typeof prefix !== "string") {
    throw new TypeError("prefix must be a string");
  }
  if (id === undefined || id === null) {
    throw new TypeError("id must be provided");
  }

  return `${prefix}${INVOICE_PREFIX_SEPARATOR}${id}`;
}
