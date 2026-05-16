import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import Stripe from "stripe";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY) 
  : null;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // AI Recommendation Endpoint
  app.post("/api/recommendations", async (req, res) => {
    try {
      const { preferences } = req.body;
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are StayFinder X's premium AI concierge. Based on these user preferences: "${preferences}", recommend 3 futuristic luxury hotels. For each, provide a name, a brief cinematic description, and key futuristic features. Format as JSON.`,
        config: {
          responseMimeType: "application/json",
        }
      });
      res.json(JSON.parse(response.text));
    } catch (error: any) {
      console.error("AI Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // AI Trip Planner (Chat)
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: "You are the premium 'StayFinder X' travel assistant. You help users plan their dream futuristic trips. Be sophisticated, helpful, and concise.",
        }
      });
      
      let lastResponse = "";
      for (const msg of messages) {
        const result = await chat.sendMessage({ message: msg.content });
        lastResponse = result.text;
      }
      
      res.json({ content: lastResponse });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Stripe Payment (Mock/Skeleton)
  app.post("/api/create-payment-intent", async (req, res) => {
    if (!stripe) {
      return res.status(400).json({ error: "Stripe is not configured. Please add STRIPE_SECRET_KEY to Secrets." });
    }
    try {
      const { amount } = req.body;
      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency: "usd",
        automatic_payment_methods: { enabled: true },
      });
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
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
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
