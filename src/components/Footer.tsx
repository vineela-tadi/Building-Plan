import React from "react";
import { Sparkles, Phone, Mail, MapPin, Shield, CheckCircle } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  return (
    <footer className="bg-[#0F172A] text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info segment */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setActiveTab("home")}>
              <div className="bg-[#2563EB] text-white p-2 rounded-lg">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-lg font-extrabold text-white tracking-tight font-display">
                APNA <span className="text-[#2563EB]">GHAR</span>
              </span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed">
              Design Your Dream Home with instant personalized blueprints, smart materials indexing, aesthetic layouts, and absolute Vastu planning powered by cutting-edge neural architectural assistants.
            </p>

            <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-400 bg-emerald-950/40 w-fit px-2.5 py-1 rounded-full border border-emerald-900/40">
              <CheckCircle className="h-3 w-3 shrink-0" />
              <span>99.8% Perfect Structure Compliant</span>
            </div>
          </div>

          {/* Quick links to sections */}
          <div>
            <h5 className="text-white font-bold text-sm tracking-wide uppercase mb-4">AI Studio Solutions</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab("generator")} className="hover:text-white transition">
                  House Layout Creator
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("generator")} className="hover:text-white transition">
                  Vastu Compliance Scanner
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("samples")} className="hover:text-white transition">
                  Modern Portfolio Catalog
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("generator")} className="hover:text-white transition">
                  Inspiration Photo Analyzer
                </button>
              </li>
            </ul>
          </div>

          {/* Guidelines info */}
          <div>
            <h5 className="text-white font-bold text-sm tracking-wide uppercase mb-4">Vastu Zones</h5>
            <ul className="space-y-1.5 text-xs">
              <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span><span>Isanya (Northeast): Water & Puja</span></li>
              <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span><span>Agneya (Southeast): Kitchen Hearth</span></li>
              <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span><span>Nairutya (Southwest): Master Room</span></li>
              <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span><span>Vayavya (Northwest): Store & Guest</span></li>
            </ul>
          </div>

          {/* Tech Helpline */}
          <div>
            <h5 className="text-white font-bold text-sm tracking-wide uppercase mb-4">Support & Office</h5>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center space-x-2">
                <Phone className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>architect@apnaghar.ai</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                <span>DLF CyberCity, Phase III, Gurgaon, HR, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* copyright section */}
        <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Apna Ghar Inc. Made with ❤️ for Indian home builders.
          </div>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <span className="flex items-center space-x-1">
              <Shield className="h-3 w-3 text-slate-600" />
              <span>Secure Server-Side Cryptography</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
