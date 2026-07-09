// import React from "react";
// import { X } from "lucide-react";
// import { useNavigate } from "react-router";
// export default function TabBar({
//   tabs,
//   activeId,
//   onSelect,
//   onClose,
//   tokens,
//   accentHex,
// }) {
//   const navigate = useNavigate();
//   return (
//     <div
//       className="no-print h-11 flex items-end gap-1 px-3 shrink-0 overflow-x-auto"
//       style={{
//         background: tokens.bg,
//         borderBottom: `1px solid ${tokens.border}`,
//       }}
//     >
//       {tabs.map((tab) => {
//         const active = tab.id === activeId;
//         return (
//           <div
//             key={tab.id}
//             // onClick={() => onSelect(tab.id)}
//             onClick={() => {
//               onSelect(tab.id);
//               navigate(tab.path);
//             }}
//             className="group flex items-center gap-2 px-4 h-9  text-sm cursor-pointer select-none f-body"
//             style={{
//               background: active ? tokens.surface : "transparent",
//               color: active ? tokens.text : tokens.textMuted,
//               borderTop: "2px solid transparent",
//             }}
//           >
//             <span className="whitespace-nowrap">{tab.title}</span>
//             {tabs.length > 1 && (
//               <X
//                 size={13}
//                 className="opacity-50 hover:opacity-100"
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   onClose(tab.id);
//                 }}
//               />
//             )}
//           </div>
//         );
//       })}
//     </div>
//   );
// }

import React from "react";
import { X, Globe } from "lucide-react"; // আইকন না থাকলে Globe দেখানোর জন্য
import { useNavigate } from "react-router";

export default function TabBar({
  tabs,
  activeId,
  onSelect,
  onClose,
  tokens,
  accentHex,
}) {
  const navigate = useNavigate();

  return (
    <>
      {/* Chrome-এর নিখুঁত আউটার কার্ভ (outer radius) তৈরি করার জন্য গ্লোবাল CSS ইনজেক্ট করা হয়েছে */}
      <style>{`
        .chrome-tab {
          position: relative;
          border-top-left-radius: 8px;
          border-top-right-radius: 8px;
        }
        .chrome-tab.active::before,
        .chrome-tab.active::after {
          content: "";
          position: absolute;
          bottom: 0;
          width: 8px;
          height: 8px;
        }
        .chrome-tab.active::before {
          left: -8px;
          border-bottom-right-radius: 8px;
          box-shadow: 4px 4px 0 0 ${tokens.surface};
        }
        .chrome-tab.active::after {
          right: -8px;
          border-bottom-left-radius: 8px;
          box-shadow: -4px 4px 0 0 ${tokens.surface};
        }
      `}</style>

      <div
        className="no-print h-10 flex items-end px-3 shrink-0 overflow-x-auto select-none gap-0"
        style={{
          background: tokens.bg,
          borderBottom: `1px solid ${tokens.border}`,
        }}
      >
        {tabs.map((tab) => {
          const active = tab.id === activeId;

          return (
            <div
              key={tab.id}
              onClick={() => {
                onSelect(tab.id);
                navigate(tab.path);
              }}
              className={`chrome-tab group flex items-center gap-2 px-4 h-[34px] text-xs font-normal cursor-pointer f-body ${
                active ? "active z-10" : "hover:bg-white/5"
              }`}
              style={{
                background: active ? tokens.surface : "transparent",
                color: active ? tokens.text : tokens.textMuted,
                marginLeft: active ? "4px" : "0px",
                marginRight: active ? "4px" : "0px",
              }}
            >
              {/* আইকন (ইমেজের মতো প্রতিটি ট্যাবের শুরুতে) */}
              {tab.icon ? (
                <img
                  src={tab.icon}
                  alt=""
                  className="w-4 h-4 object-contain shrink-0"
                />
              ) : (
                <Globe size={14} className="opacity-60 shrink-0" />
              )}

              {/* ট্যাবের নাম */}
              <span className="whitespace-nowrap max-w-[140px] truncate opacity-90">
                {tab.title}
              </span>

              {/* ক্লোজ বাটন */}
              {tabs.length > 1 && (
                <button
                  className="p-[2px] rounded-full hover:bg-white/10 flex items-center justify-center transition-colors ml-1 opacity-0 group-hover:opacity-100"
                  onClick={(e) => {
                    e.stopPropagation();
                    onClose(tab.id);
                  }}
                >
                  <X size={12} className="opacity-70 hover:opacity-100" />
                </button>
              )}

              {/* ইন-অ্যাক্টিভ ট্যাবের ডানপাশের সেপারেটর লাইন (ইমেজের মতো) */}
              {!active && (
                <div
                  className="absolute right-0 top-[25%] bottom-[25%] w-[1px] opacity-20 group-hover:opacity-0"
                  style={{ backgroundColor: tokens.textMuted }}
                />
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
