import React, { useState } from "react";
import { Home, Compass, Info, MessageSquare, Wrench, Sparkles, Sun, Moon, User, LogOut, LogIn, FolderOpen } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  user: { name: string; email: string } | null;
  onLogout: () => void;
  onOpenAuth: () => void;
  savedCount: number;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  theme,
  toggleTheme,
  user,
  onLogout,
  onOpenAuth,
  savedCount
}: NavbarProps) {
  const [showDropdown, setShowDropdown] = useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "generator", label: "AI Architect Studio", icon: Wrench },
    { id: "samples", label: "Sample Designs", icon: Compass },
    { id: "about", label: "About AI", icon: Info },
    { id: "contact", label: "Contact & FAQs", icon: MessageSquare },
  ];

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const isDark = theme === "dark";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
      isDark 
        ? "bg-slate-900/95 border-slate-800 text-slate-100 backdrop-blur-md" 
        : "bg-white/95 border-slate-100 text-slate-900 backdrop-blur-md shadow-sm"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Brand Title */}
          <div
            id="brand_logo_click"
            onClick={() => setActiveTab("home")}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="bg-[#2563EB] text-white p-2.5 rounded-xl shadow-lg shadow-[#2563EB]/25 transform group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className={`text-xl font-extrabold tracking-tight font-display ${isDark ? "text-white" : "text-[#0F172A]"}`}>
                APNA <span className="text-[#2563EB]">GHAR</span>
              </span>
              <span className="block text-[9px] font-bold tracking-widest text-[#F59E0B] uppercase -mt-1 font-sans">
                Architectural AI
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id || (item.id === "generator" && activeTab === "results");
              return (
                <button
                  key={item.id}
                  id={`nav_link_${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition duration-200 ${
                    isActive
                      ? isDark 
                        ? "bg-slate-800 text-[#3B82F6]" 
                        : "bg-slate-50 text-[#2563EB]"
                      : isDark
                        ? "text-slate-300 hover:text-white hover:bg-slate-800/50"
                        : "text-slate-600 hover:text-[#0F172A] hover:bg-slate-50/50"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Controls: Theme Toggle & Guest Session & Start Designing */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Theme Toggle Button */}
            <button
              id="theme_toggle_btn"
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition-colors ${
                isDark 
                  ? "bg-slate-800 border-slate-700 text-yellow-400 hover:bg-slate-750" 
                  : "bg-slate-50 border-slate-250 text-slate-600 hover:bg-slate-100"
              }`}
              title={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Simulated Live User Account Panel */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className={`flex items-center space-x-2 p-1.5 rounded-xl border transition text-left cursor-pointer ${
                    isDark
                      ? "bg-slate-800 border-slate-700 hover:bg-slate-750 text-slate-100"
                      : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800"
                  }`}
                >
                  <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-black text-xs flex items-center justify-center">
                    {getInitials(user.name)}
                  </div>
                  <span className="hidden lg:inline text-xs font-bold font-sans max-w-[80px] truncate">
                    {user.name.split(" ")[0]}
                  </span>
                  {savedCount > 0 && (
                    <span className="bg-emerald-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full inline-flex items-center">
                      {savedCount}
                    </span>
                  )}
                </button>

                {showDropdown && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setShowDropdown(false)}
                    />
                    <div className={`absolute right-0 mt-2 w-56 rounded-xl border p-2 shadow-xl z-20 ${
                      isDark 
                        ? "bg-slate-800 border-slate-700 text-white" 
                        : "bg-white border-slate-100 text-slate-900"
                    }`}>
                      <div className="px-3 py-2 border-b border-dashed mb-1.5 pb-2 border-slate-700/30">
                        <p className="text-[10px] uppercase font-bold text-slate-400 font-sans tracking-wide">Signed in as</p>
                        <p className="text-xs font-bold truncate text-indigo-400">{user.email}</p>
                      </div>
                      
                      <button
                        onClick={() => {
                          setShowDropdown(false);
                          setActiveTab("generator");
                        }}
                        className={`w-full flex items-center space-x-2 px-3 py-2 text-xs rounded-lg text-left ${
                          isDark ? "hover:bg-slate-700" : "hover:bg-slate-50"
                        }`}
                      >
                        <FolderOpen className="w-3.5 h-3.5 text-indigo-500" />
                        <span>My Blueprint Gallery ({savedCount})</span>
                      </button>

                      <button
                        onClick={() => {
                          setShowDropdown(false);
                          onLogout();
                        }}
                        className={`w-full flex items-center space-x-2 px-3 py-1.5 text-xs rounded-lg text-left text-rose-500 ${
                          isDark ? "hover:bg-slate-700" : "hover:bg-slate-50"
                        }`}
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out Session</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <button
                id="navbar_login_trigger"
                onClick={onOpenAuth}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center space-x-1.5 transition ${
                  isDark
                    ? "bg-slate-800 border-slate-700 hover:bg-slate-750 text-slate-200"
                    : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
                }`}
              >
                <LogIn className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign In</span>
              </button>
            )}

            {/* Core Action Trigger */}
            <button
              id="navbar_start_designing_btn"
              onClick={() => setActiveTab("generator")}
              className="bg-[#2563EB] text-white hover:bg-[#003FE2] px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-[#2563EB]/15 hover:shadow-lg transition duration-300 transform active:scale-95"
            >
              Start Designing
            </button>
          </div>
        </div>
      </div>

      {/* Tiny responsive slider tracker for active page visual cues */}
      <div className={`flex md:hidden justify-around items-center border-t py-2 ${
        isDark ? "bg-slate-900 border-slate-800 text-slate-300" : "bg-white border-slate-100 text-slate-800"
      }`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id || (item.id === "generator" && activeTab === "results");
          return (
            <button
              key={item.id}
              id={`nav_mobile_link_${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center p-1 rounded-lg text-[10px] font-bold ${
                isActive ? "text-[#2563EB]" : "text-slate-400"
              }`}
            >
              <Icon className="h-4 w-4 mb-0.5" />
              <span>{item.label === "AI Architect Studio" ? "Studio" : item.label === "Contact & FAQs" ? "FAQs" : item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

