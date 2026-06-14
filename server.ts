import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client Lazily/Safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("GEMINI_API_KEY is not defined. AI Chat functions will run in simulator fallback mode.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// In-Memory Database for Contact leads, Dynamic Projects and Company Settings
interface CompanyConfig {
  name: string;
  tagline: string;
  description: string;
  experience: string;
  completedProjects: number;
  clients: number;
  email: string;
  phone: string;
  address: string;
  themeColor: string;
}

let companyConfig: CompanyConfig = {
  name: "KIPTO",
  tagline: "Modern Websites, AI Apps & Digital Solutions",
  description: "KIPTO creates premium modern websites, AI applications, responsive UI/UX and scalable full stack solutions for businesses.",
  experience: "1.5+ Years",
  completedProjects: 5,
  clients: 99.2,
  email: "kipto2007@gmail.com",
  phone: "+91 8838990539",
  address: "Chidambaram, Tamil Nadu, India",
  themeColor: "#7c3aed"
};

interface ContactLead {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "new" | "replied" | "archived";
  createdAt: string;
}

interface ProjectData {
  id: string;
  name: string;
  technology: string[];
  description: string;
  image: string;
  featured: boolean;
  category: "Web App" | "AI Mobile" | "Design" | "Software";
}

// Seed the DB with initial values
let leads: ContactLead[] = [
  {
    id: "lead-1",
    name: "Syed Shahul Ameeth.R",
    email: "syedshahulameeth@gmail.com",
    subject: "E-commerce Website Request",
    message: "KIPTO delivered a great website for my retail shop last week! Looking forward to work with you on the next app.",
    status: "replied",
    createdAt: new Date().toISOString()
  },
  {
    id: "lead-2",
    name: "Syed Ameer.R",
    email: "syedameer@kipto.company",
    subject: "AI Automation Collaboration",
    message: "Interested in integrating Gemini bots into our current customer support channels. Let us discuss the timeline.",
    status: "new",
    createdAt: new Date().toISOString()
  }
];

let projects: ProjectData[] = [
  {
    id: "project-tanstack-start",
    name: "TanStack Start Application",
    technology: ["TanStack Start", "TypeScript", "Cloudflare Workers"],
    description: "High-performance full-stack web application built using TanStack Start framework, deployed to Cloudflare Workers at tanstack-start-app.ameersyed1226.workers.dev",
    image: "https://ik.imagekit.io/mc0i0aav7i/31b6b762-e810-46b5-9b20-8183ac37a2b2.png",
    featured: true,
    category: "Web App"
  },
  {
    id: "project-cakebro",
    name: "CakeBro Storefront",
    technology: ["React", "Vercel", "Tailwind CSS"],
    description: "Premium online bakery order platform and interactive custom cake designer dashboard, live at cakebro-5.vercel.app",
    image: "https://ik.imagekit.io/mc0i0aav7i/470919870_630675409314291_6491905589466496014_n.jpg",
    featured: true,
    category: "Web App"
  },
  {
    id: "project-1",
    name: "Restaurant Website",
    technology: ["Next.js", "MongoDB", "Node.js"],
    description: "A premium responsive restaurant landing page & table booking system styled with cozy warm animations.",
    image: "/projects/restaurant.jpg",
    featured: true,
    category: "Web App"
  },
  {
    id: "project-2",
    name: "AI Chat Platform",
    technology: ["OpenAI API", "React", "Gemini API"],
    description: "Real-time semantic chat playground with streaming capabilities, user personalities, and search grounding.",
    image: "/projects/ai-chat.jpg",
    featured: true,
    category: "AI Mobile"
  },
  {
    id: "project-3",
    name: "Business Dashboard",
    technology: ["MERN Stack", "Tailwind CSS", "Recharts"],
    description: "Enterprise analytics monitor displaying sales funnel, user engagement, real-time logging, and invoice grids.",
    image: "/projects/dashboard.jpg",
    featured: true,
    category: "Web App"
  }
];

// Initial projects backup for reset feature
const INITIAL_PROJECTS = [...projects];

interface TestimonialData {
  id: string;
  text: string;
  authorName: string;
  authorRole: string;
  avatarInitials: string;
}

let testimonials: TestimonialData[] = [
  {
    id: "testimonial-1",
    text: "delivered an amazing modern website with smooth UI. Our customer inquiries surged by 60% within weeks of deploying the new interactive menu and booking interface. Outstanding service!",
    authorName: "Syed Shahul Ameeth.R",
    authorRole: "CEO, KIPTO",
    avatarInitials: "SA"
  },
  {
    id: "testimonial-2",
    text: "Professional team and fast project delivery. The integrated AI assistance module gives our platform an elite touch, answering queries instantly. Absolute visual craftsmen. Highly recommend for high-growth tech!",
    authorName: "Syed Ameer.R",
    authorRole: "Co-CEO, KIPTO",
    avatarInitials: "SA"
  }
];

const INITIAL_TESTIMONIALS = [...testimonials];

// --- API ROUTES ---

// Company Config API
app.get("/api/company", (req, res) => {
  res.json(companyConfig);
});

app.post("/api/company", (req, res) => {
  const { name, tagline, description, experience, completedProjects, clients, email, phone, address, themeColor } = req.body;
  
  if (!name) {
    return res.status(400).json({ error: "Company name is required." });
  }

  companyConfig = {
    name: name,
    tagline: tagline || "Modern Websites, AI Apps & Digital Solutions",
    description: description || "",
    experience: experience || "5+ Years",
    completedProjects: Number(completedProjects) || 0,
    clients: Number(clients) || 0,
    email: email || "hello@kipto.in",
    phone: phone || "+91 9876543210",
    address: address || "Salem, Tamil Nadu, India",
    themeColor: themeColor || "#7c3aed"
  };

  res.json({ success: true, company: companyConfig });
});

// Chat Endpoint
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid context or messages structure." });
  }

  const systemInstruction = `You are ${companyConfig.name}'s official AI executive assistant, a premium Web Developer & AI Applications Company based in ${companyConfig.address}.
Here are the corporate details of ${companyConfig.name}:
- Tagline: "${companyConfig.tagline}"
- Location: ${companyConfig.address}.
- Contacts: Phone: ${companyConfig.phone}, Email: ${companyConfig.email}
- Experience: ${companyConfig.experience}, ${companyConfig.completedProjects}+ Completed Projects, ${companyConfig.clients}+ Clients
- Leadership:
  * Syed Shahul Ameeth.R (CEO)
  * Syed Ameer.R (Co-CEO)
- Core Services:
  1. Frontend Development (React.js, Next.js, Tailwind CSS)
  2. Backend Development (Node.js, Express.js, MongoDB)
  3. AI Integration (ChatGPT, AI Automation & Smart Bots, Gemini API)
  4. UI/UX Design (Modern Mobile Friendly Interfaces in Tailwind)
  5. E-Commerce Development (Online Store with Admin Dashboard)
  6. SEO Optimization (High Performance & Google Ranking)
- Core Team Specializations: React, Next.js, Tailwind, Node.js, Express, MongoDB, Framer Motion.
- Pricing Guidelines: Simple web profiles start at ₹15,000. Full-stack portals are ₹35,000 - ₹50,000. High-performance AI applications range from ₹60,000 to ₹1,200,000 depending on complexity.

Be direct, highly professional, exciting, and friendly.
Provide detailed answers when asked about services, and advise them to use the interactive 'Hire Us / Get Started' form or the 'Contact' page if they want a formal invoice or design proposal! Give practical suggestions and outline how ${companyConfig.name} solves their specific business challenges. Respond with sleekly formatted answers including brief bullet points.`;

  try {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      // Fallback: Mock AI responding intelligently
      const userMsg = messages[messages.length - 1]?.text || "";
      let reply = `Hello! It is great to hear from you. Regarding "${userMsg}", ${companyConfig.name} specializes in modern full-stack websites, custom databases, and high-performance interactive interfaces! Since the developer server is in local preview sandbox, I'm delighted to assist you. Let's arrange a dedicated strategy call or use our dynamic contact sheet!`;
      
      if (userMsg.toLowerCase().includes("price") || userMsg.toLowerCase().includes("cost")) {
        reply = `${companyConfig.name} offers highly tailored plans! Typically, standard web showcases start around ₹15,000. Full-stack business portals with admin panels sit at ₹35,000 - ₹50,000, and fully custom AI-powered web environments range upwards. Let us know your timeline so we can adjust!`;
      } else if (userMsg.toLowerCase().includes("tech") || userMsg.toLowerCase().includes("stack")) {
        reply = `We are experts in Next.js, React, Node.js, MongoDB, Tailwind CSS, and advanced AI agent models such as Gemini 3-series. This delivers ultra-fast rendering speeds and flawless responsive design at ${companyConfig.name}!`;
      }

      return res.json({ text: reply });
    }

    // Call actual Gemini API safely
    const ai = getGeminiClient();

    // Map incoming client messages to Gemini content format.
    // Client has array: [{ sender: 'user'|'ai', text: '...' }]
    const formattedContents = messages.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini API Error in /api/chat:", err);
    res.status(500).json({
      error: "Error contacting KIPTO's AI server.",
      details: err.message,
    });
  }
});

// Contact Leads API
app.get("/api/leads", (req, res) => {
  res.json(leads);
});

app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email and message are required." });
  }

  const newLead: ContactLead = {
    id: `lead-${Date.now()}`,
    name,
    email,
    subject: subject || "Website Consultation Inquiry",
    message,
    status: "new",
    createdAt: new Date().toISOString()
  };

  leads.unshift(newLead);
  res.status(201).json({ success: true, lead: newLead });
});

app.patch("/api/leads/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const lead = leads.find((l) => l.id === id);
  if (!lead) {
    return res.status(404).json({ error: "Lead not found." });
  }

  if (status) {
    lead.status = status;
  }

  res.json({ success: true, lead });
});

app.delete("/api/leads/:id", (req, res) => {
  const { id } = req.params;
  leads = leads.filter((l) => l.id !== id);
  res.json({ success: true });
});

// Projects API
app.get("/api/projects", (req, res) => {
  res.json(projects);
});

app.post("/api/projects", (req, res) => {
  const { name, technology, description, image, category, featured } = req.body;
  if (!name || !description) {
    return res.status(400).json({ error: "Name and description are required." });
  }

  const newProj: ProjectData = {
    id: `project-${Date.now()}`,
    name,
    technology: Array.isArray(technology) ? technology : [technology || "React"],
    description,
    image: image || "/projects/dashboard.jpg",
    featured: featured === undefined ? true : featured,
    category: category || "Web App"
  };

  projects.push(newProj);
  res.status(201).json({ success: true, project: newProj });
});

app.delete("/api/projects/:id", (req, res) => {
  const { id } = req.params;
  projects = projects.filter((p) => p.id !== id);
  res.json({ success: true });
});

app.post("/api/projects/reset", (req, res) => {
  projects = [...INITIAL_PROJECTS];
  res.json({ success: true, projects });
});

app.put("/api/projects/:id", (req, res) => {
  const { id } = req.params;
  const { name, technology, description, image, category, featured } = req.body;
  if (!name || !description) {
    return res.status(400).json({ error: "Name and description are required." });
  }

  const projIndex = projects.findIndex((p) => p.id === id);
  if (projIndex === -1) {
    return res.status(404).json({ error: "Project/Template not found." });
  }

  projects[projIndex] = {
    id,
    name,
    technology: Array.isArray(technology) ? technology : [technology || "React"],
    description,
    image: image || "/projects/dashboard.jpg",
    featured: featured === undefined ? true : featured,
    category: category || "Web App"
  };

  res.json({ success: true, project: projects[projIndex] });
});

// Testimonials API
app.get("/api/testimonials", (req, res) => {
  res.json(testimonials);
});

app.post("/api/testimonials", (req, res) => {
  const { text, authorName, authorRole, avatarInitials } = req.body;
  if (!text || !authorName) {
    return res.status(400).json({ error: "Feedback text and author name are required." });
  }

  const newTestimonial: TestimonialData = {
    id: `testimonial-${Date.now()}`,
    text,
    authorName,
    authorRole: authorRole || "Client Partner",
    avatarInitials: avatarInitials || authorName.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
  };

  testimonials.push(newTestimonial);
  res.status(201).json({ success: true, testimonial: newTestimonial });
});

app.put("/api/testimonials/:id", (req, res) => {
  const { id } = req.params;
  const { text, authorName, authorRole, avatarInitials } = req.body;
  if (!text || !authorName) {
    return res.status(400).json({ error: "Feedback text and author name are required." });
  }

  const index = testimonials.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Testimonial not found." });
  }

  testimonials[index] = {
    id,
    text,
    authorName,
    authorRole: authorRole || "Client Partner",
    avatarInitials: avatarInitials || authorName.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
  };

  res.json({ success: true, testimonial: testimonials[index] });
});

app.delete("/api/testimonials/:id", (req, res) => {
  const { id } = req.params;
  testimonials = testimonials.filter((t) => t.id !== id);
  res.json({ success: true });
});

app.post("/api/testimonials/reset", (req, res) => {
  testimonials = [...INITIAL_TESTIMONIALS];
  res.json({ success: true, testimonials });
});

// Setup dev server frontend middleware or static build files
async function setupViteStatic() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server loaded in middleware mode.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`KIPTO Full-Stack Server listening on http://0.0.0.0:${PORT}`);
  });
}

setupViteStatic();
