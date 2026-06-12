import React, { useState } from "react";
import { CostEstimation } from "../types";

interface CostDonutChartProps {
  cost: CostEstimation;
}

export default function CostDonutChart({ cost }: CostDonutChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const items = [
    { name: "Material Cost (Cement, Brick, Steel)", value: cost.materialCost, color: "#2563EB" },
    { name: "Labor & Contracting Cost", value: cost.laborCost, color: "#10B981" },
    { name: "Interior & Fixtures", value: cost.interiorCost, color: "#F59E0B" },
    { name: "Electrical Distribution", value: cost.electricalCost, color: "#8B5CF6" },
    { name: "Plumbing & Sanitary Systems", value: cost.plumbingCost, color: "#EC4899" },
  ];

  const total = items.reduce((sum, item) => sum + item.value, 0);

  // SVG parameters for donut chart representation
  const size = 260;
  const strokeWidth = 36;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  let currentOffset = 0;

  return (
    <div id="cost_donut_section" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition hover:shadow-md">
      <h4 className="text-lg font-semibold text-slate-900 mb-4 font-display">Construction Cost Distribution</h4>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* SVG Circle Render Section */}
        <div className="md:col-span-5 flex justify-center relative">
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform -rotate-90">
            {/* Background Circle */}
            <circle
              cx={center}
              cy={center}
              r={radius}
              fill="transparent"
              stroke="#F1F5F9"
              strokeWidth={strokeWidth}
            />
            {items.map((item, idx) => {
              const percentage = total > 0 ? item.value / total : 0;
              const strokeLength = percentage * circumference;
              const strokeOffset = circumference - currentOffset;
              currentOffset += strokeLength;

              const isHovered = hoveredIdx === idx;

              return (
                <circle
                  key={item.name}
                  id={`donut_segment_${idx}`}
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="transparent"
                  stroke={item.color}
                  strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                  strokeDasharray={`${strokeLength} ${circumference}`}
                  strokeDashoffset={strokeOffset}
                  strokeLinecap="round"
                  className="transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                />
              );
            })}
          </svg>

          {/* Center text displaying the total cost */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">Project Cost</span>
            <span className="text-2xl font-bold text-slate-900 font-display">
              {cost.currency}{total.toFixed(1)}L
            </span>
            <span className="text-[11px] text-slate-400">Estimated Total</span>
          </div>
        </div>

        {/* Labels & Legend Breakdown Panel */}
        <div className="md:col-span-7 space-y-3">
          {items.map((item, idx) => {
            const percentage = total > 0 ? (item.value / total) * 100 : 0;
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={item.name}
                id={`cost_legend_item_${idx}`}
                className={`flex items-center justify-between p-2 rounded-xl transition ${
                  isHovered ? "bg-slate-50 border-l-4" : "hover:bg-slate-50/50"
                }`}
                style={{ borderLeftColor: isHovered ? item.color : "transparent" }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <div className="flex items-center space-x-3">
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0 transition-transform duration-300"
                    style={{
                      backgroundColor: item.color,
                      transform: isHovered ? "scale(1.2)" : "scale(1)"
                    }}
                  />
                  <span className="text-xs font-medium text-slate-700 clamp-10 select-none">{item.name}</span>
                </div>
                <div className="text-right ml-4 shrink-0">
                  <span className="text-sm font-semibold text-slate-900 font-display">
                    {cost.currency}{item.value.toFixed(1)} Lakhs
                  </span>
                  <span className="block text-[10px] text-slate-400 font-medium">{percentage.toFixed(1)}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
