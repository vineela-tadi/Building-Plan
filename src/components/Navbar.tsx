import React, { useState } from "react";
import { Home, Compass, Info, MessageSquare, Wrench, Sparkles, Sun, Moon, User, LogOut, LogIn, FolderOpen, Settings, ChevronDown } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  user: { name: string; email: string } | null;
  onLogout: () => void;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
  onOpenSettings: () => void;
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
  onOpenProfile,
  onOpenSettings,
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
                  id="navbar_profile_dropdown_trigger"
                  onClick={() => setShowDropdown(!showDropdown)}
                  className={`flex items-center space-x-2.5 p-1 px-2 text-sm rounded-xl border transition text-left cursor-pointer select-none leading-tight ${
                    isDark
                      ? "bg-slate-800/80 border-slate-700 hover:bg-slate-750 text-slate-100"
                      : "bg-slate-50 border-slate-205 hover:bg-slate-100 text-slate-800"
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#2563EB] to-indigo-500 text-white font-extrabold text-xs flex items-center justify-center shadow-inner shrink-0 border border-white/10">
                    {getInitials(user.name)}
                  </div>
                  
                  <div className="hidden md:flex flex-col max-w-[110px] lg:max-w-[140px] truncate select-none">
                    <span className="text-[11px] font-extrabold font-sans truncate">
                      {user.name}
                    </span>
                    <span className={`text-[9.5px] font-medium truncate ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      {user.email}
                    </span>
                  </div>

                  <ChevronDown className={`w-3 h-3 shrink-0 transition-transform duration-200 text-slate-400 ${
                    showDropdown ? "rotate-180" : ""
                  }`} />
                </button>

                {showDropdown && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setShowDropdown(false)}
                    />
                    <div className={`absolute right-0 mt-2 w-60 rounded-xl border p-2 shadow-xl z-20 ${
                      isDark 
                        ? "bg-slate-900 border-[#1E293B] text-white" 
                        : "bg-white border-slate-100 text-slate-900"
                    }`}>
                      <div className={`px-2.5 py-2 border-b mb-1.5 pb-2.5 ${
                        isDark ? "border-slate-800/70" : "border-slate-100"
                      }`}>
                        <div className="flex items-center space-x-2">
                          <div className="w-7 h-7 rounded-full bg-indigo-600 text-white text-[11px] font-bold flex items-center justify-center">
                            {getInitials(user.name)}
                          </div>
                          <div className="overflow-hidden leading-snug">
                            <h4 className="text-xs font-black truncate">{user.name}</h4>
                            <p className="text-[10px] text-slate-450 font-mono truncate">{user.email}</p>
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => {
                          setShowDropdown(false);
                          onOpenProfile();
                        }}
                        className={`w-full flex items-center space-x-2 px-2.5 py-2 text-xs rounded-lg text-left font-semibold transition ${
                          isDark ? "hover:bg-slate-800 text-slate-200" : "hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <User className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>My Profile</span>
                      </button>

                      <button
                        onClick={() => {
                          setShowDropdown(false);
                          onOpenSettings();
                        }}
                        className={`w-full flex items-center space-x-2 px-2.5 py-2 text-xs rounded-lg text-left font-semibold transition ${
                          isDark ? "hover:bg-slate-800 text-slate-200" : "hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <Settings className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Settings</span>
                      </button>

                      <button
                        onClick={() => {
                          setShowDropdown(false);
                          setActiveTab("generator");
                        }}
                        className={`w-full flex items-center space-x-2 px-2.5 py-2 text-xs rounded-lg text-left font-semibold transition ${
                          isDark ? "hover:bg-slate-800 text-slate-200" : "hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <FolderOpen className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Saved Blueprints ({savedCount})</span>
                      </button>

                      <div className={`border-t my-1 ${
                        isDark ? "border-slate-800/70" : "border-slate-100"
                      }`} />

                      <button
                        onClick={() => {
                          setShowDropdown(false);
                          onLogout();
                        }}
                        className={`w-full flex items-center space-x-2 px-2.5 py-2 text-xs rounded-lg text-left font-bold text-rose-500 transition ${
                          isDark ? "hover:bg-rose-500/10" : "hover:bg-rose-50"
                        }`}
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <button
                id="navbar_login_trigger"
                onClick={onOpenAuth}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border flex items-center space-x-1.5 transition ${
                  isDark
                    ? "bg-slate-800 border-slate-700 hover:bg-slate-750 text-slate-200"
                    : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
                }`}
              >
                <LogIn className="w-3.5 h-3.5 text-[#2563EB]" />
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

