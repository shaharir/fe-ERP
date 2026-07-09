// import React from "react";

// // Converts a 0-based index into Excel-style column letters: 0 -> A, 25 -> Z, 26 -> AA ...
// function colLetter(index) {
//   let n = index + 1;
//   let letters = "";
//   while (n > 0) {
//     const rem = (n - 1) % 26;
//     letters = String.fromCharCode(65 + rem) + letters;
//     n = Math.floor((n - 1) / 26);
//   }
//   return letters;
// }

// /**
//  * columns: [{ key, label, align?: 'left' | 'right' }]
//  * rows: [{ ...data }]
//  */
// export default function ExcelTable({ columns, rows }) {
//   return (
//     <div className="w-full overflow-auto rounded-sm border" style={{ borderColor: "#d4d4d4" }}>
//       <table className="w-full border-collapse text-[13px] f-mono" style={{ background: "#ffffff" }}>
//         <thead>
//           {/* Column-letter row, like real spreadsheet software */}
//           <tr>
//             <th
//               className="sticky left-0 z-10 w-10 border text-center font-normal"
//               style={{ background: "#f0f0f0", borderColor: "#d4d4d4", color: "#8a8a8a" }}
//             />
//             {columns.map((col, i) => (
//               <th
//                 key={col.key}
//                 className="border text-center font-normal py-1"
//                 style={{ background: "#f0f0f0", borderColor: "#d4d4d4", color: "#8a8a8a" }}
//               >
//                 {colLetter(i)}
//               </th>
//             ))}
//           </tr>
//           {/* Actual header labels, row 1 */}
//           <tr>
//             <th
//               className="sticky left-0 z-10 w-10 border text-center font-normal"
//               style={{ background: "#f0f0f0", borderColor: "#d4d4d4", color: "#8a8a8a" }}
//             >
//               1
//             </th>
//             {columns.map((col) => (
//               <th
//                 key={col.key}
//                 className="border px-3 py-1.5 font-semibold text-left whitespace-nowrap"
//                 style={{ background: "#f0f0f0", borderColor: "#d4d4d4", color: "#1a1a1a" }}
//               >
//                 {col.label}
//               </th>
//             ))}
//           </tr>
//         </thead>
//         <tbody>
//           {rows.map((row, rIdx) => (
//             <tr key={rIdx} style={{ background: rIdx % 2 === 0 ? "#ffffff" : "#f7f8fa" }} className="hover:bg-[#eaf2fb]">
//               <td
//                 className="sticky left-0 z-10 w-10 border text-center"
//                 style={{ background: "#f0f0f0", borderColor: "#d4d4d4", color: "#8a8a8a" }}
//               >
//                 {rIdx + 2}
//               </td>
//               {columns.map((col) => (
//                 <td
//                   key={col.key}
//                   className="border px-3 py-1.5 whitespace-nowrap"
//                   style={{
//                     borderColor: "#d4d4d4",
//                     color: "#1a1a1a",
//                     textAlign: col.align === "right" ? "right" : "left",
//                   }}
//                 >
//                   {row[col.key]}
//                 </td>
//               ))}
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

import React, { useState, useMemo } from "react";

/**
 * Props:
 * - columns: [{ key: 'id', label: 'ID', align: 'left' }]
 * - rows: [{ id: 1, name: 'John' }]
 */
export default function MinimalDarkTable({ columns, rows = [] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("");

  // ১. সার্চ এবং ফিল্টার লজিক
  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      // সার্চ ফিল্টারিং
      const matchesSearch = columns.some((col) => {
        const value = row[col.key];
        return String(value ?? "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
      });

      // ডার্ক ড্রপডাউন ফিল্টারিং (১ম কলামের ডেটা দিয়ে ফিল্টার)
      const firstColKey = columns[0]?.key;
      const matchesFilter = selectedFilter
        ? String(row[firstColKey] ?? "") === selectedFilter
        : true;

      return matchesSearch && matchesFilter;
    });
  }, [rows, columns, searchTerm, selectedFilter]);

  // ২. CSV ডাউনলোড লজিক
  const downloadCSV = () => {
    if (filteredRows.length === 0) return;

    const headers = columns.map((col) => col.label).join(",");
    const body = filteredRows
      .map((row) => columns.map((col) => `"${row[col.key] ?? ""}"`).join(","))
      .join("\n");

    const csvContent = `data:text/csv;charset=utf-8,${headers}\n${body}`;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "table_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ইউনিক ফিল্টার অপশন তৈরি
  const filterOptions = useMemo(() => {
    if (!columns[0]) return [];
    const key = columns[0].key;
    return [...new Set(rows.map((row) => String(row[key] ?? "")))];
  }, [rows, columns]);

  return (
    <div className="w-full font-sans text-sm bg-[#121212] text-[#e0e0e0] p-4 rounded-lg">
      {/* কন্ট্রোল বার (ডার্ক থিম ইনপুট ও বাটন) */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          {/* ডার্ক সার্চ ইনপুট */}
          <input
            type="text"
            placeholder="Search here..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-1.5 bg-[#1e1e1e] border border-[#2d2d2d] text-[#e0e0e0] rounded focus:outline-none focus:border-[#444444] placeholder:text-gray-500 w-64"
          />

          {/* ডার্ক ফিল্টার ড্রপডাউন */}
          {filterOptions.length > 0 && (
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="px-3 py-1.5 bg-[#1e1e1e] border border-[#2d2d2d] text-[#a0a0a0] rounded focus:outline-none focus:border-[#444444]"
            >
              <option value="">All ({columns[0].label})</option>
              {filterOptions.map((opt) => (
                <option
                  key={opt}
                  value={opt}
                  className="bg-[#1e1e1e] text-[#e0e0e0]"
                >
                  {opt}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* ডার্ক ডাউনলোড বাটন */}
        <button
          onClick={downloadCSV}
          className="px-4 py-1.5 bg-[#ffffff] text-[#121212] text-xs font-semibold rounded hover:bg-[#e0e0e0] transition-colors"
        >
          Download CSV
        </button>
      </div>

      {/* ডার্ক টেবিল (ফ্ল্যাট/বর্ডারহীন ডিজাইন) */}
      <div className="w-full overflow-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#2d2d2d]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="py-3 px-4 font-medium text-[#888888] text-xs uppercase tracking-wider"
                  style={{
                    textAlign: col.align === "right" ? "right" : "left",
                  }}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1f1f1f]">
            {filteredRows.length > 0 ? (
              filteredRows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-[#1a1a1a] transition-colors">
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className="py-3 px-4 whitespace-nowrap text-[#e0e0e0]"
                      style={{
                        textAlign: col.align === "right" ? "right" : "left",
                      }}
                    >
                      {row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="py-8 text-center text-[#555555]"
                >
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
