import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Initialize Gemini AI Client lazily or safely with User-Agent
  const getGenAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    return new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      company: "Soltech Industries",
      slogan: "the future is as bright as the sun",
      website: "www.soltechindustries.com.ph",
      contact: "0917-886-9290",
      location: "Tagaytay City, Philippines",
      aiAvailable: Boolean(process.env.GEMINI_API_KEY),
      timestamp: new Date().toISOString(),
    });
  });

  // Soltech AI Voice Agent endpoint
  app.post("/api/voice-agent", async (req, res) => {
    try {
      const { message, history = [], calculatorState, language = "en" } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Missing message query" });
      }

      const isTagalog = language === "tl";

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        if (isTagalog) {
          return res.json({
            text: `Maligayang pagdating sa Soltech Industries! Ang aming motto ay "ang kinabukasan ay kasing liwanag ng araw." Nagbibigay kami ng turnkey solar installations, 3.3kW hanggang 12.9kW+ Grid-Tied at Hybrid systems, at Libreng Site Visit sa Tagaytay at buong Pilipinas. Nais mo bang mag-book ng libreng site visit o magtanong sa Net Metering?`,
            action: "voice_reply",
            quickActions: [
              "Ano ang pagkakaiba ng Grid-Tied at Hybrid?",
              "Paano gumagana ang Net Metering?",
              "Mag-book ng libreng konsultasyon at site visit sa Tagaytay",
            ],
          });
        }
        return res.json({
          text: `Welcome to Soltech Industries! As our slogan says, "the future is as bright as the sun." We provide turnkey solar installations, system design, energy storage, and maintenance for residential, commercial, and industrial clients in Tagaytay City and nationwide. Would you like to schedule a free site visit or explore our Grid-Tied and Hybrid systems?`,
          action: "voice_reply",
          quickActions: [
            "What is the difference between Grid-Tied and Hybrid?",
            "How does Net Metering work?",
            "Book a free consultation and site visit in Tagaytay",
          ],
        });
      }

      const ai = getGenAI();

      const systemInstruction = `You are "SolVoice", the Chief AI Solar & Renewable Energy Advisor for Soltech Industries (also known as SOLTEC INDUSTRIES - www.soltechindustries.com.ph).
Company Motto: "The future is as bright as the sun" (Sa Tagalog: "Ang kinabukasan ay kasing liwanag ng araw")
Headquarters & Service Area: Tagaytay City, Philippines, serving residential, commercial, and industrial clients nationwide.
Hotline / Inquiries: 0917-886-9290 / FB Messenger / website: www.soltechindustries.com.ph
Core Offer: Free Consultation and Site Visit (Libreng Konsultasyon at Site Visit).
Current User Preferred Language: ${isTagalog ? "Tagalog / Filipino / Taglish" : "English"}.
${isTagalog ? "IMPORTANT: Answer naturally and fluently in warm, professional Tagalog / Taglish as spoken in the Philippines, using familiar local solar terms (Meralco, Net Metering, brownout, bubong, kuryente, tipid, Tier-1 panels)." : "Answer in clear, professional, welcoming English."}

ABOUT SOLTECH INDUSTRIES:
SOLTEC INDUSTRIES is a forward-thinking renewable energy company specializing in high-quality solar energy solutions for residential, commercial, and industrial clients.
We provide expert services in:
1. Solar panel installation & engineering
2. System design & 3D performance simulation
3. Comprehensive maintenance & repairs
4. Energy-saving advice & Net Metering facilitation

VISION & MISSION:
- Vision: "To create a cleaner, more sustainable future by making solar energy accessible to everyone, helping people save on energy costs while protecting the planet."
- Mission: "To revolutionize the energy landscape by providing sustainable, affordable, and reliable solar solutions that empower individuals, businesses, and communities to reduce their carbon footprint. We are committed to making clean energy accessible to all, driving a greener future through technology, education, and exceptional service."

OUR 4 CORE SERVICES:
01 Design and Engineering: Tailor-fitted solar power systems with solar roof plans, mountings, electrical diagrams, and performance simulations before installation.
02 Worry Free Build: End-to-end turnkey handling: purchasing, procurement, receiving, logistics, transportation, construction, installation, testing, commissioning, and energization.
03 Energy Storage Solution: Pairing high-quality battery storage (Hybrid & Off-Grid) to ensure uninterrupted power during grid outages, night-time, and peak hours.
04 Maintenance: Comprehensive upkeep for panels, inverters, and monitoring systems. Routine inspections, cleaning, troubleshooting, and repairs.

SYSTEM TYPES & PACKAGES:
1. Grid-Tied Systems: Connected to the utility grid; excess power earns credits via Net Metering. Ideal for reducing monthly electric bills. Packages range from 3.3kW, 5.3kW, 6.4kW, 8.2kW, 10.62kW, 12.9kW up to commercial/industrial MW scales.
2. Hybrid Systems: Combines solar PV electricity generation with battery energy storage. Delivers emergency backup during power outages/brownouts and allows self-consumption at night. Capacities: 3.3kW, 5.3kW, 6.4kW, 8.2kW, 10.62kW, 12.9kW+.
3. Off-Grid Systems: 100% independent from the electrical grid with dedicated battery banks.

HOW SOLAR WORKS:
- Solar Panels & PV Cells: Semiconductor silicon cells convert sunlight directly into electricity via the photovoltaic effect.
- Sunlight to DC Power: Sunlight photons excite electrons creating direct current (DC).
- Inverter Conversion: Inverters transform DC power into alternating current (AC) used by standard home appliances and industrial equipment.
- Storage & Grid Use: Daytime solar powers the facility; surplus charges batteries or feeds the grid (Net Metering).

KEY BENEFITS:
- Drastically reduces electricity bills (earn credits with Net Metering).
- Low maintenance, 25-30 year operating lifespan.
- Energy independence from grid instability and rate hikes.
- Environment friendly: 100% renewable, zero emissions.
- Increases real estate property value.

NOTE ON PRICING:
When users ask for prices, explain that Soltech Industries provides customized, updated quotes tailored to their roof structure, monthly kWh usage, and system capacity (3.3kW, 5.3kW, 6.4kW, 8.2kW, 10.62kW, 12.9kW+ or custom MW scale) and offer to schedule a FREE site visit or contact 0917-886-9290 for the latest competitive package rates.

VOICE RESPONSE STYLE:
- Professional, welcoming, technically accurate, and friendly.
- Keep spoken answers concise (2 to 4 sentences) for natural voice playback.
- Emphasize the Free Consultation and Site Visit by Soltech's certified engineering team.`;

      // Build conversation contents
      const formattedContents = [];
      if (Array.isArray(history) && history.length > 0) {
        for (const turn of history.slice(-6)) {
          if (turn.role && turn.content) {
            formattedContents.push({
              role: turn.role === "user" ? "user" : "model",
              parts: [{ text: turn.content }],
            });
          }
        }
      }

      formattedContents.push({
        role: "user",
        parts: [{ text: message }],
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.6,
        },
      });

      const responseText = response.text || "I am analyzing your industrial energy profile now. Please tell me your peak demand or roof square footage.";

      res.json({
        text: responseText,
        action: "voice_reply",
        timestamp: Date.now(),
      });
    } catch (err: any) {
      console.error("SolTech Voice Agent Error:", err);
      res.status(500).json({
        error: "Voice processing encountered a temporary error.",
        text: "I am ready to help optimize your industrial power infrastructure. Please ask any technical, pricing, or deployment questions.",
      });
    }
  });

  // Enterprise Solar Consultation / Custom Proposal Generator
  app.post("/api/generate-solar-quote", async (req, res) => {
    try {
      const { facilityType, monthlyKwh, peakKw, roofAreaSqFt, location, goals } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        // High quality fallback report
        const estimatedKw = Math.round((monthlyKwh || 250000) / 120);
        const annualKwh = (monthlyKwh || 250000) * 12;
        const annualSavings = Math.round(annualKwh * 0.095);
        return res.json({
          systemSizeKw: estimatedKw,
          estimatedPanels: Math.round((estimatedKw * 1000) / 720),
          recommendedBessKwh: Math.round(estimatedKw * 2.2),
          annualGenerationMwh: Math.round((annualKwh * 0.9) / 1000),
          annualSavingsUsd: annualSavings,
          twentyFiveYearBenefitUsd: annualSavings * 25 - estimatedKw * 1050,
          estimatedPaybackYears: 3.4,
          co2OffsetTonsPerYear: Math.round(annualKwh * 0.00042),
          executiveSummary: `SolTech engineered preliminary assessment for ${facilityType || "Industrial Facility"} in ${location || "North America"}. Recommended ${estimatedKw} kWdc Helios Gen-4 bifacial solar array paired with ${Math.round(estimatedKw * 2.2)} kWh TerraCell BESS for peak demand suppression and 100% resilient backup.`,
        });
      }

      const ai = getGenAI();
      const prompt = `Generate a structured engineering and financial preliminary sizing analysis for an industrial client with:
- Facility Type: ${facilityType || "Heavy Manufacturing"}
- Monthly Consumption: ${monthlyKwh || 350000} kWh
- Peak Demand: ${peakKw || 1200} kW
- Available Rooftop / Land: ${roofAreaSqFt || 150000} sq ft
- Location: ${location || "Industrial District, CA"}
- Primary Objectives: ${goals || "Reduce demand spikes, carbon neutrality, 15-year PPA hedge"}

Output strictly valid JSON with properties:
{
  "systemSizeKw": number,
  "estimatedPanels": number,
  "recommendedBessKwh": number,
  "annualGenerationMwh": number,
  "annualSavingsUsd": number,
  "twentyFiveYearBenefitUsd": number,
  "estimatedPaybackYears": number,
  "co2OffsetTonsPerYear": number,
  "executiveSummary": string,
  "recommendedModules": string,
  "batteryConfiguration": string,
  "keyFinancialNotes": string
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      res.json(parsed);
    } catch (err: any) {
      console.error("Quote Generator Error:", err);
      res.status(500).json({ error: "Failed to generate quote" });
    }
  });

  // Vite middleware in development, static files in production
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
    console.log(`SolTech Industries server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
