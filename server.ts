import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Increase limit to allow base64 uploaded image files
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ limit: "15mb", extended: true }));

// Initialize GoogleGenAI SDK safely
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY environment variable is not set. AI features might fail.");
}

// House design request schema definition
const houseDesignSchema = {
  type: Type.OBJECT,
  properties: {
    exteriorConcept: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        style: { type: Type.STRING },
        materials: { type: Type.ARRAY, items: { type: Type.STRING } },
        facadeFeatures: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ["title", "description", "style", "materials", "facadeFeatures"],
    },
    interiorConcept: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        colorScheme: { type: Type.STRING },
        materials: { type: Type.ARRAY, items: { type: Type.STRING } },
        features: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ["title", "description", "colorScheme", "materials", "features"],
    },
    floorPlan: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        totalAreaSqFt: { type: Type.NUMBER },
        widthFt: { type: Type.NUMBER },
        lengthFt: { type: Type.NUMBER },
        storyCount: { type: Type.NUMBER },
        plotCoverageRatio: { type: Type.NUMBER },
        rooms: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              dimensions: { type: Type.STRING },
              position: { type: Type.STRING },
              description: { type: Type.STRING },
              gridX: { type: Type.NUMBER }, // 0-100 relative coord
              gridY: { type: Type.NUMBER }, // 0-100 relative coord
              gridW: { type: Type.NUMBER }, // 10-80 relative width %
              gridH: { type: Type.NUMBER }, // 10-80 relative height %
            },
            required: ["name", "dimensions", "position", "description", "gridX", "gridY", "gridW", "gridH"],
          },
        },
      },
      required: ["title", "totalAreaSqFt", "widthFt", "lengthFt", "storyCount", "plotCoverageRatio", "rooms"],
    },
    roomArrangement: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          flow: { type: Type.STRING },
          orientation: { type: Type.STRING },
          description: { type: Type.STRING },
        },
        required: ["name", "flow", "orientation", "description"],
      },
    },
    vastuReport: {
      type: Type.OBJECT,
      properties: {
        score: { type: Type.NUMBER },
        isVastuCompliant: { type: Type.BOOLEAN },
        entrancePosition: { type: Type.STRING },
        entranceVastuDesc: { type: Type.STRING },
        kitchenPlacement: { type: Type.STRING },
        kitchenVastuDesc: { type: Type.STRING },
        bedroomPlacement: { type: Type.STRING },
        bedroomVastuDesc: { type: Type.STRING },
        suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: [
        "score",
        "isVastuCompliant",
        "entrancePosition",
        "entranceVastuDesc",
        "kitchenPlacement",
        "kitchenVastuDesc",
        "bedroomPlacement",
        "bedroomVastuDesc",
        "suggestions",
      ],
    },
    costEstimation: {
      type: Type.OBJECT,
      properties: {
        materialCost: { type: Type.NUMBER },
        laborCost: { type: Type.NUMBER },
        interiorCost: { type: Type.NUMBER },
        electricalCost: { type: Type.NUMBER },
        plumbingCost: { type: Type.NUMBER },
        totalEstimatedCost: { type: Type.NUMBER },
        currency: { type: Type.STRING },
        budgetSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: [
        "materialCost",
        "laborCost",
        "interiorCost",
        "electricalCost",
        "plumbingCost",
        "totalEstimatedCost",
        "currency",
        "budgetSuggestions",
      ],
    },
    layoutSuggestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
        },
        required: ["title", "description"],
      },
    },
  },
  required: [
    "exteriorConcept",
    "interiorConcept",
    "floorPlan",
    "roomArrangement",
    "vastuReport",
    "costEstimation",
    "layoutSuggestions",
  ],
};

// POST route to generate a brand new house design with AI
app.post("/api/generate", async (req, res): Promise<void> => {
  try {
    if (!ai) {
      res.status(500).json({ error: "Gemini AI client is not initialized server-side. Check your GEMINI_API_KEY." });
      return;
    }

    const {
      plotWidth,
      plotLength,
      bedrooms,
      bathrooms,
      kitchenType,
      livingRoomSize,
      parkingReq,
      gardenReq,
      houseStyle,
      colorTheme,
      budgetRange,
      vastuEnabled,
      inspirationImage, // base64 payload containing MIME type information
      additionalReq,
    } = req.body;

    // Build standard text input prompt
    const totalArea = Number(plotWidth || 30) * Number(plotLength || 40);
    const textPrompt = `Generate a highly professional and tailored architectural house design concept for "Apna Ghar" AI architect platform based on the following specific client parameters:
- Plot Parameters: Width of ${plotWidth || "30"} ft, Length of ${plotLength || "40"} ft (Total Area: ${totalArea} sq ft)
- House Configuration: Bedrooms: ${bedrooms || "3"}, Bathrooms: ${bathrooms || "2"}, Kitchen Type: ${kitchenType || "Modular Open Style"}, Living Room: ${livingRoomSize || "Spacious Main Living Room"}, Parking: ${parkingReq || "Required car porch/garage"}, Garden: ${gardenReq || "Small front lawn/garden area"}
- Design Preference Style: ${houseStyle || "Modern"} with a ${colorTheme || "Light Theme color palette"} color scheme theme.
- Budget constraints / tier: ${budgetRange || "₹20–40 Lakhs"}
- Vastu Shastra rules: ${vastuEnabled ? "MUST be enabled, highly optimal layout compliance desired" : "Optional / standard planning"}
- Additional specific requests: "${additionalReq || "None"}"

Please return an exact architectural blueprint specifications object following the schema precisely. Determine creative layout grid coordinates (gridX: 0 to 100, gridY: 0 to 100, gridW: width 10 to 80, gridH: height 10 to 80) for all the major spaces (Bedrooms, Bathrooms, Kitchen, Living Hall, Staircase/Parking, Garden if any) so they are visually positioned in a grid without overlapping each other, fitting inside a beautiful architectural floor plan. If Vastu is enabled, place rooms at their highly auspicious directions (e.g., Kitchen in SE corner, Master bedroom in SW corner, Main Entrance in E or NE, Pooja/Bath in proper vastu sectors). Estimate realistic construction costs in Lakhs Currency based on the budget preference tier.`;

    // Package contents safely
    const contents: any[] = [textPrompt];

    // Decode and add inspiration image in Base64 if passed
    if (inspirationImage && typeof inspirationImage === "string" && inspirationImage.includes(";base64,")) {
      try {
        const parts = inspirationImage.split(";base64,");
        const mimeType = parts[0].split(":")[1] || "image/png";
        const base64Data = parts[1];
        contents.push({
          inlineData: {
            mimeType: mimeType,
            data: base64Data,
          },
        });
      } catch (err: any) {
        console.error("Error decoding inspiration image:", err.message);
      }
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        responseMimeType: "application/json",
        responseSchema: houseDesignSchema as any,
        systemInstruction: "You are the premium Virtual Principal Architect behind Apna Ghar, an AI powered home architectural setup. You provide top-tier architectural blueprints, exterior visual concepts, detailed interior guides, accurate Indian Vastu compliance scores, and realistic materials/labor construction estimates. Ensure your JSON outputs completely match the provided exact schema metadata.",
      },
    });

    const textResult = response.text;
    if (!textResult) {
      throw new Error("No output text received from Gemini generation engine.");
    }

    const parsedData = JSON.parse(textResult.trim());
    res.json(parsedData);
  } catch (error: any) {
    console.error("Gemini server-side API error:", error);
    res.status(500).json({ error: error.message || "An error occurred during AI architectural generation flow." });
  }
});

// Configure Vite or production static file hosting
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Apna Ghar Server running on http://localhost:${PORT}`);
  });
}

startServer();
