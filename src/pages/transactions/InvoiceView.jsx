import React, { useMemo, useState } from "react";
import { useOutletContext, useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, Printer, Palette } from "lucide-react";
import { SALES_INVOICES } from "../../data/mockData";
import { getTemplates, getDefaultTemplateId } from "../../features/invoiceDesigner/templateStore";
import InvoiceRenderer from "../../features/invoiceDesigner/InvoiceRenderer";
import { fieldValues, invoiceItemRows } from "../../features/invoiceDesigner/invoiceData";

export default function InvoiceView() {
  const { tokens, accentHex } = useOutletContext();
  const navigate = useNavigate();
  const { id } = useParams();
  const templates = getTemplates();
  const invoice = SALES_INVOICES.find((i) => i.id === id) || SALES_INVOICES[0];

  const [templateId, setTemplateId] = useState(invoice.templateId || getDefaultTemplateId());
  const template = templates.find((t) => t.id === templateId) || templates[0];

  const values = useMemo(() => fieldValues(invoice), [invoice]);
  const items = useMemo(() => invoiceItemRows(invoice), [invoice]);

  return (
    <div className="space-y-4">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm"
          style={{ background: tokens.surfaceAlt, border: `1px solid ${tokens.border}`, color: tokens.text }}
        >
          <ArrowLeft size={15} /> Back
        </button>

        <div className="flex items-center gap-2">
          <Palette size={15} style={{ color: tokens.textMuted }} />
          <select
            value={template?.id}
            onChange={(e) => setTemplateId(e.target.value)}
            className="px-3 py-2 rounded-lg text-sm outline-none"
            style={{ background: tokens.surfaceAlt, border: `1px solid ${tokens.border}`, color: tokens.text }}
          >
            {templates.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
          <Link
            to="/settings/invoice-designer"
            className="px-3 py-2 rounded-lg text-sm"
            style={{ background: tokens.surfaceAlt, border: `1px solid ${tokens.border}`, color: tokens.text }}
          >
            Design new
          </Link>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold"
            style={{ background: accentHex, color: "#14181D" }}
          >
            <Printer size={15} /> Print
          </button>
        </div>
      </div>

      <div className="no-print rounded-2xl overflow-auto p-4" style={{ background: tokens.surfaceAlt, border: `1px solid ${tokens.border}` }}>
        <InvoiceRenderer template={template} values={values} items={items} scale={0.85} />
      </div>

      {/* Actual print target, full scale, hidden until printing */}
      <div className="print-area">
        <InvoiceRenderer template={template} values={values} items={items} scale={1} />
      </div>
    </div>
  );
}
