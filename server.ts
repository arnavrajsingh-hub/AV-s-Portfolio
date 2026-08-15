import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for AI Contact
  app.post("/api/contact", async (req, res) => {
    try {
      const { message } = req.body;
      
      // 1. Get textual response grounded in Google Search
      const textResponse = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { role: "user", parts: [{ text: "You are the AI assistant for Arnav, a cinematic UI/UX designer. Be brief, premium, and mysterious. Use search to answer accurately if needed. The user says: " + message }] }
        ],
        config: {
          tools: [{ googleSearch: {} }]
        }
      });

      const replyText = textResponse.text || "I am currently unavailable.";

      // 2. Convert text to speech
      let audioBase64 = null;
      try {
        const audioResponse = await ai.models.generateContent({
          model: "gemini-3.1-flash-tts-preview",
          contents: [{ role: "user", parts: [{ text: replyText }] }],
        });

        const audioPart = audioResponse.candidates?.[0]?.content?.parts?.find(p => p.inlineData?.mimeType?.startsWith('audio/'));
        if (audioPart && audioPart.inlineData) {
          audioBase64 = `data:${audioPart.inlineData.mimeType};base64,${audioPart.inlineData.data}`;
        }
      } catch (e) {
        console.error("TTS error:", e);
      }

      res.json({ text: replyText, audio: audioBase64 });
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const path = await import("path");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
