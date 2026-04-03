import React, { useState } from "react";
import { Shield, Lock, X, IndianRupee, CheckCircle2 } from "lucide-react";

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState("Mobile");
  const [isLogin, setIsLogin] = useState(true);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null);

  const handleSubmit = async () => {
    setMessage(null);
    try {
      const endpoint = isLogin ? "/auth/login" : "/auth/register";
      
      const payload = isLogin 
        ? { identifier, password } 
        : { email: activeTab === "Email" ? identifier : undefined, phone: activeTab === "Mobile" ? identifier : undefined, password };
      
      const response = await fetch(`http://localhost:4000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();
      if (!response.ok) {
        setMessage({ type: "error", text: data.error });
      } else {
        setMessage({ type: "success", text: data.message });
      }
    } catch (err) {
      setMessage({ type: "error", text: "Failed to connect to backend." });
    }
  };

  return (
    <div className="flex h-screen w-full font-sans bg-white relative z-50 overflow-hidden">
      {/* LEFT SIDE - Dark Section */}
      <div className="hidden lg:flex flex-1 flex-col justify-between bg-[#0a1121] relative text-white p-12 overflow-hidden">
        {/* Background Grid & Visuals */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{ 
            backgroundImage: "linear-gradient(#203a55 1px, transparent 1px), linear-gradient(90deg, #203a55 1px, transparent 1px)", 
            backgroundSize: "40px 40px" 
          }}
        ></div>
        {/* Decorative Circles */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#0ea5e9] opacity-[0.03] rounded-full blur-3xl pointer-events-none"></div>

        {/* Header - Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-[#16b39c] rounded-xl shadow-lg">
            <Shield className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-[20px] font-bold leading-tight tracking-wide">PayProtect</h1>
            <p className="text-[10px] text-gray-400 font-semibold tracking-widest uppercase">Parametric Income Insurance</p>
          </div>
        </div>

        {/* Center - Visual */}
        <div className="relative z-10 flex flex-col items-center justify-center flex-1 my-10">
          <div className="relative w-64 h-64 flex items-center justify-center">
            {/* Hexagon Outline Concept */}
            <svg className="absolute w-full h-full text-[#144857] opacity-60" viewBox="0 0 100 100">
              <polygon points="50 3, 95 25, 95 75, 50 97, 5 75, 5 25" fill="rgba(10, 35, 45, 0.4)" stroke="currentColor" strokeWidth="1" />
              <polygon points="50 10, 85 30, 85 70, 50 90, 15 70, 15 30" fill="transparent" stroke="currentColor" strokeWidth="0.5" />
            </svg>
            <div className="relative bg-[#0d2a37] p-8 rounded-full shadow-[0_0_40px_rgba(22,179,156,0.15)] border border-[#16b39c]/20">
               <IndianRupee className="w-12 h-12 text-[#16b39c]" />
            </div>

            {/* Floating Badges */}
            <div className="absolute left-[-20%] bottom-8 bg-[#12243e] border border-blue-900/50 backdrop-blur-md rounded-lg py-2 px-4 shadow-xl">
              <p className="text-[10px] text-[#16b39c] font-medium">Active Coverage</p>
              <p className="text-sm font-bold text-white">₹28,500/mo</p>
            </div>
            
            <div className="absolute right-[-10%] bottom-4 bg-[#12243e] border border-blue-900/50 backdrop-blur-md rounded-lg py-2 px-4 shadow-xl">
              <p className="text-[10px] text-[#0ea5e9] font-medium">Protected Days</p>
              <p className="text-sm font-bold text-white">47 this year</p>
            </div>
          </div>
        </div>

        {/* Bottom Content */}
        <div className="relative z-10 max-w-lg mb-4">
          <h2 className="text-3xl font-semibold mb-4 text-white leading-snug">
            Your income, protected against every downpour.
          </h2>
          <p className="text-gray-400 text-[15px] mb-8 leading-relaxed max-w-md">
            Automatic payouts when extreme weather disrupts your work day. No claims, no hassle.
          </p>

          <div className="flex gap-4 mb-10">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-700/60 bg-gray-800/30">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs text-gray-300">IRDAI Registered</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-700/60 bg-gray-800/30">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs text-gray-300">ISO 27001</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-700/60 bg-gray-800/30">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs text-gray-300">256-bit SSL</span>
            </div>
          </div>

          <p className="text-[11px] text-gray-500">
            © 2025 PayProtect Technologies Pvt. Ltd. - IRDAI Reg No. IRD/WBA24/2025
          </p>
        </div>
      </div>

      {/* RIGHT SIDE - Light Section */}
      <div className="flex-1 flex flex-col justify-center items-center bg-white relative p-6 overflow-y-auto">
        <div className="w-full max-w-[420px]">

          {/* Header */}
          <h2 className="text-[32px] font-bold text-[#111827] mb-2 tracking-tight">
            {isLogin ? "Welcome back" : "Create an account"}
          </h2>
          <p className="text-[15px] text-slate-500 mb-8">
            {isLogin ? "Sign in to your PayProtect account" : "Get started with PayProtect"}
          </p>

          {/* Toggle Tabs */}
          <div className="flex p-1 bg-slate-100 rounded-lg mb-6">
            <button 
              onClick={() => { setActiveTab("Mobile"); setIdentifier(""); }}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${activeTab === "Mobile" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              Mobile
            </button>
            <button 
              onClick={() => { setActiveTab("Email"); setIdentifier(""); }}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${activeTab === "Email" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              Email
            </button>
          </div>

          {/* Message Alert */}
          {message && (
            <div className={`p-3 mb-4 text-sm rounded-lg ${message.type === 'error' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-green-50 text-green-600 border border-green-100'}`}>
              {message.text}
            </div>
          )}

          {/* Input Form */}
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-[13px] font-semibold text-slate-700 mb-2">
                {activeTab === "Mobile" ? "Mobile Number" : "Email Address"}
              </label>
              <div className="flex overflow-hidden rounded-lg border border-slate-200 focus-within:border-[#16b39c] focus-within:ring-1 focus-within:ring-[#16b39c] transition-all bg-white">
                {activeTab === "Mobile" && (
                  <div className="bg-slate-50 px-4 py-3 border-r border-slate-200 flex items-center justify-center text-slate-600 font-medium text-[15px]">
                    IN +91
                  </div>
                )}
                <input
                  type={activeTab === "Mobile" ? "tel" : "email"}
                  placeholder={activeTab === "Mobile" ? "98765 43210" : "you@example.com"}
                  className="w-full px-4 py-3 outline-none text-slate-800 placeholder-slate-400 text-[15px]"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />
              </div>
            </div>

            {/* Password Field (Optional based on design, adding for auth flow) */}
            <div>
               <label className="block text-[13px] font-semibold text-slate-700 mb-2">
                  Password
               </label>
               <input
                 type="password"
                 placeholder="Enter password"
                 className="w-full px-4 py-3 outline-none text-slate-800 placeholder-slate-400 text-[15px] border border-slate-200 rounded-lg focus:border-[#16b39c] focus:ring-1 focus:ring-[#16b39c] transition-all bg-white"
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
               />
            </div>
          </div>

          {/* Primary Action Button */}
          <button 
            onClick={handleSubmit}
            className="w-full bg-[#16b39c] hover:bg-[#129985] text-white font-medium py-3.5 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 mb-6"
          >
             {isLogin ? "Sign In" : "Sign Up"} <span className="text-lg leading-none transform translate-y-[-1px]">→</span>
          </button>

          {/* Toggle Login/Register */}
          <div className="text-center text-sm text-slate-500 mb-6">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setIsLogin(!isLogin)} className="text-[#16b39c] font-semibold hover:underline">
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </div>

          {/* Divider */}
          <div className="relative flex items-center py-2 mb-6">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink-0 mx-4 text-slate-400 text-sm">or</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          {/* Secondary Action Button */}
          <button className="w-full bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 font-medium py-3 rounded-lg transition-colors duration-200 mb-10">
            Continue without login (Demo Mode)
          </button>

          {/* Security Banner */}
          <div className="bg-[#f8fafc] rounded-xl p-4 flex gap-3 text-[12px] text-slate-500 border border-slate-100">
            <Lock className="w-5 h-5 text-[#16b39c] flex-shrink-0" />
            <p className="leading-relaxed">
              Your session is protected with 256-bit AES encryption. We never store your OTP or financial credentials on our servers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}