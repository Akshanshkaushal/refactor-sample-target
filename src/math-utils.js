const DISCOUNT_VIP = 0.2;
const DISCOUNT_HIGH_VALUE = 0.1;
const INVOICE_PREFIX_SEPARATOR = '-';

/**
 * Calculates discount based on customer type and total amount.
 * @param {number} total - Total amount.
 * @param {string} customerType - Customer type.
 * @returns {number} Discount amount.
 */
export function calculateDiscount(total, customerType) {
  if (customerType === "vip") {
    return total * DISCOUNT_VIP;
  }

  if (total > 100) {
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
  return `${prefix}${INVOICE_PREFIX_SEPARATOR}${id}`;
}
