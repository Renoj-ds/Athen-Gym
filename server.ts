import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Enquiry
  app.post("/api/enquire", (req, res) => {
    const { name, phone, message } = req.body;
    console.log("New Enquiry Received:", { name, phone, message });
    
    const messageText = `*New Gym Enquiry*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Message:* ${message || "No message provided"}`;
    
    res.json({ 
      success: true, 
      message: "Enquiry received! Redirecting to WhatsApp...",
      whatsappLink: `https://wa.me/916384668545?text=${encodeURIComponent(messageText)}`
    });
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
