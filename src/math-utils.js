// Magic values extracted as constants
const CUSTOMER_TYPE_VIP = "vip";
const DISCOUNT_RATE_VIP = 0.2;
const DISCOUNT_RATE_STANDARD = 0.1;
const DISCOUNT_THRESHOLD = 100;
const INVOICE_SEPARATOR = "-";

/**
 * Calculates the discount amount based on the total and customer type.
 *
 * @param {number} total - The total amount (must be a non‑negative number).
 * @param {string} customerType - The type of customer (e.g., "vip").
 * @returns {number} The discount amount.
 * @throws {TypeError} If the arguments are of incorrect type or invalid values.
 */
export function calculateDiscount(total, customerType) {
  if (typeof total !== "number" || isNaN(total) || total < 0) {
    throw new TypeError("total must be a non‑negative number");
  }
  if (typeof customerType !== "string") {
    throw new TypeError("customerType must be a string");
  }

  if (customerType === CUSTOMER_TYPE_VIP) {
    return total * DISCOUNT_RATE_VIP;
  }

  if (total > DISCOUNT_THRESHOLD) {
    return total * DISCOUNT_RATE_STANDARD;
  }

  return 0;
}

/**
 * Builds an invoice number from a prefix and an identifier.
 *
 * @param {string} prefix - The invoice prefix (must be a non‑empty string).
 * @param {(string|number)} id - The identifier (must be a string or number).
 * @returns {string} The formatted invoice number.
 * @throws {TypeError} If the arguments are of incorrect type.
 */
export function buildInvoiceNumber(prefix, id) {
  if (typeof prefix !== "string" || prefix.length === 0) {
    throw new TypeError("prefix must be a non‑empty string");
  }
  if (typeof id !== "string" && typeof id !== "number") {
    throw new TypeError("id must be a string or number");
  }

  return `${prefix}${INVOICE_SEPARATOR}${id}`;
}
