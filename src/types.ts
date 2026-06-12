export interface Room {
  name: string;
  dimensions: string;
  position: string;
  description: string;
  gridX: number; // 0-100 x placement
  gridY: number; // 0-100 y placement
  gridW: number; // width %
  gridH: number; // height %
}

export interface FloorPlan {
  title: string;
  totalAreaSqFt: number;
  widthFt: number;
  lengthFt: number;
  storyCount: number;
  plotCoverageRatio: number;
  rooms: Room[];
}

export interface ExteriorConcept {
  title: string;
  description: string;
  style: string;
  materials: string[];
  facadeFeatures: string[];
}

export interface InteriorConcept {
  title: string;
  description: string;
  colorScheme: string;
  materials: string[];
  features: string[];
}

export interface RoomArrangement {
  name: string;
  flow: string;
  orientation: string;
  description: string;
}

export interface VastuReport {
  score: number;
  isVastuCompliant: boolean;
  entrancePosition: string;
  entranceVastuDesc: string;
  kitchenPlacement: string;
  kitchenVastuDesc: string;
  bedroomPlacement: string;
  bedroomVastuDesc: string;
  suggestions: string[];
}

export interface CostEstimation {
  materialCost: number;
  laborCost: number;
  interiorCost: number;
  electricalCost: number;
  plumbingCost: number;
  totalEstimatedCost: number;
  currency: string;
  budgetSuggestions: string[];
}

export interface LayoutSuggestion {
  title: string;
  description: string;
}

export interface HouseDesignResponse {
  exteriorConcept: ExteriorConcept;
  interiorConcept: InteriorConcept;
  floorPlan: FloorPlan;
  roomArrangement: RoomArrangement[];
  vastuReport: VastuReport;
  costEstimation: CostEstimation;
  layoutSuggestions: LayoutSuggestion[];
}

// Client State interface for multi-step form
export interface GeneratorFormState {
  plotWidth: string;
  plotLength: string;
  bedrooms: number;
  bathrooms: number;
  kitchenType: string;
  livingRoomSize: string;
  parkingReq: string;
  gardenReq: string;
  houseStyle: 'Modern' | 'Traditional' | 'Luxury' | 'Minimalist' | string;
  colorTheme: 'Light' | 'Dark' | 'Wooden' | 'Custom' | string;
  budgetRange: string;
  vastuEnabled: boolean;
  inspirationImage: string | null; // base64
  additionalReq: string;
}

export interface SampleHome {
  id: string;
  title: string;
  category: string;
  description: string;
  specs: {
    beds: number;
    baths: number;
    area: number;
    floors: number;
    budget: string;
  };
  imageUrl: string;
  features: string[];
}
