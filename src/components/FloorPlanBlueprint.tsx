import React, { useState } from "react";
import { Room, FloorPlan } from "../types";

interface FloorPlanBlueprintProps {
  floorPlan: FloorPlan;
}

export default function FloorPlanBlueprint({ floorPlan }: FloorPlanBlueprintProps) {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [hoveredRoom, setHoveredRoom] = useState<Room | null>(null);

  const rooms = floorPlan.rooms || [];

  return (
    <div id="floor_plan_blueprint_container" className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-xl overflow-hidden relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] bg-[#2563EB]/10 px-2.5 py-1 rounded-full mb-1 inline-block">
            AI Blueprint Engine
          </span>
          <h4 className="text-xl font-bold font-display text-slate-100">{floorPlan.title}</h4>
          <p className="text-xs text-slate-400 mt-1">
            Plot Size: <span className="text-slate-200 font-semibold">{floorPlan.widthFt} ft × {floorPlan.lengthFt} ft</span> | 
            Total Area: <span className="text-slate-200 font-semibold">{floorPlan.totalAreaSqFt} sq ft</span> | 
            Coverage: <span className="text-slate-200 font-semibold">{(floorPlan.plotCoverageRatio * 100).toFixed(0)}%</span>
          </p>
        </div>

        {/* Cardinal Compass Pointer */}
        <div id="vastu_compass" className="flex items-center space-x-3 bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700/50">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-dashed border-slate-600 animate-spin-slow"></div>
            <div className="font-bold text-[10px] absolute -top-1 text-rose-500">N</div>
            <div className="font-bold text-[10px] absolute -bottom-1 text-slate-400">S</div>
            <div className="font-bold text-[10px] absolute -left-1 text-slate-400">W</div>
            <div className="font-bold text-[10px] absolute -right-1 text-slate-400">E</div>
            <svg className="w-5 h-5 text-rose-500 fill-current" viewBox="0 0 24 24">
              <path d="M12,2L15,9H9L12,2M12,22L9,15H15L12,22Z" />
            </svg>
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Compass Orientation</div>
            <div className="text-xs font-semibold text-slate-200">North Aligned Vastu</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive SVG Blueprint Stage */}
        <div className="lg:col-span-8 bg-slate-950 rounded-xl border border-slate-800 relative select-none overflow-hidden aspect-[4/3] flex items-center justify-center">
          {/* Blueprint Grid Lines Pattern */}
          <div className="absolute inset-0 pointer-events-none opacity-10">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="grid_pattern" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#2563EB" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid_pattern)" />
            </svg>
          </div>

          {/* Scaled Blueprint drawing */}
          <svg className="relative w-full h-full p-4" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* House Outline Boundary */}
            <rect
              x="5"
              y="5"
              width="90"
              height="90"
              fill="transparent"
              stroke="#2563EB"
              strokeWidth="2"
              strokeDasharray="4,4"
              rx="2"
            />
            
            {/* Draw individual calculated rooms */}
            {rooms.map((room, idx) => {
              // Standardize coordinate sizes to fit nicely
              const x = Math.max(8, Math.min(room.gridX, 85));
              const y = Math.max(8, Math.min(room.gridY, 85));
              const w = Math.max(12, Math.min(room.gridW, 45));
              const h = Math.max(12, Math.min(room.gridH, 45));

              const isHovered = hoveredRoom?.name === room.name;
              const isSelected = selectedRoom?.name === room.name;

              // Color codes for rooms
              const isLiving = room.name.toLowerCase().includes("living") || room.name.toLowerCase().includes("hall");
              const isBed = room.name.toLowerCase().includes("bedroom") || room.name.toLowerCase().includes("master");
              const isKitchen = room.name.toLowerCase().includes("kitchen");
              const isBath = room.name.toLowerCase().includes("bath") || room.name.toLowerCase().includes("toilet");
              const isGarden = room.name.toLowerCase().includes("garden") || room.name.toLowerCase().includes("lawn");

              let strokeColor = "#3B82F6"; // blue
              let fillColor = "rgba(37, 99, 235, 0.05)"; // transparent blue
              if (isBed) {
                strokeColor = "#F59E0B"; // amber
                fillColor = "rgba(245, 158, 11, 0.05)";
              } else if (isKitchen) {
                strokeColor = "#EC4899"; // pink
                fillColor = "rgba(236, 72, 153, 0.05)";
              } else if (isBath) {
                strokeColor = "#10B981"; // emerald
                fillColor = "rgba(16, 185, 129, 0.05)";
              } else if (isGarden) {
                strokeColor = "#22C55E"; // green
                fillColor = "rgba(34, 197, 94, 0.08)";
              }

              if (isHovered || isSelected) {
                fillColor = fillColor.replace("0.05", "0.2").replace("0.08", "0.25");
              }

              return (
                <g
                  key={room.name + "-" + idx}
                  className="cursor-pointer transition-all duration-200"
                  onMouseEnter={() => setHoveredRoom(room)}
                  onMouseLeave={() => setHoveredRoom(null)}
                  onClick={() => setSelectedRoom(room)}
                  id={`blueprint_room_${idx}`}
                >
                  {/* Outer Wall Block */}
                  <rect
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={isHovered || isSelected ? "1.5" : "0.75"}
                    rx="1.5"
                  />

                  {/* Inner Wall Thickness line helper */}
                  <rect
                    x={x + 1}
                    y={y + 1}
                    width={w - 2}
                    height={h - 2}
                    fill="transparent"
                    stroke={strokeColor}
                    strokeWidth="0.25"
                    strokeDasharray="1,1"
                    opacity="0.6"
                  />

                  {/* Room Text Label */}
                  <text
                    x={x + w / 2}
                    y={y + h / 2 - 1.5}
                    textAnchor="middle"
                    fill={isSelected || isHovered ? "#FFFFFF" : "#E2E8F0"}
                    fontSize="2.5"
                    fontWeight="600"
                    className="select-none tracking-tight"
                  >
                    {room.name}
                  </text>

                  {/* Room Dimensions Sublabel */}
                  <text
                    x={x + w / 2}
                    y={y + h / 2 + 2.5}
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="2"
                    fontWeight="500"
                    className="select-none"
                  >
                    {room.dimensions}
                  </text>

                  {/* Door Sweep visual logic mockup at room corner */}
                  <path
                    d={`M ${x + 2} ${y} A 2 2 0 0 1 ${x} ${y + 2} L ${x} ${y}`}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth="0.3"
                    strokeDasharray="0.5,0.5"
                    opacity="0.8"
                  />
                </g>
              );
            })}
          </svg>

          {/* Quick interactive blueprint guidelines */}
          <div className="absolute bottom-3 left-3 bg-slate-900/90 text-[10px] text-slate-400 px-2.5 py-1.5 rounded-lg border border-slate-800 font-medium">
            💡 Click on any room block to inspect details
          </div>
        </div>

        {/* Selected Room Metadata/Insights Inspector Panel */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div className="bg-slate-950/60 p-5 rounded-xl border border-slate-800/80 h-full flex flex-col justify-between">
            <div>
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Room Inspector</h5>
              
              {selectedRoom || hoveredRoom ? (
                <div id="inspector_active" className="space-y-4">
                  <div>
                    <h6 className="text-lg font-bold text-[#2563EB] font-display">
                      {(hoveredRoom || selectedRoom)?.name}
                    </h6>
                    <span className="inline-block mt-1 text-[11px] font-semibold bg-slate-800 text-slate-300 px-2 py-0.5 rounded-md">
                      📏 Dimensions: {(hoveredRoom || selectedRoom)?.dimensions}
                    </span>
                    <span className="inline-block mt-1 ml-1 text-[11px] font-semibold bg-slate-800 text-slate-300 px-2 py-0.5 rounded-md">
                      📍 Corner: {(hoveredRoom || selectedRoom)?.position}
                    </span>
                  </div>
                  
                  <div className="border-t border-slate-800/80 pt-3">
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {(hoveredRoom || selectedRoom)?.description}
                    </p>
                  </div>
                </div>
              ) : (
                <div id="inspector_empty" className="py-12 text-center text-slate-500">
                  <svg className="w-10 h-10 mx-auto text-slate-700 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                  </svg>
                  <p className="text-xs">Hover over or tap any space in the interactive blueprint to read specifications & layout suggestions.</p>
                </div>
              )}
            </div>

            {/* Vastu sector correlation indicators */}
            <div className="border-t border-slate-800/80 pt-4 mt-4 space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Zone Markers</span>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="flex items-center space-x-1.5 text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-amber-500 block"></span>
                  <span>SW: Master Bed</span>
                </div>
                <div className="flex items-center space-x-1.5 text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-pink-500 block"></span>
                  <span>SE: Agni (Kitchen)</span>
                </div>
                <div className="flex items-center space-x-1.5 text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-blue-500 block"></span>
                  <span>E/NE: Entrance / Living</span>
                </div>
                <div className="flex items-center space-x-1.5 text-slate-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 block"></span>
                  <span>NW: Guest / Bath</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
