export function calculateDiscount(total, customerType) {
  if (customerType === "vip") {
    return total * 0.2;
  }

  if (total > 100) {
    return total * 0.1;
  }

  return 0;
}

export function buildInvoiceNumber(prefix, id) {
  return prefix + "-" + id;
}
