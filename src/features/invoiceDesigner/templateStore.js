// Invoice template persistence layer.
// Templates are plain JSON stored in localStorage so they survive reloads
// and can be exported/imported easily later.

const LS_TEMPLATES_KEY = "forgedesk_invoice_templates_v1";
const LS_DEFAULT_KEY = "forgedesk_invoice_default_template_v1";

export const PAGE_W = 794; // A4 @ 96dpi
export const PAGE_H = 1123;

// Dynamic fields the user can drop onto the canvas.
export const FIELD_DEFS = [
  { key: "company_name", label: "Company Name", sample: "RICE SHOP ERP" },
  { key: "company_phone", label: "Company Phone", sample: "01869-000004" },
  { key: "company_address", label: "Company Address", sample: "Dhaka, Bangladesh-1349" },
  { key: "invoice_no", label: "Invoice No.", sample: "SINV-1201" },
  { key: "invoice_date", label: "Invoice Date", sample: "2026-07-06" },
  { key: "customer_name", label: "Customer Name", sample: "Rafiq Traders" },
  { key: "customer_phone", label: "Customer Phone", sample: "01711-000111" },
  { key: "customer_address", label: "Customer Address", sample: "Mirpur, Dhaka" },
  { key: "invoice_type", label: "Invoice Type", sample: "Credit Sale" },
  { key: "subtotal", label: "Subtotal", sample: "31,600" },
  { key: "discount", label: "Discount", sample: "500" },
  { key: "shipping", label: "Shipping Cost", sample: "300" },
  { key: "grand_total", label: "Grand Total", sample: "31,400" },
  { key: "paid", label: "Paid Amount", sample: "20,000" },
  { key: "due", label: "Due Amount", sample: "11,400" },
];

export const ITEM_COLUMN_OPTIONS = [
  { key: "sl", label: "SL" },
  { key: "name", label: "Item Name" },
  { key: "qty", label: "Qty" },
  { key: "price", label: "Unit Price" },
  { key: "total", label: "Total" },
];

function uid(prefix = "el") {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

export function blankElement(type) {
  const base = {
    id: uid(type),
    type,
    x: 40,
    y: 40,
    w: 200,
    h: 40,
    z: 1,
  };
  switch (type) {
    case "text":
      return { ...base, content: "নতুন টেক্সট", fontSize: 14, fontWeight: 400, color: "#111111", align: "left" };
    case "field":
      return { ...base, field: "invoice_no", fontSize: 14, fontWeight: 600, color: "#111111", align: "left", prefix: "" };
    case "table":
      return {
        ...base,
        w: 700,
        h: 220,
        columns: ["sl", "name", "qty", "price", "total"],
        headerBg: "#1f6f5c",
        headerColor: "#ffffff",
        fontSize: 12,
      };
    case "image":
      return { ...base, w: 100, h: 100, src: "" };
    case "line":
      return { ...base, w: 700, h: 2, color: "#333333" };
    case "rect":
      return { ...base, w: 300, h: 100, bg: "#f3f5f7", border: "#dee3e8", radius: 8 };
    default:
      return base;
  }
}

export function starterTemplate(name = "Classic Template") {
  return {
    id: uid("tpl"),
    name,
    createdAt: Date.now(),
    elements: [
      { ...blankElement("text"), id: uid("el"), x: 40, y: 32, w: 340, h: 34, content: "{{company_name}}", fontSize: 22, fontWeight: 700, color: "#1f6f5c" },
      { ...blankElement("field"), id: uid("el"), x: 40, y: 70, w: 340, h: 20, field: "company_address", fontSize: 12, fontWeight: 400, color: "#555555" },
      { ...blankElement("field"), id: uid("el"), x: 40, y: 92, w: 340, h: 20, field: "company_phone", fontSize: 12, fontWeight: 400, color: "#555555", prefix: "Phone: " },
      { ...blankElement("text"), id: uid("el"), x: 520, y: 32, w: 220, h: 30, content: "INVOICE", fontSize: 24, fontWeight: 700, color: "#111111", align: "right" },
      { ...blankElement("field"), id: uid("el"), x: 520, y: 68, w: 220, h: 20, field: "invoice_no", fontSize: 13, fontWeight: 600, color: "#333333", align: "right", prefix: "No: " },
      { ...blankElement("field"), id: uid("el"), x: 520, y: 90, w: 220, h: 20, field: "invoice_date", fontSize: 12, fontWeight: 400, color: "#555555", align: "right", prefix: "Date: " },
      { ...blankElement("line"), id: uid("el"), x: 40, y: 130, w: 714, h: 2, color: "#1f6f5c" },
      { ...blankElement("text"), id: uid("el"), x: 40, y: 145, w: 200, h: 18, content: "Bill To:", fontSize: 12, fontWeight: 700, color: "#1f6f5c" },
      { ...blankElement("field"), id: uid("el"), x: 40, y: 165, w: 300, h: 20, field: "customer_name", fontSize: 14, fontWeight: 600, color: "#111111" },
      { ...blankElement("field"), id: uid("el"), x: 40, y: 187, w: 300, h: 20, field: "customer_address", fontSize: 12, fontWeight: 400, color: "#555555" },
      { ...blankElement("field"), id: uid("el"), x: 40, y: 207, w: 300, h: 20, field: "customer_phone", fontSize: 12, fontWeight: 400, color: "#555555", prefix: "Phone: " },
      { ...blankElement("field"), id: uid("el"), x: 520, y: 165, w: 220, h: 20, field: "invoice_type", fontSize: 12, fontWeight: 600, color: "#333333", align: "right" },
      { ...blankElement("table"), id: uid("el"), x: 40, y: 250, w: 714, h: 240, columns: ["sl", "name", "qty", "price", "total"], headerBg: "#1f6f5c", headerColor: "#ffffff", fontSize: 12 },
      { ...blankElement("field"), id: uid("el"), x: 460, y: 505, w: 294, h: 20, field: "subtotal", fontSize: 12, fontWeight: 400, color: "#333333", align: "right", prefix: "Subtotal: " },
      { ...blankElement("field"), id: uid("el"), x: 460, y: 525, w: 294, h: 20, field: "discount", fontSize: 12, fontWeight: 400, color: "#333333", align: "right", prefix: "Discount: " },
      { ...blankElement("field"), id: uid("el"), x: 460, y: 545, w: 294, h: 20, field: "shipping", fontSize: 12, fontWeight: 400, color: "#333333", align: "right", prefix: "Shipping: " },
      { ...blankElement("line"), id: uid("el"), x: 460, y: 570, w: 294, h: 1, color: "#c9c9c9" },
      { ...blankElement("field"), id: uid("el"), x: 460, y: 578, w: 294, h: 24, field: "grand_total", fontSize: 15, fontWeight: 700, color: "#1f6f5c", align: "right", prefix: "Grand Total: " },
      { ...blankElement("field"), id: uid("el"), x: 460, y: 604, w: 294, h: 20, field: "paid", fontSize: 12, fontWeight: 400, color: "#333333", align: "right", prefix: "Paid: " },
      { ...blankElement("field"), id: uid("el"), x: 460, y: 624, w: 294, h: 20, field: "due", fontSize: 13, fontWeight: 700, color: "#b3261e", align: "right", prefix: "Due: " },
      { ...blankElement("text"), id: uid("el"), x: 40, y: 700, w: 400, h: 40, content: "ধন্যবাদ, আবার আসবেন! (Thank you for your business)", fontSize: 11, fontWeight: 400, color: "#777777" },
    ],
  };
}

export function getTemplates() {
  try {
    const raw = localStorage.getItem(LS_TEMPLATES_KEY);
    if (!raw) {
      const seed = [starterTemplate("Classic Template")];
      localStorage.setItem(LS_TEMPLATES_KEY, JSON.stringify(seed));
      localStorage.setItem(LS_DEFAULT_KEY, seed[0].id);
      return seed;
    }
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveTemplates(templates) {
  localStorage.setItem(LS_TEMPLATES_KEY, JSON.stringify(templates));
}

export function upsertTemplate(tpl) {
  const templates = getTemplates();
  const idx = templates.findIndex((t) => t.id === tpl.id);
  if (idx >= 0) templates[idx] = tpl;
  else templates.push(tpl);
  saveTemplates(templates);
  return templates;
}

export function deleteTemplate(id) {
  const templates = getTemplates().filter((t) => t.id !== id);
  saveTemplates(templates);
  if (getDefaultTemplateId() === id && templates[0]) {
    setDefaultTemplateId(templates[0].id);
  }
  return templates;
}

export function getDefaultTemplateId() {
  return localStorage.getItem(LS_DEFAULT_KEY) || getTemplates()[0]?.id;
}

export function setDefaultTemplateId(id) {
  localStorage.setItem(LS_DEFAULT_KEY, id);
}

export function newTemplateId() {
  return uid("tpl");
}
