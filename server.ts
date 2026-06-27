import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));

// Helper to get Gemini Client lazily
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined in the environment variables. AgriNature AI will run in simulation mode.");
      throw new Error("GEMINI_API_KEY_MISSING");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Simulated backup responses in case API key is missing or calls fail
const SIMULATED_SOIL_ANALYSIS = {
  healthScore: 78,
  status: "Moderate Fertility",
  analysis: "Your soil has standard nitrogen and potassium levels, but phosphorus is slightly deficient. The pH of 6.2 is moderately acidic, which is suitable for many crops but can be improved with organic manure to optimize nutrient uptake. Moisture level is good, indicating decent water retention.",
  recommendations: [
    {
      title: "Phosphorus Enrichment",
      description: "Apply bone meal (50-60 kg per acre) or rock phosphate to naturalize phosphorus deficiency.",
      type: "organic",
    },
    {
      title: "Manuring Schedule",
      description: "Incorporate 5-8 tons of well-decomposed Cow dung or Vermicompost per acre to enhance organic carbon (currently 0.45%, target >0.75%).",
      type: "organic",
    },
    {
      title: "pH Optimization",
      description: "Apply agricultural lime (calcium carbonate) at 200 kg per acre during land preparation to bring pH closer to 6.5 - 6.8.",
      type: "chemical",
    }
  ],
  suitableCrops: [
    { name: "Rice (Paddy)", suitability: "95%", yieldEst: "2.2 - 2.5 tons/acre", duration: "120-135 days" },
    { name: "Wheat", suitability: "88%", yieldEst: "1.8 - 2.0 tons/acre", duration: "110-125 days" },
    { name: "Banana", suitability: "80%", yieldEst: "12 - 15 tons/acre", duration: "300-360 days" },
    { name: "Maize", suitability: "85%", yieldEst: "2.0 - 2.4 tons/acre", duration: "100-110 days" }
  ]
};

const SIMULATED_DISEASES: Record<string, any> = {
  rice_blast: {
    disease: "Rice Blast (Pyricularia oryzae)",
    confidence: "94%",
    severity: "High",
    symptoms: [
      "Spindle-shaped or diamond-shaped lesions on leaves with grey centers and brown borders.",
      "Neck rot causing the panicle to fall over and turn greyish brown.",
      "Node infection causing stem breakage at joint joints."
    ],
    organicControl: [
      "Spray Neem Oil formulation (3-5% concentration) combined with liquid soap at early onset.",
      "Seed treatment with Pseudomonas fluorescens (10g/kg seed) to build natural systemic resistance.",
      "Apply Green Manure (Dhaincha or Sunnhemp) to boost beneficial soil microbiome."
    ],
    chemicalControl: [
      "Spray Tricyclazole 75% WP @ 120 g/acre or Carbendazim 50% WP @ 200 g/acre.",
      "Avoid excessive Nitrogen fertilizers which promote dense vegetative growth prone to blast."
    ],
    prevention: [
      "Use certified disease-resistant varieties (e.g., IR64, Swarna Sub1).",
      "Ensure proper crop spacing to permit wind ventilation.",
      "Remove and burn infected stubble post-harvest to kill spores."
    ]
  },
  potato_blight: {
    disease: "Late Blight of Potato (Phytophthora infestans)",
    confidence: "91%",
    severity: "Critical",
    symptoms: [
      "Water-soaked dark green/black spots starting from leaf margins or tips.",
      "White fuzzy mold growth on the undersides of leaves during high humidity.",
      "Tubers develop brown-to-purple dry rot and disintegrate quickly."
    ],
    organicControl: [
      "Incorporate Trichoderma viride bio-fungicide in the soil (2.5 kg/acre mixed with 100 kg Cow dung).",
      "Foliar spray of copper oxychloride (organic-approved in restricted doses) at 2g/liter of water.",
      "Improve drainage to avoid stagnant water in ridges."
    ],
    chemicalControl: [
      "Spray Metalaxyl 8% + Mancozeb 64% (Ridomil Gold) @ 2g/liter of water.",
      "Alternate with Mancozeb 75% WP @ 600g/acre to prevent chemical resistance."
    ],
    prevention: [
      "Plant only certified disease-free seed tubers.",
      "Practice strict crop rotation (avoid Solanaceous crops like tomato, eggplant for 2 years).",
      "Harvest on bright dry sunny days and store in cool dry, ventilated spaces."
    ]
  },
  tomato_leaf_curl: {
    disease: "Tomato Yellow Leaf Curl Virus (TYLCV) / Whitefly attack",
    confidence: "88%",
    severity: "Medium",
    symptoms: [
      "Severe curling, cupping, and crumpling of young leaves upwards.",
      "Marked yellowing (chlorosis) of leaf margins.",
      "Dwarfism of plants with highly reduced flower and fruit setting."
    ],
    organicControl: [
      "Use Yellow Sticky Traps (20-25 traps per acre) at crop height to catch vector Whiteflies.",
      "Spray Neem Seed Kernel Extract (NSKE 5%) or fish-oil rosin soap @ 5g/liter.",
      "Release natural predators like lacewings or coccinellid beetles to feed on whitefly nymphs."
    ],
    chemicalControl: [
      "Spray Imidacloprid 17.8% SL @ 50 ml/acre or Thiamethoxam 25% WG @ 40g/acre to control the vector.",
      "Apply synthetic pyrethroids only in rotation to minimize whitefly resurgence."
    ],
    prevention: [
      "Erect white fly-proof nylon nets/mesh around nurseries.",
      "Keep the borders free from weed hosts (such as Parthenium or Datura).",
      "Install silver/reflective plastic mulches which repel whiteflies."
    ]
  }
};

// API: Live Mandi Market Prices (Realistic Dynamic Data)
app.get("/api/market-prices", (req, res) => {
  const mandiPrices = [
    { id: 1, crop: "Rice (Paddy - Jyoti)", market: "Khanna", state: "Punjab", minPrice: 2180, maxPrice: 2320, avgPrice: 2250, change: "+2.1%" },
    { id: 2, crop: "Wheat (Kalyan)", market: "Karnal", state: "Haryana", minPrice: 2275, maxPrice: 2450, avgPrice: 2360, change: "+1.5%" },
    { id: 3, crop: "Sugarcane", market: "Muzaffarnagar", state: "Uttar Pradesh", minPrice: 340, maxPrice: 375, avgPrice: 360, change: "Stable" },
    { id: 4, crop: "Cotton (Long Staple)", market: "Rajkot", state: "Gujarat", minPrice: 6800, maxPrice: 7500, avgPrice: 7150, change: "-0.8%" },
    { id: 5, crop: "Tea (Assam Black)", market: "Siliguri", state: "West Bengal", minPrice: 210, maxPrice: 340, avgPrice: 280, change: "+3.4%" },
    { id: 6, crop: "Coffee (Robusta Cherry)", market: "Chikmagalur", state: "Karnataka", minPrice: 145, maxPrice: 190, avgPrice: 172, change: "+1.2%" },
    { id: 7, crop: "Arecanut (Mangalore Chali)", market: "Shimoga", state: "Karnataka", minPrice: 42000, maxPrice: 48500, avgPrice: 45000, change: "-1.1%" },
    { id: 8, crop: "Coconut (Grade I)", market: "Kochi", state: "Kerala", minPrice: 1500, maxPrice: 1850, avgPrice: 1680, change: "Stable" },
    { id: 9, crop: "Banana (G9)", market: "Jalgaon", state: "Maharashtra", minPrice: 1200, maxPrice: 1650, avgPrice: 1450, change: "+4.2%" },
    { id: 10, crop: "Mango (Alphonso)", market: "Ratnagiri", state: "Maharashtra", minPrice: 3500, maxPrice: 5500, avgPrice: 4500, change: "+5.0%" },
    { id: 11, crop: "Potato (Jyoti)", market: "Agra", state: "Uttar Pradesh", minPrice: 1100, maxPrice: 1450, avgPrice: 1280, change: "-2.4%" },
    { id: 12, crop: "Onion (Nasik Red)", market: "Lasalgaon", state: "Maharashtra", minPrice: 1500, maxPrice: 2100, avgPrice: 1850, change: "-4.5%" },
    { id: 13, crop: "Tomato (Desi)", market: "Kolar", state: "Karnataka", minPrice: 900, maxPrice: 1350, avgPrice: 1150, change: "+12.1%" },
    { id: 14, crop: "Chilli (Guntur Sannam)", market: "Guntur", state: "Andhra Pradesh", minPrice: 18500, maxPrice: 22000, avgPrice: 20200, change: "+0.5%" },
    { id: 15, crop: "Groundnut (Pods)", market: "Junagadh", state: "Gujarat", minPrice: 5800, maxPrice: 6600, avgPrice: 6250, change: "+1.0%" },
    { id: 16, crop: "Soybean (Yellow)", market: "Indore", state: "Madhya Pradesh", minPrice: 4400, maxPrice: 4950, avgPrice: 4680, change: "-1.5%" },
    { id: 17, crop: "Turmeric (Erode Finger)", market: "Erode", state: "Tamil Nadu", minPrice: 11200, maxPrice: 13400, avgPrice: 12500, change: "+6.8%" },
    { id: 18, crop: "Mustard Seed", market: "Alwar", state: "Rajasthan", minPrice: 5100, maxPrice: 5550, avgPrice: 5350, change: "Stable" },
    { id: 19, crop: "Maize (Hybrid)", market: "Chhindwara", state: "Madhya Pradesh", minPrice: 1850, maxPrice: 2150, avgPrice: 2020, change: "+0.8%" },
    { id: 20, crop: "Ragi (Finger Millet)", market: "Tumkur", state: "Karnataka", minPrice: 3800, maxPrice: 4250, avgPrice: 4050, change: "+2.0%" }
  ];
  res.json({ mandiPrices });
});

// API: Weather with Farming Suggestions
app.get("/api/weather", (req, res) => {
  const region = (req.query.region as string) || "Punjab";
  
  // Custom weather data depending on region
  const weatherTemplates: Record<string, any> = {
    "Punjab": {
      current: { temp: 34, cond: "Sunny", humidity: 45, wind: 14, rainProb: 5 },
      forecast: [
        { day: "Today", temp: 34, cond: "Sunny", rainProb: 5 },
        { day: "Sun", temp: 35, cond: "Sunny", rainProb: 10 },
        { day: "Mon", temp: 33, cond: "Partly Cloudy", rainProb: 20 },
        { day: "Tue", temp: 30, cond: "Thundershowers", rainProb: 80 },
        { day: "Wed", temp: 29, cond: "Rainy", rainProb: 95 },
        { day: "Thu", temp: 31, cond: "Cloudy", rainProb: 40 },
        { day: "Fri", temp: 33, cond: "Sunny", rainProb: 15 }
      ],
      recommendations: [
        "Expect high rainfall on Tuesday and Wednesday. Postpone any pesticide spraying until Thursday.",
        "Ensure canal water gates are secured or drainage paths are clear to prevent waterlogging in low-lying crop blocks.",
        "Optimal conditions for manual weeding and preparing seedbeds for winter wheat crops in dry zones."
      ]
    },
    "Maharashtra": {
      current: { temp: 29, cond: "Rainy", humidity: 82, wind: 18, rainProb: 90 },
      forecast: [
        { day: "Today", temp: 29, cond: "Rainy", rainProb: 90 },
        { day: "Sun", temp: 28, cond: "Heavy Rain", rainProb: 95 },
        { day: "Mon", temp: 28, cond: "Rainy", rainProb: 85 },
        { day: "Tue", temp: 30, cond: "Cloudy", rainProb: 60 },
        { day: "Wed", temp: 31, cond: "Partly Cloudy", rainProb: 30 },
        { day: "Thu", temp: 32, cond: "Sunny", rainProb: 10 },
        { day: "Fri", temp: 32, cond: "Sunny", rainProb: 5 }
      ],
      recommendations: [
        "Heavy monsoon rain active. Avoid sprinkler irrigation to save power and water.",
        "Check for cotton root rot and drench soil with organic bio-fungicides if water logging occurs.",
        "Clear drainage channels in sugarcane and banana fields immediately."
      ]
    },
    "Karnataka": {
      current: { temp: 27, cond: "Cloudy", humidity: 75, wind: 15, rainProb: 40 },
      forecast: [
        { day: "Today", temp: 27, cond: "Cloudy", rainProb: 40 },
        { day: "Sun", temp: 28, cond: "Light Drizzle", rainProb: 50 },
        { day: "Mon", temp: 29, cond: "Partly Cloudy", rainProb: 30 },
        { day: "Tue", temp: 29, cond: "Cloudy", rainProb: 45 },
        { day: "Wed", temp: 28, cond: "Rainy", rainProb: 75 },
        { day: "Thu", temp: 27, cond: "Thundershowers", rainProb: 85 },
        { day: "Fri", temp: 29, cond: "Partly Cloudy", rainProb: 20 }
      ],
      recommendations: [
        "High humidity creates ideal environment for blast fungus on Arecanut and Paddy. Consider preventive organic neem sprays.",
        "Apply fertilizers during the dry window on Monday or Tuesday for best root absorption.",
        "Harvest early variety tomatoes if they are 80% ripe to avoid rain-related skin cracking."
      ]
    },
    "Tamil Nadu": {
      current: { temp: 36, cond: "Dry & Sunny", humidity: 38, wind: 11, rainProb: 2 },
      forecast: [
        { day: "Today", temp: 36, cond: "Sunny", rainProb: 2 },
        { day: "Sun", temp: 37, cond: "Sunny", rainProb: 0 },
        { day: "Mon", temp: 36, cond: "Sunny", rainProb: 5 },
        { day: "Tue", temp: 35, cond: "Partly Cloudy", rainProb: 15 },
        { day: "Wed", temp: 34, cond: "Partly Cloudy", rainProb: 10 },
        { day: "Thu", temp: 35, cond: "Sunny", rainProb: 2 },
        { day: "Fri", temp: 36, cond: "Sunny", rainProb: 5 }
      ],
      recommendations: [
        "Dry wave active. Maintain drip irrigation for coconut trees (approx. 80-100 liters/tree daily).",
        "Mulch coconut palm basins with dry leaves or coir pith to reduce moisture evaporation.",
        "Avoid applying urea directly during midday peak heat to prevent nitrogen volatilization loss."
      ]
    }
  };

  const data = weatherTemplates[region] || weatherTemplates["Punjab"];
  res.json(data);
});

// API: AI Soil Testing System Analysis
app.post("/api/soil-analysis", async (req, res) => {
  const { ph, nitrogen, phosphorus, potassium, moisture, organicCarbon, ec, uploadedReportText } = req.body;
  
  try {
    const ai = getGeminiClient();
    const prompt = `
      You are an expert Indian Soil Scientist and Agronomist. 
      Analyze the following soil test values and provide a highly practical, comprehensive advice report for an Indian farmer.
      
      SOIL PARAMETERS:
      - pH: ${ph || "Not provided"}
      - Nitrogen (N): ${nitrogen || "Not provided"} kg/acre
      - Phosphorus (P): ${phosphorus || "Not provided"} kg/acre
      - Potassium (K): ${potassium || "Not provided"} kg/acre
      - Moisture Level: ${moisture || "Not provided"}%
      - Organic Carbon (OC): ${organicCarbon || "Not provided"}%
      - Electrical Conductivity (EC): ${ec || "Not provided"} dS/m
      
      ADDITIONAL DATA FROM UPLOADED REPORT (if any):
      "${uploadedReportText || "None"}"
      
      Generate a JSON response that conforms STRICTLY to this TypeScript interface:
      interface SoilAnalysisResponse {
        healthScore: number; // 0-100 soil quality rating
        status: string; // e.g., "Highly Fertile", "Slightly Acidic & Nutrient Deficient", etc.
        analysis: string; // Clear, comprehensive paragraphs explaining what the soil lacks or is good at, the chemistry, and organic carbon level importance.
        recommendations: Array<{
          title: string; // Action title, e.g., "Incorporate Poultry Manure"
          description: string; // Precise quantities (e.g. 2 tons/acre), application method, and timing. Mention both organic manure (cow dung, compost, vermicompost, poultry manure, green manure, neem cake, fish manure, bone meal, etc.) and safe chemical options if necessary.
          type: "organic" | "chemical";
        }>;
        suitableCrops: Array<{
          name: string; // Crop Name (e.g. Rice, Wheat, Millets, Arecanut, Chilli) suitable for this soil and pH
          suitability: string; // Percentage value (e.g., "92%")
          yieldEst: string; // Estimated yield (e.g., "2.5 tons/acre" or "15 tons/acre")
          duration: string; // Growing duration (e.g. "120 days" or "10 months")
        }>;
      }
      
      Ensure all advice is practical for Indian smallholder farmers, naming local bio-fertilizers and organic manures. Return ONLY valid JSON, do not include markdown wrap (like \`\`\`json) or any pre/post text.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const parsedData = JSON.parse(response.text?.trim() || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Gemini Soil Analysis Error:", error);
    // If key is missing or API fails, return the robust simulated data as a fallback
    res.json({
      ...SIMULATED_SOIL_ANALYSIS,
      isSimulated: true,
      errorMsg: error.message === "GEMINI_API_KEY_MISSING" ? "Running in simulation mode (API Key not set)" : "AI analysis timed out. Showing typical recommendations."
    });
  }
});

// API: AI Crop Disease Detection
app.post("/api/disease-detection", async (req, res) => {
  const { cropName, base64Image, sampleId } = req.body;

  // Use pre-analyzed realistic data for sample images
  if (sampleId && SIMULATED_DISEASES[sampleId]) {
    return res.json(SIMULATED_DISEASES[sampleId]);
  }

  if (!base64Image) {
    return res.status(400).json({ error: "No image file or sample provided." });
  }

  try {
    const ai = getGeminiClient();
    // Prepare image part
    const matches = base64Image.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.*)$/);
    let mimeType = "image/jpeg";
    let data = base64Image;

    if (matches && matches.length === 3) {
      mimeType = matches[1];
      data = matches[2];
    }

    const imagePart = {
      inlineData: {
        mimeType,
        data
      }
    };

    const textPart = {
      text: `
        Analyze this crop leaf/plant image. The user suspects it has a pest or disease issue, and specifies the crop is: ${cropName || "Unknown Indian Crop"}.
        Identify the disease, pest attack, nutrient deficiency, or damage.
        
        Generate a JSON response conforming strictly to this TypeScript structure:
        interface DiseaseResponse {
          disease: string; // The primary disease/pest name (e.g. "Rice Blast", "Late Blight of Potato")
          confidence: string; // Percentage confidence, e.g., "89%"
          severity: "Low" | "Medium" | "High" | "Critical";
          symptoms: string[]; // List of visual symptoms observed in the image
          organicControl: string[]; // Natural, organic organic manures/sprays remedies (e.g., Neem oil, Cow urine spray, Trichoderma, Pseudomonas, Ash dusting)
          chemicalControl: string[]; // Safe chemical treatments and dosages (e.g., Carbendazim, Mancozeb)
          prevention: string[]; // Farming practices to prevent this disease in the future (crop rotation, spacing, certified seed selection)
        }
        
        Return ONLY valid JSON. Avoid markdown block styling. If the image does not seem to contain a plant, guess based on typical symptoms or identify it gracefully as 'Undetermined Leaf Spot' and guide the farmer.
      `
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json"
      }
    });

    const parsedData = JSON.parse(response.text?.trim() || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Gemini Disease Detection Error:", error);
    // Dynamic fallback based on crop requested
    let fallbackData = SIMULATED_DISEASES.rice_blast;
    if (cropName?.toLowerCase().includes("potato")) fallbackData = SIMULATED_DISEASES.potato_blight;
    else if (cropName?.toLowerCase().includes("tomato")) fallbackData = SIMULATED_DISEASES.tomato_leaf_curl;
    
    res.json({
      ...fallbackData,
      isSimulated: true,
      errorMsg: error.message === "GEMINI_API_KEY_MISSING" ? "Running in simulation mode (API Key not set)" : "AI detection timed out. Showing fallback analysis."
    });
  }
});

// API: AI Farming Assistant Chat
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages history." });
  }

  try {
    const ai = getGeminiClient();
    
    // Format messages for the API or pass as standard prompt context.
    // For simplicity, we compile the conversation into a prompt with a strong agricultural system instruction.
    const systemInstruction = `
      You are AgriNature AI, an advanced AI agricultural adviser designed specifically to support Indian farmers.
      You have deep expertise in:
      1. Crop growing schedules for Indian states, cropping seasons (Kharif, Rabi, Zaid).
      2. Soil testing interpretation (NPK, pH, electrical conductivity, organic carbon).
      3. Organic manures & bio-fertilizers: Cow dung, Vermicompost, Neem cake, green manure (Dhaincha, Sunnhemp), poultry/goat manure, fish meal, bone meal, bio-fertilizers like Azotobacter, Rhizobium.
      4. Irrigation schedules (Drip, Sprinkler, flood irrigation) and rainwater harvesting.
      5. Eco-friendly pest management (Neem seed kernel extract, sticky traps, biological controls) and chemical pesticides under safe dosages.
      6. Government schemes: PM-KISAN, PM Fasal Bima Yojana, Soil Health Card Scheme, solar pump subsidies.
      7. Dynamic market prices, crop storage methods, and climate resilient farming.
      
      Adopt a respectful, warm, encouraging, and humble tone. Speak clearly.
      If asked in English, answer in polite, clear English. Keep recommendations highly actionable and broken down into step-by-step numbers or bullets.
    `;

    // Map message history to Gemini content structure
    // Since we're using models.generateContent, we can feed the chat log
    const lastMessage = messages[messages.length - 1].content;
    const historyPrompt = messages.map(m => `${m.role === 'user' ? 'Farmer' : 'AgriNature AI'}: ${m.content}`).join("\n");
    
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `${historyPrompt}\n\nAgriNature AI:`,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    const reply = response.text || "I apologize, brother, I could not process your query at this moment. Let me know how else I can help with your crops or soil.";
    res.json({ content: reply });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    // Robust simulated farming helper replies based on user's query
    const lastQuery = messages[messages.length - 1]?.content?.toLowerCase() || "";
    let reply = "Hello, brother! I am running in simulation mode because the Gemini API key is not configured. However, I can advise you: For Indian soils, maintaining soil organic carbon above 0.5% is crucial. You can do this by adding 5 tons of Cow dung or Vermicompost per acre before the Kharif sowing. Let me know if you have questions about specific crops like rice, wheat, chilli, or sugarcane!";
    
    if (lastQuery.includes("rice") || lastQuery.includes("paddy")) {
      reply = "For Rice (Paddy), remember to prepare soil with 10-12 tons of compost per acre. Ideal pH is 5.5 to 6.5. Best sowing time is June (Kharif). Space seedlings at 20x15 cm and keep shallow water standing during active tillering. For organic pests, use Neem Seed Kernel Extract (5%) spray against leaf folders.";
    } else if (lastQuery.includes("fertilizer") || lastQuery.includes("urea") || lastQuery.includes("manure")) {
      reply = "A sustainable fertilizer schedule mixes organic manure and bio-fertilizers. Use Azotobacter for non-legumes (wheat, rice) and Rhizobium for pulses to fix atmospheric nitrogen. Apply Neem Cake at 100 kg/acre to prevent nitrogen loss and control subterranean pests naturally!";
    } else if (lastQuery.includes("pm-kisan") || lastQuery.includes("scheme")) {
      reply = "Under the PM-KISAN scheme, eligible landholding farmer families receive direct income support of ₹6,000 per year in three equal installments of ₹2,000. You can register on the PM-KISAN portal using your Aadhaar Card, Land Registry documents, and Bank Passbook.";
    }

    res.json({ content: reply, isSimulated: true });
  }
});

// Vite middleware and static asset serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AgriNature AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
