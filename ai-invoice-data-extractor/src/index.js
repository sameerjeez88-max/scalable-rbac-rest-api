// AI Invoice Data Extractor — core logic
function invoiceOk(subtotal,tax,total) {
  return Math.abs(subtotal+tax-total)<0.01;
}
module.exports = { invoiceOk };
