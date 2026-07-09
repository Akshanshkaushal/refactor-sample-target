/**
 * Calculates discount amount based on total and customer type.
 *
 * @param {number} total - The total purchase amount.
 * @param {string} customerType - The type of customer ('vip' or any other string).
 * @returns {number} The discount amount.
 */
export function calculateDiscount(total, customerType) {
  // Input validation
  if (typeof total !== 'number' || Number.isNaN(total)) {
    throw new TypeError('total must be a valid number');
  }
  if (typeof customerType !== 'string') {
    throw new TypeError('customerType must be a string');
  }

  const VIP_CUSTOMER_TYPE = 'vip';
  const DISCOUNT_FOR_VIP = 0.2;
  const DISCOUNT_THRESHOLD = 100;
  const DISCOUNT_FOR_HIGH = 0.1;
  const NO_DISCOUNT = 0;

  if (customerType === VIP_CUSTOMER_TYPE) {
    return total * DISCOUNT_FOR_VIP;
  }

  if (total > DISCOUNT_THRESHOLD) {
    return total * DISCOUNT_FOR_HIGH;
  }

  return NO_DISCOUNT;
}

/**
 * Builds an invoice number by concatenating a prefix and an ID.
 *
 * @param {string} prefix - The prefix for the invoice number.
 * @param {number|string} id - The unique identifier.
 * @returns {string} The formatted invoice number.
 */
export function buildInvoiceNumber(prefix, id) {
  // Input validation
  if (typeof prefix !== 'string') {
    throw new TypeError('prefix must be a string');
  }
  if (id === undefined || id === null) {
    throw new TypeError('id must be provided');
  }

  const ID_SEPARATOR = '-';
  return `${prefix}${ID_SEPARATOR}${id}`;
}
