// import React, { useState } from "react";
// import { Factory, User, Mail, Lock, Eye, EyeOff } from "lucide-react";
// import { DARK, SIDE, STATUS_GOOD } from "../../tokens";

// const Login = ({ onAuth, accentHex }) => {
//   const [mode, setMode] = useState("login");
//   const [showPw, setShowPw] = useState(false);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   return (
//     <div
//       className="min-h-screen w-full flex items-center justify-center f-body"
//       style={{ background: DARK.bg, color: DARK.text }}
//     >
//       <div
//         className="w-full max-w-4xl mx-4 grid md:grid-cols-2 rounded-2xl overflow-hidden shadow-2xl"
//         style={{ border: `1px solid ${DARK.border}` }}
//       >
//         {/* Left brand panel */}
//         <div
//           className="hidden md:flex flex-col justify-between p-10"
//           style={{
//             background: `radial-gradient(circle at 20% 15%, ${accentHex}22, transparent 60%), ${SIDE.bg}`,
//           }}
//         >
//           <div>
//             <div className="flex items-center gap-2">
//               <div
//                 className="w-9 h-9 rounded-lg flex items-center justify-center"
//                 style={{ background: accentHex }}
//               >
//                 <Factory size={18} color="#12161B" />
//               </div>
//               <span className="f-display text-lg tracking-wide">FORGEDESK</span>
//             </div>
//             <p className="mt-8 text-sm leading-relaxed opacity-70 max-w-xs">
//               Plant operations, production logs, and reporting — read at a
//               glance, recorded like the ledger on the floor, built for the line.
//             </p>
//           </div>
//           <div className="flex items-center gap-2 text-xs opacity-60">
//             <span
//               className="w-2 h-2 rounded-full animate-pulse"
//               style={{ background: STATUS_GOOD }}
//             />
//             All systems operational
//           </div>
//         </div>

//         {/* Right form panel */}
//         <div
//           className="p-8 sm:p-10 flex flex-col justify-center"
//           style={{ background: DARK.surface }}
//         >
//           <h1 className="f-display text-2xl font-semibold mb-1">
//             {mode === "login" ? "Welcome back" : "Create your account"}
//           </h1>
//           <p className="text-sm opacity-60 mb-6">
//             {mode === "login"
//               ? "Sign in to open the plant dashboard."
//               : "Set up access to production and reports."}
//           </p>

//           <form
//             onSubmit={(e) => {
//               e.preventDefault();
//               onAuth({
//                 name: name || email.split("@")[0] || "Operator",
//                 email,
//               });
//             }}
//             className="space-y-4"
//           >
//             {mode === "signup" && (
//               <div>
//                 <label className="text-xs uppercase tracking-wide opacity-60">
//                   Full name
//                 </label>
//                 <div
//                   className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2"
//                   style={{
//                     background: DARK.surfaceAlt,
//                     border: `1px solid ${DARK.border}`,
//                   }}
//                 >
//                   <User size={15} className="opacity-50" />
//                   <input
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     placeholder="Rafiul Islam"
//                     className="bg-transparent outline-none text-sm w-full f-body"
//                     required
//                   />
//                 </div>
//               </div>
//             )}
//             <div>
//               <label className="text-xs uppercase tracking-wide opacity-60">
//                 Email
//               </label>
//               <div
//                 className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2"
//                 style={{
//                   background: DARK.surfaceAlt,
//                   border: `1px solid ${DARK.border}`,
//                 }}
//               >
//                 <Mail size={15} className="opacity-50" />
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   placeholder="you@company.com"
//                   className="bg-transparent outline-none text-sm w-full f-body"
//                   required
//                 />
//               </div>
//             </div>
//             <div>
//               <label className="text-xs uppercase tracking-wide opacity-60">
//                 Password
//               </label>
//               <div
//                 className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2"
//                 style={{
//                   background: DARK.surfaceAlt,
//                   border: `1px solid ${DARK.border}`,
//                 }}
//               >
//                 <Lock size={15} className="opacity-50" />
//                 <input
//                   type={showPw ? "text" : "password"}
//                   placeholder="••••••••"
//                   className="bg-transparent outline-none text-sm w-full f-body"
//                   required
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPw((s) => !s)}
//                   className="opacity-50"
//                 >
//                   {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
//                 </button>
//               </div>
//             </div>

//             <button
//               type="submit"
//               className="w-full py-2.5 rounded-lg f-display font-semibold text-sm mt-2 transition-transform active:scale-[0.98]"
//               style={{ background: accentHex, color: "#14181D" }}
//             >
//               {mode === "login" ? "Sign in" : "Create account"}
//             </button>
//           </form>

//           <p className="text-xs opacity-60 mt-5 text-center">
//             {mode === "login" ? (
//               <>
//                 No account yet?{" "}
//                 <button
//                   className="underline"
//                   style={{ color: accentHex }}
//                   onClick={() => setMode("signup")}
//                 >
//                   Sign up
//                 </button>
//               </>
//             ) : (
//               <>
//                 Already have access?{" "}
//                 <button
//                   className="underline"
//                   style={{ color: accentHex }}
//                   onClick={() => setMode("login")}
//                 >
//                   Sign in
//                 </button>
//               </>
//             )}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Factory, User, Mail, Lock } from "lucide-react";
import { DARK, SIDE, STATUS_GOOD } from "../../tokens";
import CustomInput from "../custom/CustomInput";
import { useLoginMutation } from "../../pages/redux/auth/auth.service";
import { useNavigate } from "react-router";

const Login = ({ onAuth, accentHex }) => {
  const [mode, setMode] = useState("login");
  const navigate = useNavigate();

  // react-hook-form ইনিশিয়ালাইজেশন
  const { register, handleSubmit, reset } = useForm();
  const [login, { isLoading }] = useLoginMutation();

  // ফর্ম সাবমিট হলে এই ফাংশন এক্সিকিউট হবে এবং ডেটা অন-অথ-এ পাঠাবে
  const onSubmit = async (data) => {
    // try {
    //   //   const res = await login(data).unwrap();
    //   localStorage.setItem("token", "res.token");
    //   navigate("/");
    // } catch (error) {
    //   console.error("Login failed:", error);
    // }
    localStorage.setItem("token", "324826482764876");
    navigate("/");
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    reset(); // মোড স্যুইচ করার সময় ইনপুট ফিল্ডগুলো অটো রিসেট হবে
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center f-body"
      style={{ background: DARK.bg, color: DARK.text }}
    >
      <div
        className="w-full max-w-4xl mx-4 grid md:grid-cols-2 rounded-2xl overflow-hidden shadow-2xl"
        style={{ border: `1px solid ${DARK.border}` }}
      >
        {/* Left brand panel - হুবহু আগের ডিজাইন */}
        <div
          className="hidden md:flex flex-col justify-between p-10"
          style={{
            background: `radial-gradient(circle at 20% 15%, ${accentHex}22, transparent 60%), ${SIDE.bg}`,
          }}
        >
          <div>
            <div className="flex items-center gap-2">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: accentHex }}
              >
                <Factory size={18} color="#12161B" />
              </div>
              <span className="f-display text-lg tracking-wide">FORGEDESK</span>
            </div>
            <p className="mt-8 text-sm leading-relaxed opacity-70 max-w-xs">
              Plant operations, production logs, and reporting — read at a
              glance, recorded like the ledger on the floor, built for the line.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs opacity-60">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: STATUS_GOOD }}
            />
            All systems operational
          </div>
        </div>

        {/* Right form panel - হুবহু আগের ডিজাইন */}
        <div
          className="p-8 sm:p-10 flex flex-col justify-center"
          style={{ background: DARK.surface }}
        >
          <h1 className="f-display text-2xl font-semibold mb-1">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="text-sm opacity-60 mb-6">
            {mode === "login"
              ? "Sign in to open the plant dashboard."
              : "Set up access to production and reports."}
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Full Name Input */}
            {mode === "signup" && (
              <CustomInput
                label="Full name"
                name="name"
                type="text"
                placeholder="Rafiul Islam"
                icon={User}
                register={register}
                validation={{ required: mode === "signup" }}
              />
            )}

            {/* Email Input */}
            <CustomInput
              label="Email"
              name="email"
              type="email"
              placeholder="you@company.com"
              icon={Mail}
              register={register}
              validation={{ required: true }}
            />

            {/* Password Input */}
            <CustomInput
              label="Password"
              name="password"
              type="password"
              placeholder="••••••••"
              icon={Lock}
              register={register}
              validation={{ required: true }}
            />

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg f-display font-semibold text-sm mt-2 transition-transform active:scale-[0.98]"
              style={{ background: accentHex, color: "#14181D" }}
            >
              {mode === "login" ? "Sign in" : "Create account"}
            </button>
          </form>

          <p className="text-xs opacity-60 mt-5 text-center">
            {mode === "login" ? (
              <>
                No account yet?{" "}
                <button
                  className="underline"
                  style={{ color: accentHex }}
                  onClick={() => handleModeChange("signup")}
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already have access?{" "}
                <button
                  className="underline"
                  style={{ color: accentHex }}
                  onClick={() => handleModeChange("login")}
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
