export const COMPANY = {
  company_name: "RICE SHOP ERP",
  company_phone: "01869-000004",
  company_address: "Dhaka, Bangladesh-1349",
};

const fmt = (n) => Number(n || 0).toLocaleString("en-BD");

export function computeInvoiceTotals(invoice) {
  const subtotal = (invoice.items || []).reduce((s, it) => s + it.qty * it.price, 0);
  const grand = subtotal - (invoice.discount || 0) + (invoice.shipping || 0);
  const due = grand - (invoice.paid || 0);
  return { subtotal, grand, due };
}

export function fieldValues(invoice) {
  const { subtotal, grand, due } = computeInvoiceTotals(invoice);
  return {
    ...COMPANY,
    invoice_no: invoice.id,
    invoice_date: invoice.date,
    customer_name: invoice.customer,
    customer_phone: invoice.phone,
    customer_address: invoice.address,
    invoice_type: invoice.type,
    subtotal: fmt(subtotal),
    discount: fmt(invoice.discount),
    shipping: fmt(invoice.shipping),
    grand_total: fmt(grand),
    paid: fmt(invoice.paid),
    due: fmt(due),
  };
}

export function invoiceItemRows(invoice) {
  return (invoice.items || []).map((it, i) => ({
    sl: i + 1,
    name: it.name,
    qty: it.qty,
    price: fmt(it.price),
    total: fmt(it.qty * it.price),
  }));
}
