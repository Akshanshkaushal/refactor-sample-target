// Magic values extracted as constants
const VIP_CUSTOMER_TYPE = "vip";
const DISCOUNT_VIP = 0.2;
const DISCOUNT_STANDARD = 0.1;
const DISCOUNT_THRESHOLD = 100;
const NO_DISCOUNT = 0;
const INVOICE_SEPARATOR = "-";

/**
 * Calculates the discount amount based on the total and customer type.
 *
 * @param {number} total - The total amount (must be a non‑negative number).
 * @param {string} customerType - The type of customer (e.g., "vip").
 * @returns {number} The discount amount.
 * @throws {TypeError} If `total` or `customerType` are of invalid type/value.
 */
export function calculateDiscount(total, customerType) {
  if (typeof total !== "number" || isNaN(total) || total < 0) {
    throw new TypeError("total must be a non‑negative number");
  }
  if (typeof customerType !== "string") {
    throw new TypeError("customerType must be a string");
  }

  if (customerType === VIP_CUSTOMER_TYPE) {
    return total * DISCOUNT_VIP;
  }

  if (total > DISCOUNT_THRESHOLD) {
    return total * DISCOUNT_STANDARD;
  }

  return NO_DISCOUNT;
}

/**
 * Builds an invoice number from a prefix and identifier.
 *
 * @param {string} prefix - The invoice prefix.
 * @param {(string|number)} id - The identifier to append.
 * @returns {string} The formatted invoice number.
 * @throws {TypeError} If `prefix` or `id` are of invalid type.
 */
export function buildInvoiceNumber(prefix, id) {
  if (typeof prefix !== "string") {
    throw new TypeError("prefix must be a string");
  }
  if (typeof id !== "string" && typeof id !== "number") {
    throw new TypeError("id must be a string or number");
  }

  return `${prefix}${INVOICE_SEPARATOR}${id}`;
}
