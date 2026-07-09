import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { DARK } from "../../tokens";

const CustomInput = ({
  label,
  name,
  type = "text",
  placeholder,
  icon: Icon, // বাম পাশের আইকন (যেমন: Mail, Lock, User)
  register, // react-hook-form এর register ফাংশন
  validation = {}, // ভ্যালিডেশন রুলস (যেমন: required, pattern ইত্যাদি)
  error, // ফিল্ডের এরর মেসেজ দেখানোর জন্য
}) => {
  const [showPw, setShowPw] = useState(false);

  // পাসওয়ার্ড টাইপ হলে সেটাকে ডাইনামিকালি টেক্সট বা পাসওয়ার্ডে রূপান্তর করার জন্য
  const isPassword = type === "password";
  const inputType = isPassword ? (showPw ? "text" : "password") : type;

  return (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label className="text-xs uppercase tracking-wide opacity-60">
          {label}
        </label>
      )}

      <div
        className="flex items-center gap-2 rounded-lg px-3 py-2 transition-all"
        style={{
          background: DARK.surfaceAlt,
          border: error ? `1px solid #ef4444` : `1px solid ${DARK.border}`, // এরর থাকলে বর্ডার লাল হবে
        }}
      >
        {/* যদি বাম পাশের আইকন পাস করা হয় তবে তা রেন্ডার হবে */}
        {Icon && (
          <Icon
            size={15}
            className={`opacity-50 ${error ? "text-red-400" : ""}`}
          />
        )}

        <input
          type={inputType}
          placeholder={placeholder}
          {...register(name, validation)} // react-hook-form এ রেজিস্টার করা হলো
          className="bg-transparent outline-none text-sm w-full f-body text-white placeholder:opacity-40"
          // যদি নাম্বার ইনপুট হয় তবে স্ক্রল বা অ্যারো কী বিহেভিয়ার হ্যান্ডেল করতে পারেন
          onWheel={(e) => type === "number" && e.target.blur()}
        />

        {/* যদি পাসওয়ার্ড টাইপ ইনপুট হয় তবে ডানপাশে চোখের আইকন দেখাবে */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPw((s) => !s)}
            className="opacity-50 hover:opacity-80 transition-opacity"
          >
            {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        )}
      </div>

      {/* এরর মেসেজ ডিসপ্লে */}
      {error && (
        <span className="text-xs text-red-400 mt-0.5">{error.message}</span>
      )}
    </div>
  );
};

export default CustomInput;
