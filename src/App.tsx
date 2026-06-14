import React, { useState, useEffect, useRef } from "react";
const kiptoLogo = "https://ik.imagekit.io/mc0i0aav7i/0c2b3f91-6998-4846-85ee-5d8cfc681a1a.png";
import { 
  Cpu, 
  Sparkles, 
  Globe, 
  Database, 
  Layout, 
  ShoppingBag, 
  TrendingUp, 
  Send, 
  Check, 
  Loader2, 
  Menu, 
  X, 
  MessageSquare, 
  Phone, 
  Mail, 
  MapPin, 
  Plus, 
  Trash2, 
  Settings, 
  Edit3, 
  ArrowRight, 
  ExternalLink, 
  Lock, 
  RefreshCw, 
  Award, 
  Briefcase, 
  Users, 
  CheckCircle,
  Code,
  Github,
  Linkedin,
  Instagram,
  Facebook,
  ChevronRight,
  User,
  Activity,
  Calendar,
  Layers,
  BarChart3,
  Sun,
  Moon,
  Smartphone,
  Video,
  Mic
} from "lucide-react";

// Types corresponding to server layout
export interface Project {
  id: string;
  name: string;
  technology: string[];
  description: string;
  image: string;
  featured: boolean;
  category: "Web App" | "AI Mobile" | "Design" | "Software";
}

export interface Testimonial {
  id: string;
  text: string;
  authorName: string;
  authorRole: string;
  avatarInitials: string;
}

export interface ContactLead {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "new" | "replied" | "archived";
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

const getProjectLink = (proj: any) => {
  if (!proj) return null;
  const desc = proj.description || "";
  const match = desc.match(/(https?:\/\/[^\s,;()"'<>]+)/i);
  if (match) {
    return match[0];
  }
  if (desc.includes("cakebro-5.vercel.app")) {
    return "https://cakebro-5.vercel.app";
  }
  if (desc.includes("tanstack-start-app.ameersyed1226.workers.dev")) {
    return "https://tanstack-start-app.ameersyed1226.workers.dev";
  }
  if (proj.name.toLowerCase().includes("cakebro")) {
    return "https://cakebro-5.vercel.app";
  }
  return null;
};

export default function App() {
  // Navigation & UI States
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("darkMode");
    return saved === "true";
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  const [activeMenu, setActiveMenu] = useState("Home");
  const [selectedPricingService, setSelectedPricingService] = useState<string>("webdev");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAdminConsole, setShowAdminConsole] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");

  // Brand Company Configuration State (dynamically fetched)
  const [company, setCompany] = useState({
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
  });

  // State for editing company brand inside Admin Portal
  const [editCompanyForm, setEditCompanyForm] = useState({ ...company });

  // AI Assistant Chatbot States
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  // Initialize Welcome message once company state is verified
  useEffect(() => {
    setChatMessages([
      {
        id: "welcome",
        sender: "ai",
        text: `👋 Hello! I am ${company.name}'s AI Assistant. Ask me about our services, project costs, React/Next.js frameworks, or ${company.address.split(",")[0]} office details! How can I help you today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [company.name, company.address]);

  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Dynamic Portfolio States
  const [projectsList, setProjectsList] = useState<Project[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [projectsLoading, setProjectsLoading] = useState(true);

  // Dynamic Testimonials States
  const [testimonialsList, setTestimonialsList] = useState<Testimonial[]>([]);
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);

  // Edit Mode States
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);

  // Testimonial Form State
  const [newTestimonialForm, setNewTestimonialForm] = useState({
    text: "",
    authorName: "",
    authorRole: "",
    avatarInitials: ""
  });
  const [testimonialCreating, setTestimonialCreating] = useState(false);
  const [testimonialMessage, setTestimonialMessage] = useState("");

  // Client leads state
  const [leadsList, setLeadsList] = useState<ContactLead[]>([]);
  const [leadsLoading, setLeadsLoading] = useState(true);

  // Inbound Inquiry Contact Sheet States
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState("");

  // Create Project State in Admin Control
  const [newProjectForm, setNewProjectForm] = useState({
    name: "",
    technology: "",
    description: "",
    image: "",
    category: "Web App" as const,
    featured: true
  });
  const [projectCreating, setProjectCreating] = useState(false);
  const [projectMessage, setProjectMessage] = useState("");

  // Filter Categories for Project Grid
  const categories = ["All", "Web App", "AI Mobile", "Design", "Software"];

  // Static pricing packages for each service line
  const pricingServices = [
    {
      id: "webdev",
      name: "Website Development",
      shortName: "Website Dev",
      description: "Sleek portfolios, professional responsive business sites, and highly custom full-stack solutions.",
      iconName: "Globe",
      plans: {
        basic: {
          name: "Basic Website Package",
          price: "₹15,000 - ₹25,000",
          delivery: "⚡ 5 Pages",
          description: "Basic website package ₹15,000 la start agum. Small business, bakery, shop, startup-ku suitable-ah irukum.",
          features: [
            "5 Pages custom layout",
            "Fully Mobile Responsive UI",
            "Interactive Contact Form",
            "Basic Search Engine Indexing (SEO)",
            "Lighting-Fast Page/Asset Loading"
          ]
        },
        premium: {
          name: "Premium Website Package",
          price: "₹40,000 - ₹75,000",
          delivery: "⚡ 10–15 Pages",
          popular: true,
          description: "Premium package businesses scale panna use agum. Professional branding and lead generation focus pannuvom.",
          features: [
            "10–15 Professional Pages",
            "Premium custom UI/UX Design",
            "Advanced SEO Optimization Setup",
            "Dynamic Blog Setup integration",
            "Sleek Active WhatsApp Integration",
            "Comprehensive Analytics & Tracking Setup"
          ]
        },
        advance: {
          name: "Advanced Website Package",
          price: "₹1,00,000+",
          delivery: "⚡ Enterprise UI",
          description: "Custom high-performance web applications built from scratch with databases and admin dashboards.",
          features: [
            "Custom Web App engineering",
            "Interactive Admin Dashboard Panel",
            "Robust API Integration backend",
            "Advanced Smart AI Features integration",
            "Complete CRM system hookups",
            "Advanced Enterprise Layer Security"
          ]
        }
      },
      yearlySupport: {
        price: "₹5,000",
        description: "Yearly Active Performance & Security Maintenance",
        features: [
          "Regular package configuration reviews",
          "24/7 prioritized system repairs and fixes",
          "Up to 3 minor design/copy layout adjustments monthly",
          "Continuous visual alignment checks"
        ]
      }
    },
    {
      id: "appdev",
      name: "Mobile App Development",
      shortName: "Mobile App",
      description: "Custom native and hybrid apps built for extreme scale, offline synchronization, and push messaging.",
      iconName: "Smartphone",
      plans: {
        basic: {
          name: "Basic App Package",
          price: "₹50,000 - ₹80,000",
          delivery: "⚡ Native Android",
          description: "Perfect for single platform core requirements, utility setups, and quick validation testing.",
          features: [
            "Android App Dedicated Build",
            "Basic Features & layout flow",
            "Secure email/password Login System",
            "Responsive Admin Panel interface"
          ]
        },
        premium: {
          name: "Premium App Package",
          price: "₹1,50,000 - ₹3,00,000",
          delivery: "⚡ Android + iOS Dual",
          popular: true,
          description: "High-end multi-platform app with payment gateways, push notifications, and detailed user insights.",
          features: [
            "Android + iOS cross-platform compilation",
            "Premium high-fidelity interface UI",
            "Secure Payment Gateway integration",
            "Instant Push Notifications pipeline",
            "Integrated App Analytics setup"
          ]
        },
        advance: {
          name: "Advanced App Package",
          price: "₹3,00,000+",
          delivery: "⚡ Full Scalable",
          description: "Highly customized systems, maximum load tolerance, background services, and smart AI capabilities.",
          features: [
            "Custom features & tailored micro-interactions",
            "Advanced smart AI Integration models",
            "Limitless data scalability backend",
            "Premium Enterprise Architecture layout"
          ]
        }
      },
      yearlySupport: {
        price: "₹15,000",
        description: "Yearly Mobile App Store & SDK Service Maintenance",
        features: [
          "App Store & Google Play compliance reviews",
          "Annual OS update compatibility repairs",
          "Active notification system validations",
          "Regular security SDK vulnerability audits"
        ]
      }
    },
    {
      id: "aivideo",
      name: "AI Video Creation",
      shortName: "AI Video",
      description: "Generate professional campaigns and educational segments instantly using generative media.",
      iconName: "Video",
      plans: {
        basic: {
          name: "Basic AI Video Package",
          price: "₹3,000 - ₹10,000",
          delivery: "⚡ Quick Ads",
          description: "Sleek social attention grabbers, perfect for Instagram Reels, YouTube Shorts, and fast highlights.",
          features: [
            "30–60 seconds highly optimized video",
            "High quality natural AI Voiceover files",
            "Dynamic auto-generated captions overlay",
            "Social media ready aspect configurations"
          ]
        },
        premium: {
          name: "Premium AI Video Package",
          price: "₹15,000 - ₹30,000",
          delivery: "⚡ Campaign Bundle",
          popular: true,
          description: "Viral content batches, personalized branding graphics, and highly strategic editing styles.",
          features: [
            "Multiple Video asset generations",
            "Premium visual editing and corrections",
            "Custom branding layout and colors overlay",
            "High engagement Viral Style Content assets"
          ]
        },
        advance: {
          name: "Advanced AI Video Package",
          price: "₹50,000+",
          delivery: "⚡ Full Pipeline",
          description: "Monthly content orchestration, strategic growth maps, and unlimited package revisions.",
          features: [
            "Monthly batch content creation schedule",
            "Integrated marketing distribution strategy",
            "Unlimited package revision workflows",
            "Dedicated content performance audits"
          ]
        }
      },
      yearlySupport: {
        price: "₹3,000",
        description: "Yearly Campaign Template & Re-render Support",
        features: [
          "Holiday visual theme modifications bundle",
          "Seasonal format alterations and edits",
          "Dedicated priority asset recovery",
          "Regular soundscape / audio upgrades"
        ]
      }
    },
    {
      id: "uiux",
      name: "UI/UX Design",
      shortName: "UI/UX Design",
      description: "Establish strong digital identity through interactive prototypes and systematic visual languages.",
      iconName: "Layout",
      plans: {
        basic: {
          name: "Basic Design Package",
          price: "₹10,000 - ₹20,000",
          delivery: "⚡ Wireframe & Layouts",
          description: "Establish essential style guides, page structures, and standard prototypes quickly.",
          features: [
            "Landing Page high-fidelity design layout",
            "Mobile Screen responsive design wireframe",
            "Basic Interactive clickable Prototype"
          ]
        },
        premium: {
          name: "Premium Design Package",
          price: "₹30,000 - ₹75,000",
          delivery: "⚡ Style System",
          popular: true,
          description: "Interactive application visual screens, unified component styling guide, and detailed prototypes.",
          features: [
            "Full website custom visual layout design",
            "Mobile App high-fidelity screens mockup",
            "Complete core reusable Design System"
          ]
        },
        advance: {
          name: "Advanced Design Package",
          price: "₹1,00,000+",
          delivery: "⚡ Full Audits",
          description: "Comprehensive UX research, enterprise grade user testing pipelines, and complex design layouts.",
          features: [
            "Premium SaaS Product layout Designs",
            "Enterprise complex UI metrics interface",
            "Complete UX Research & analytics testing"
          ]
        }
      },
      yearlySupport: {
        price: "₹2,500",
        description: "Yearly Visual Assets Preservation & Audit SLA",
        features: [
          "Semi-annual visual identity audits",
          "Up to 5 minor asset layout revisions monthly",
          "Component system compliance metrics updates",
          "Color configuration updates"
        ]
      }
    },
    {
      id: "aivoice",
      name: "AI Voice Agent",
      shortName: "AI Voice Agent",
      description: "Intelligent automatic vocal assistants configured to automate frontdesk routing, support, and sales.",
      iconName: "Mic",
      plans: {
        basic: {
          name: "Basic Voice Agent Package",
          price: "₹20,000 - ₹40,000",
          delivery: "⚡ Setup & Routines",
          description: "Interactive automated responder targeting standard FAQ queries and user lead listings.",
          features: [
            "Voice Bot Setup configuration",
            "Static FAQ Response templates map",
            "Automatic contact Lead Collection"
          ]
        },
        premium: {
          name: "Premium Voice Agent Package",
          price: "₹50,000 - ₹1,00,000",
          delivery: "⚡ Calendar Sync",
          popular: true,
          description: "High-fidelity conversational systems linked with customer databases and real-time scheduling channels.",
          features: [
            "CRM Data Integration hookup",
            "Dynamic in-phone Appointment Booking engine",
            "Advanced AI Context Conversations capabilities"
          ]
        },
        advance: {
          name: "Advanced Voice Agent Package",
          price: "₹1,50,000+",
          delivery: "⚡ Full Enterprise",
          description: "Autonomous multi-lingual vocal agents with human-in-the-loop transition systems.",
          features: [
            "Complete Multi-language Agent setup",
            "Automatic live Human Agent transfer routing",
            "Custom business workflow AI integration",
            "Fully audited cluster Enterprise Deployment"
          ]
        }
      },
      yearlySupport: {
        price: "₹10,000",
        description: "Yearly Voice SLA Maintenance & Performance",
        features: [
          "Continuous vocal pattern validation checks",
          "System response latency audits",
          "Revised database answer records sync",
          "Voice quality security testing"
        ]
      }
    },
    {
      id: "automation",
      name: "AI Automation",
      shortName: "AI Automation",
      description: "Replace manual, tedious back-office operations with smart, automated pipeline architectures.",
      iconName: "Cpu",
      plans: {
        basic: {
          name: "Basic Automation Package",
          price: "₹25,000+",
          delivery: "⚡ Direct Tasks",
          description: "Single pipeline automate configurations, perfect for forms collection and spreadsheet syncing.",
          features: [
            "Simple business flow automation setups",
            "Single spreadsheet / CRM sync routines",
            "Basic event automated notification checks"
          ]
        },
        premium: {
          name: "Premium Automation Package",
          price: "₹75,000+",
          delivery: "⚡ Active Hub",
          popular: true,
          description: "Robust integrated pipelines connecting messaging channels, billing software, and custom servers.",
          features: [
            "Dynamic CRM integration syncing",
            "Multi-system Workflow Automation chains",
            "Automatic integrity validation and failure alerts"
          ]
        },
        advance: {
          name: "Advanced Automation Package",
          price: "₹2,00,000+",
          delivery: "⚡ Business AI Core",
          description: "Enterprise self-recovering systems with complex decision workflows and dynamic diagnostic logs.",
          features: [
            "Complete AI Business Automation systems",
            "Complex decision branch and routing flows",
            "Interactive manual action control dashboard",
            "Priority developer monitoring pipeline"
          ]
        }
      },
      yearlySupport: {
        price: "₹12,000",
        description: "Yearly API Key Security & Integration Audit SLA",
        features: [
          "Constant API endpoint connection auditing",
          "Automation fail-safe monitoring triggers",
          "Webhook integrity & token checkups",
          "Operations speed analysis reports"
        ]
      }
    }
  ];

  // Helper template renderer for icons
  const renderServiceIcon = (id: string, className?: string) => {
    switch (id) {
      case "webdev":
        return <Globe className={className || "w-5 h-5"} />;
      case "appdev":
        return <Smartphone className={className || "w-5 h-5"} />;
      case "aivideo":
        return <Video className={className || "w-5 h-5"} />;
      case "uiux":
        return <Layout className={className || "w-5 h-5"} />;
      case "aivoice":
        return <Mic className={className || "w-5 h-5"} />;
      case "automation":
        return <Cpu className={className || "w-5 h-5"} />;
      default:
        return <Globe className={className || "w-5 h-5"} />;
    }
  };

  // Custom Notifications / Toasts
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Pre-configured Chips for quick chatbot answers
  const suggestChips = [
    "What services do you offer?",
    "Rough budget for a modern SaaS web app?",
    `Why choose ${company.name} for AI integration?`,
    `Where is ${company.name} office located?`
  ];

  // Fetch Projects, Leads and Company brand configuration
  const loadData = async () => {
    try {
      const compRes = await fetch("/api/company");
      if (compRes.ok) {
        const compData = await compRes.json();
        setCompany(compData);
        setEditCompanyForm(compData);
      }
    } catch (err) {
      console.error("Failed to load company brand config", err);
    }

    try {
      setProjectsLoading(true);
      const projRes = await fetch("/api/projects");
      if (projRes.ok) {
        const projData = await projRes.json();
        setProjectsList(projData);
      }
    } catch (err) {
      console.error("Failed to load projects", err);
    } finally {
      setProjectsLoading(false);
    }

    try {
      setTestimonialsLoading(true);
      const testRes = await fetch("/api/testimonials");
      if (testRes.ok) {
        const testData = await testRes.json();
        setTestimonialsList(testData);
      }
    } catch (err) {
      console.error("Failed to load testimonials", err);
    } finally {
      setTestimonialsLoading(false);
    }

    try {
      setLeadsLoading(true);
      const leadsRes = await fetch("/api/leads");
      if (leadsRes.ok) {
        const leadsData = await leadsRes.json();
        setLeadsList(leadsData);
      }
    } catch (err) {
      console.error("Failed to load leads", err);
    } finally {
      setLeadsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Scroll Chat to Bottom
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, chatLoading]);

  // Interactive Pricing Selections
  const handleSelectPlan = (serviceName: string, planName: string, price: string) => {
    setContactForm({
      name: contactForm.name,
      email: contactForm.email,
      subject: `Order Inquiry: ${serviceName} [${planName}]`,
      message: `Hi ${company.name}, I am interested in ordering the custom target package:\n\n` +
               `- Service: ${serviceName}\n` +
               `- Plan: ${planName} (${price})\n\n` +
               `Please let me know the next steps to start our project kick-off build!`
    });
    
    // Smooth scroll to contact form
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    
    // Show toast to inform the user
    showToast(`Pre-filled contact form for ${serviceName} (${planName})!`, "success");
  };

  const handleSelectSupport = (serviceName: string, price: string) => {
    setContactForm({
      name: contactForm.name,
      email: contactForm.email,
      subject: `Support SLA Inquiry: ${serviceName}`,
      message: `Hi ${company.name}, I am interested in configuring the Annual Service Support SLA for:\n\n` +
               `- Service Domain: ${serviceName}\n` +
               `- Support Pricing: ${price}/year\n\n` +
               `Please coordinate a secure support channel and contract setup options.`
    });
    
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    showToast(`Pre-filled contact form for ${serviceName} Annual Support!`, "success");
  };

  // Handle Contact Submission
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      setContactError("Please fill out Name, Email, and Message.");
      return;
    }

    setContactSubmitting(true);
    setContactError("");
    setContactSuccess(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm)
      });

      if (res.ok) {
        const data = await res.json();
        setContactSuccess(true);
        setContactForm({ name: "", email: "", subject: "", message: "" });
        showToast(`Inquiry sent successfully! ${company.name} team will connect within 24 hours.`, "success");
        // Reload leads list silently
        loadData();
      } else {
        const errData = await res.json();
        setContactError(errData.error || "Failed to submit inquiry.");
      }
    } catch (err) {
      setContactError("Network error. Please try again.");
    } finally {
      setContactSubmitting(false);
    }
  };

  // Handle AI Assistant sending
  const handleAISend = async (userText: string) => {
    if (!userText.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...chatMessages, userMsg].map((m) => ({
            sender: m.sender,
            text: m.text
          }))
        })
      });

      if (response.ok) {
        const responseData = await response.json();
        const aiMsg: ChatMessage = {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: responseData.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setChatMessages((prev) => [...prev, aiMsg]);
      } else {
        throw new Error("API call error");
      }
    } catch (err) {
      const dummyMsg: ChatMessage = {
        id: `ai-err-${Date.now()}`,
        sender: "ai",
        text: "Sorry! Connection to our AI Core is taking too long due to sandbox preview resource limitations. Let's arrange a dedicated strategy call or use our dynamic contact sheet for quick pricing details! 🌟",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages((prev) => [...prev, dummyMsg]);
    } finally {
      setChatLoading(false);
    }
  };

  // Sign in to Admin console
  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === "syed1234") {
      setIsAdminAuthenticated(true);
      setAuthError("");
      showToast(`Signed in securely as ${company.name} Architect`, "success");
    } else {
      setAuthError("Invalid access key. Please enter the correct key.");
    }
  };

  // Create or Update Project via Admin Panel (Supports advanced edit modes)
  const createProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectForm.name || !newProjectForm.description) {
      setProjectMessage("Missing required fields.");
      return;
    }

    setProjectCreating(true);
    setProjectMessage("");

    const isEdit = !!editingProject;
    try {
      const url = isEdit ? `/api/projects/${editingProject.id}` : "/api/projects";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newProjectForm,
          technology: newProjectForm.technology.split(",").map((tech) => tech.trim()).filter(Boolean)
        })
      });

      if (res.ok) {
        showToast(isEdit ? "Success! Project template details updated" : "Success! Dynamic project launched to public pipeline", "success");
        setNewProjectForm({
          name: "",
          technology: "",
          description: "",
          image: "",
          category: "Web App",
          featured: true
        });
        setEditingProject(null);
        loadData();
      } else {
        const error = await res.json();
        setProjectMessage(error.error || "Failed to finalize project deployment.");
      }
    } catch (err) {
      setProjectMessage("Network error during deployment sync.");
    } finally {
      setProjectCreating(false);
    }
  };

  // Change project details: Load project data into injector form
  const handleEditProject = (proj: Project) => {
    setEditingProject(proj);
    setNewProjectForm({
      name: proj.name,
      technology: proj.technology.join(", "),
      description: proj.description,
      image: proj.image || "",
      category: proj.category,
      featured: proj.featured
    });
    // Scroll to form smoothly
    document.getElementById("project-injector-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCancelProjectEdit = () => {
    setEditingProject(null);
    setNewProjectForm({
      name: "",
      technology: "",
      description: "",
      image: "",
      category: "Web App",
      featured: true
    });
  };

  // Delete project
  const deleteProject = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete ${name} from core showcase?`)) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (res.ok) {
        showToast("Project removed successfully", "info");
        if (editingProject?.id === id) {
          handleCancelProjectEdit();
        }
        loadData();
      }
    } catch (err) {
      showToast("Failed to remove project", "error");
    }
  };

  // Delete leads
  const deleteLead = async (id: string) => {
    try {
      const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
      if (res.ok) {
        showToast("Lead archived and deleted", "info");
        loadData();
      }
    } catch (err) {
      showToast("Failed to action lead update", "error");
    }
  };

  // Update lead status
  const updateLeadStatus = async (id: string, newStatus: "new" | "replied" | "archived") => {
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        showToast(`Lead updated status to: ${newStatus}`, "success");
        loadData();
      }
    } catch (err) {
      showToast("Failed updating lead pipeline status", "error");
    }
  };

  // Reset projects to default seeding
  const resetProjects = async () => {
    try {
      const res = await fetch("/api/projects/reset", { method: "POST" });
      if (res.ok) {
        showToast("Projects portfolio set to core base successfully", "info");
        handleCancelProjectEdit();
        loadData();
      }
    } catch (err) {
      showToast("Failed database resetting", "error");
    }
  };

  // --- DYNAMIC TESTIMONIAL MANAGEMENT ---
  const handleTestimonialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestimonialForm.text || !newTestimonialForm.authorName) {
      setTestimonialMessage("Feedback text & author name are required.");
      return;
    }

    setTestimonialCreating(true);
    setTestimonialMessage("");

    const isEdit = !!editingTestimonial;
    try {
      const url = isEdit ? `/api/testimonials/${editingTestimonial.id}` : "/api/testimonials";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTestimonialForm)
      });

      if (res.ok) {
        showToast(isEdit ? "Success! Testimonial details updated" : "Success! Testimonial cataloged", "success");
        setNewTestimonialForm({
          text: "",
          authorName: "",
          authorRole: "",
          avatarInitials: ""
        });
        setEditingTestimonial(null);
        loadData();
      } else {
        const error = await res.json();
        setTestimonialMessage(error.error || "Failed to save testimonial.");
      }
    } catch (err) {
      setTestimonialMessage("Network error during testimonial alignment.");
    } finally {
      setTestimonialCreating(false);
    }
  };

  const handleEditTestimonial = (test: Testimonial) => {
    setEditingTestimonial(test);
    setNewTestimonialForm({
      text: test.text,
      authorName: test.authorName,
      authorRole: test.authorRole,
      avatarInitials: test.avatarInitials
    });
    // Scroll to testimonial edit form
    document.getElementById("testimonial-injector-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCancelTestimonialEdit = () => {
    setEditingTestimonial(null);
    setNewTestimonialForm({
      text: "",
      authorName: "",
      authorRole: "",
      avatarInitials: ""
    });
  };

  const handleDeleteTestimonial = async (id: string, authorName: string) => {
    if (!window.confirm(`Are you sure you want to remove ${authorName}'s feedback?`)) return;
    try {
      const res = await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
      if (res.ok) {
        showToast("Testimonial removed from server", "info");
        if (editingTestimonial?.id === id) {
          handleCancelTestimonialEdit();
        }
        loadData();
      }
    } catch (err) {
      showToast("Failed to remove testimonial", "error");
    }
  };

  const resetTestimonials = async () => {
    try {
      const res = await fetch("/api/testimonials/reset", { method: "POST" });
      if (res.ok) {
        showToast("Testimonials reset to seed templates", "info");
        handleCancelTestimonialEdit();
        loadData();
      }
    } catch (err) {
      showToast("Failed to reset testimonials", "error");
    }
  };

  const filteredProjects = selectedCategory === "All" 
    ? projectsList 
    : projectsList.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#0b0f19] text-gray-100 flex flex-col relative selection:bg-purple-600/40 selection:text-white">
      
      {/* Background Neon Gradients */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[800px] left-[5%] w-[450px] h-[450px] bg-cyan-900/15 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-40 right-[10%] w-[550px] h-[550px] bg-indigo-950/10 rounded-full blur-[130px] pointer-events-none"></div>

      {/* Floating Toast Notification */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 p-4 bg-gray-900 border border-purple-500/30 rounded-xl shadow-xl animate-bounce">
          <div className={`p-1.5 rounded-lg ${
            toast.type === "success" ? "bg-emerald-500/20 text-emerald-400" :
            toast.type === "error" ? "bg-rose-500/20 text-rose-400" : "bg-cyan-500/20 text-cyan-400"
          }`}>
            <CheckCircle className="w-5 h-5" />
          </div>
          <p className="text-sm font-medium">{toast.message}</p>
        </div>
      )}

      {/* Navigation Header */}
      <nav id="navbar" className="sticky top-0 z-40 bg-[#0b0f19]/80 backdrop-blur-md border-b border-gray-800/60 py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo with interactive neon bubble */}
          <a href="#home" onClick={() => setActiveMenu("Home")} className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-gray-950 flex items-center justify-center shadow-lg shadow-purple-500/15 transition-all group-hover:scale-105 border border-purple-500/30">
              <img src={kiptoLogo} alt={`${company.name} Logo`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-white via-gray-100 to-purple-400 bg-clip-text text-transparent">
                {company.name}
              </span>
              <span className="block text-[9px] text-cyan-400 font-mono tracking-widest font-bold leading-3">COMPANY</span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            {["Home", "About", "Services", "Pricing", "Portfolio", "Testimonials", "Contact"].map((menu) => (
              <a
                key={menu}
                href={`#${menu.toLowerCase()}`}
                onClick={() => setActiveMenu(menu)}
                className={`relative py-1 text-sm font-medium transition-all duration-200 hover:text-white ${
                  activeMenu === menu ? "text-purple-400" : "text-gray-400"
                }`}
              >
                {menu}
                {activeMenu === menu && (
                  <span className="absolute bottom-0 left-0 w-2/3 h-[2px] bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full" />
                )}
              </a>
            ))}
          </div>

          {/* Actions & Platform Portal Toggler */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 border border-purple-500/20 hover:border-purple-500/40 bg-purple-950/10 hover:bg-purple-950/20 text-purple-300 rounded-lg cursor-pointer transition-all duration-200"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-purple-400" />}
            </button>

            <button 
              onClick={() => {
                setShowAdminConsole(true);
                // Scroll to Admin Console if loaded
                setTimeout(() => {
                  document.getElementById("admin-console")?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-medium text-purple-300 hover:text-purple-100 bg-purple-950/20 border border-purple-500/20 hover:border-purple-500/40 rounded-lg transition-all"
            >
              <Settings className="w-3.5 h-3.5 animate-spin-slow" />
              Dev Portal
            </button>
            
            <a 
              href="#contact"
              onClick={() => setActiveMenu("Contact")}
              className="px-5 py-2 text-sm font-bold rounded-xl bg-[rgb(243,165,101)] text-black shadow-lg shadow-[rgba(243,165,101,0.2)] hover:opacity-90 active:scale-95 transition-all text-center"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1 px-2 border border-purple-900/60 text-purple-400 bg-purple-950/10 rounded text-xs font-mono flex items-center justify-center gap-1"
              title={darkMode ? "Switch to Light" : "Switch to Dark"}
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-purple-400" />}
              {darkMode ? "Light" : "Dark"}
            </button>
            <button 
              onClick={() => {
                setShowAdminConsole(!showAdminConsole);
                if (!showAdminConsole) {
                  setTimeout(() => {
                    document.getElementById("admin-console")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }
              }}
              className="p-1 px-2 border border-purple-900 text-purple-400 rounded text-xs font-mono"
            >
              Dev Portal
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-all"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0d1322] border-b border-gray-800 animate-slideDown">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {["Home", "About", "Services", "Pricing", "Portfolio", "Testimonials", "Contact"].map((menu) => (
                <a
                  key={menu}
                  href={`#${menu.toLowerCase()}`}
                  onClick={() => {
                    setActiveMenu(menu);
                    setMobileMenuOpen(false);
                  }}
                  className={`block px-3 py-2.5 rounded-lg text-base font-semibold transition-all ${
                    activeMenu === menu 
                      ? "bg-purple-900/30 text-purple-300 border-l-4 border-purple-500" 
                      : "text-gray-300 hover:bg-gray-800/50"
                  }`}
                >
                  {menu}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <a 
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold text-sm transition-all"
                >
                  Hire {company.name} Team
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-[calc(100vh-73px)] flex items-center justify-center pt-8 pb-16 overflow-hidden px-4">
        {/* Background Image Layer */}
        <div 
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none transition-opacity duration-300 ${
            darkMode ? "opacity-[0.22]" : "opacity-[0.12]"
          }`} 
          style={{ backgroundImage: `url("https://ik.imagekit.io/mc0i0aav7i/31b6b762-e810-46b5-9b20-8183ac37a2b2.png")` }}
        ></div>
        {/* Abstract design elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(99,102,241,0.04),transparent_50%)]"></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80%] max-w-4xl aspect-[16/9] bg-gradient-to-tr from-purple-500/5 to-cyan-500/5 rounded-[60px] filter blur-3xl opacity-60 pointer-events-none"></div>

        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center z-10 w-full space-y-8">
          
          {/* Hero Centered Info */}
          <div className="flex flex-col items-center justify-center text-center space-y-8 w-full">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/40 border border-purple-500/30 w-fit">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="text-xs font-mono font-bold tracking-wider text-purple-200">
                AI INTEGRATIONS & FULL STACK DEVELOPMENT
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.12]">
              We Build Modern <br />
              <span className="bg-gradient-to-r from-purple-400 via-indigo-200 to-cyan-400 bg-clip-text text-transparent">
                Websites & AI
              </span> <br />
              Experiences
            </h1>

            <p className="text-lg text-gray-400 max-w-2xl leading-relaxed mx-auto">
              We create beautiful modern websites, predictive AI applications, responsive UI/UX designs, and scalable full-stack databases for high-growth businesses. Inspired by future-engineered solutions.
            </p>

            {/* CTA Interactions */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a 
                href="#portfolio"
                className="group flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[rgb(243,165,101)] text-black font-bold hover:opacity-90 hover:shadow-lg hover:shadow-[rgba(243,165,101,0.2)] active:scale-95 transition-all text-sm"
              >
                Explore Portfolio
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-black" />
              </a>
              <a 
                href="#contact"
                className="px-6 py-3.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 font-semibold hover:text-white hover:bg-gray-800/80 active:scale-95 transition-all text-sm"
              >
                Hire Us
              </a>
              <button 
                onClick={() => setChatOpen(true)}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-cyan-950/20 text-cyan-300 border border-cyan-500/30 font-mono text-xs hover:bg-cyan-950/40 transition-all font-semibold"
              >
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                Talk to AI Assistant
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-900 w-full max-w-lg mx-auto">
              <div>
                <span className="block text-2xl font-bold text-white font-mono">{company.experience}</span>
                <span className="text-xs text-gray-500 font-medium">Niche Experience</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-white font-mono">{company.completedProjects}+</span>
                <span className="text-xs text-gray-500 font-medium">Projects Done</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-white font-mono">
                  {Number(company.clients) % 1 !== 0 ? `${company.clients}%` : `${company.clients}+`}
                </span>
                <span className="text-xs text-gray-500 font-medium">
                  {Number(company.clients) % 1 !== 0 ? "Client Satisfaction" : "Global Clients"}
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 bg-gray-950/40 border-y border-gray-900 relative">
        <div className="absolute top-1/2 left-10 w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[90px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Visual Bento */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-6 bg-[#0d1322] border border-gray-800 rounded-2xl flex flex-col justify-between h-44 hover:border-purple-500/20 transition-all">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-mono">{company.experience}</h3>
                  <p className="text-xs text-gray-400">Design Experience</p>
                </div>
              </div>

              <div className="p-6 bg-[#0d1322] border border-gray-800 rounded-2xl flex flex-col justify-between h-44 translate-y-4 hover:border-cyan-500/20 transition-all">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-mono">{company.completedProjects}+</h3>
                  <p className="text-xs text-gray-400">Completed Projects</p>
                </div>
              </div>

              <div className="p-6 bg-[#0d1322] border border-gray-800 rounded-2xl flex flex-col justify-between h-44 hover:border-cyan-500/20 transition-all">
                <div className="w-10 h-10 rounded-lg bg-pink-500/10 text-pink-400 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-mono">
                    {Number(company.clients) % 1 !== 0 ? `${company.clients}%` : `${company.clients}+`}
                  </h3>
                  <p className="text-xs text-gray-400">
                    {Number(company.clients) % 1 !== 0 ? "Client Success Rate" : "Happy Clients"}
                  </p>
                </div>
              </div>

              <div className="p-6 bg-[#0d1322] border border-gray-800 rounded-2xl flex flex-col justify-between h-44 translate-y-4 hover:border-purple-500/20 transition-all">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-mono">100%</h3>
                  <p className="text-xs text-gray-400">SLA Success Ratio</p>
                </div>
              </div>
            </div>

            {/* Right Column: Narrative */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
              <span className="text-xs font-mono font-bold tracking-widest text-[#7c3aed] uppercase">
                // PASSIONATE CREATOR
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                About {company.name} Website Crafters
              </h2>
              <div className="h-[2px] w-20 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-lg"></div>
              
              <p className="text-gray-300 leading-relaxed text-base pt-2">
                {company.name} is a full-stack digital experience engineering company based in {company.address}. We are a boutique force specializing in highly complex React & Next.js frameworks, beautiful Tailwind styling sheets, responsive UI layouts, and deep third-party artificial intelligence orchestration.
              </p>
              
              <p className="text-gray-400 leading-relaxed text-sm">
                We believe websites shouldn't just be dynamic containers of information; they must function as interactive experiences. That is why we equip all our projects with premium code structure, search engine friendly architectures (SEO), lightning-fast asset rendering, and elegant micro-interactions tailored for clients globally.
              </p>

              <div className="pt-4 flex flex-wrap gap-3">
                {["Elite UX/UX Design", "NextJS App Routing", "Gemini Real-time Agents", "Clean SEO Structure", "Cloud DB Orchestration"].map((tag, idx) => (
                  <span 
                    key={idx} 
                    className="flex items-center gap-1.5 px-3 py-1 bg-[#121826] border border-gray-800 rounded-lg text-xs text-purple-300 font-medium"
                  >
                    <Check className="w-3.5 h-3.5 text-cyan-400" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Salem Location Callout Card */}
              <div className="mt-4 p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 flex gap-4 items-center">
                <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400 self-start">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-mono font-semibold tracking-wider text-cyan-400 uppercase">Headquarters</span>
                  <span className="text-white text-sm font-bold">{company.name} Company</span>
                  <p className="text-xs text-gray-400">{company.address}. (Remote worldwide service)</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* PRICING & YEARLY SERVICE SUPPORT SECTION */}
      <section id="pricing" className="py-24 bg-[#0a0d16] border-t border-gray-900 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="flex flex-col items-center mb-16 text-center space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#f3a565] uppercase">
              // TRANSPARENT COMMODITY PRICING
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Service Packages & Fixed Pricing
            </h2>
            <p className="text-gray-400 max-w-2xl text-center text-sm leading-relaxed">
              Choose a transparent, fixed-price package suited for your business scale, with no hidden costs. Combine with optional Annual Service Support SLA for continuous priority maintenance.
            </p>
            <div className="h-[2px] w-24 bg-gradient-to-r from-purple-500 to-[#f3a565] rounded-lg mt-2"></div>
          </div>

          {/* Interactive Selector Tabs */}
          <div className="flex justify-center mb-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap justify-center gap-3 bg-[#0d1322] p-2 rounded-2xl border border-gray-800 max-w-5xl w-full">
              {pricingServices.map((serv) => {
                const isActive = selectedPricingService === serv.id;
                return (
                  <button
                    key={serv.id}
                    onClick={() => setSelectedPricingService(serv.id)}
                    className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold transition-all duration-200 lg:flex-1 justify-center whitespace-nowrap ${
                      isActive
                        ? "bg-[rgb(243,165,101)] text-black shadow-lg shadow-[rgba(243,165,101,0.15)] scale-102"
                        : "text-gray-400 hover:text-white hover:bg-gray-800/40"
                    }`}
                  >
                    {renderServiceIcon(serv.id, `w-4 h-4 ${isActive ? "text-black" : "text-gray-400"}`)}
                    {serv.shortName || serv.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Core Plans 3-Column Grid */}
          {pricingServices.filter(s => s.id === selectedPricingService).map((serviceData) => (
            <div key={serviceData.id} className="space-y-16">
              
              {/* Active description */}
              <div className="text-center max-w-xl mx-auto -mt-6 mb-8">
                <p className="text-sm text-gray-300 font-medium">
                  Currently active category: <span className="text-[rgb(243,165,101)] font-mono font-bold">{serviceData.name}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">{serviceData.description}</p>
              </div>

              {/* Plans matrix columns */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Basic Plan Column */}
                <div className="p-8 bg-[#0d1322] border border-gray-800 rounded-2xl flex flex-col justify-between hover:border-gray-700/60 transition-all duration-300 relative">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-cyan-400 font-bold block mb-1">Entry Tier</span>
                    <h3 className="text-xl font-bold text-white mb-2">{serviceData.plans.basic.name}</h3>
                    <p className="text-xs text-gray-400 mb-6">{serviceData.plans.basic.description}</p>
                    
                    <div className="mb-6 flex items-baseline gap-1.5 border-b border-gray-850 pb-6">
                      <span className="text-4xl font-extrabold text-white font-mono">{serviceData.plans.basic.price}</span>
                      <span className="text-xs text-gray-400">/ setup</span>
                    </div>

                    <div className="mb-6">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-950 border border-gray-800 rounded-lg text-xs text-cyan-300 font-mono font-bold mb-4">
                        {serviceData.plans.basic.delivery}
                      </span>
                      <ul className="space-y-3.5 text-xs text-gray-300 text-left">
                        {serviceData.plans.basic.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-emerald-400 filter drop-shadow-[0_0_2px_rgba(52,211,153,0.3)] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    onClick={() => handleSelectPlan(serviceData.name, serviceData.plans.basic.name, serviceData.plans.basic.price)}
                    className="w-full py-3.5 px-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-cyan-500/30 text-white font-bold text-xs hover:bg-gray-900 transition-all mt-6 shadow-sm flex items-center justify-center gap-1.5 group/btn"
                  >
                    Select Basic Project <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Premium Plan Column (Popular Accent) */}
                <div className="p-8 bg-[#0d1322] border-2 border-[rgb(243,165,101)] rounded-2xl flex flex-col justify-between hover:scale-[1.01] transition-all duration-300 relative shadow-xl shadow-purple-950/5">
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[rgb(243,165,101)] text-black rounded-full text-[10px] font-mono font-extrabold tracking-widest uppercase shadow-md">
                    ★ MOST POPULAR ★
                  </div>
                  
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#f3a565] font-extrabold block mb-1 mt-1">Growth Tier</span>
                    <h3 className="text-xl font-bold text-white mb-2">{serviceData.plans.premium.name}</h3>
                    <p className="text-xs text-gray-400 mb-6">{serviceData.plans.premium.description}</p>
                    
                    <div className="mb-6 flex items-baseline gap-1.5 border-b border-gray-850 pb-6">
                      <span className="text-4xl font-extrabold text-white font-mono">{serviceData.plans.premium.price}</span>
                      <span className="text-xs text-gray-400">/ setup</span>
                    </div>

                    <div className="mb-6">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-950 border border-[rgba(243,165,101,0.3)] rounded-lg text-xs text-[#f3a565] font-mono font-bold mb-4">
                        {serviceData.plans.premium.delivery}
                      </span>
                      <ul className="space-y-3.5 text-xs text-gray-300 text-left">
                        {serviceData.plans.premium.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-emerald-400 filter drop-shadow-[0_0_2px_rgba(52,211,153,0.3)] shrink-0 mt-0.5" />
                            <span className="font-medium text-white">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    onClick={() => handleSelectPlan(serviceData.name, serviceData.plans.premium.name, serviceData.plans.premium.price)}
                    className="w-full py-3.5 px-4 rounded-xl bg-[rgb(243,165,101)] text-black font-extrabold text-xs hover:opacity-90 transition-all mt-6 shadow-md shadow-[rgba(243,165,101,0.15)] flex items-center justify-center gap-1.5 group/btn"
                  >
                    Select Premium Project <ArrowRight className="w-3.5 h-3.5 text-black group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Advance Plan Column */}
                <div className="p-8 bg-[#0d1322] border border-gray-800 rounded-2xl flex flex-col justify-between hover:border-gray-700/60 transition-all duration-300 relative">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-purple-400 font-bold block mb-1">Enterprise Tier</span>
                    <h3 className="text-xl font-bold text-white mb-2">{serviceData.plans.advance.name}</h3>
                    <p className="text-xs text-gray-400 mb-6">{serviceData.plans.advance.description}</p>
                    
                    <div className="mb-6 flex items-baseline gap-1.5 border-b border-gray-850 pb-6">
                      <span className="text-4xl font-extrabold text-white font-mono">{serviceData.plans.advance.price}</span>
                      <span className="text-xs text-gray-400">/ setup</span>
                    </div>

                    <div className="mb-6">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-950 border border-gray-800 rounded-lg text-xs text-purple-300 font-mono font-bold mb-4">
                        {serviceData.plans.advance.delivery}
                      </span>
                      <ul className="space-y-3.5 text-xs text-gray-300 text-left">
                        {serviceData.plans.advance.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-emerald-400 filter drop-shadow-[0_0_2px_rgba(52,211,153,0.3)] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    onClick={() => handleSelectPlan(serviceData.name, serviceData.plans.advance.name, serviceData.plans.advance.price)}
                    className="w-full py-3.5 px-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-purple-500/30 text-white font-bold text-xs hover:bg-gray-900 transition-all mt-6 shadow-sm flex items-center justify-center gap-1.5 group/btn"
                  >
                    Select Advance Project <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

              </div>

              {/* YEARLY SERVICE SUPPORT BLOCK */}
              <div className="p-8 bg-gradient-to-r from-gray-950 via-[#0d1322] to-gray-950 border border-amber-500/15 rounded-3xl relative overflow-hidden text-left mt-12 shadow-inner">
                {/* Visual side glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-[80px] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                  <div className="space-y-4 max-w-2xl">
                    <div className="flex items-center gap-2">
                      <span className="p-1 px-2.5 text-[10px] font-mono font-extrabold tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/25 rounded-md uppercase">
                        SUPPORT SLA SERVICE
                      </span>
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-extrabold text-white">
                      🔄 Yearly Service Support contract for {serviceData.name}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Ensure persistent optimization, immediate repairs, and software updates. Combine with your development tier to receive real-time professional SLA monitoring from the {company.name} engineering team.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 text-xs text-gray-300">
                      {serviceData.yearlySupport.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-2.5">
                          <CheckCircle className="w-4.5 h-4.5 text-amber-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 bg-gray-950/80 border border-gray-850 rounded-2xl md:min-w-[280px] text-center md:text-left flex flex-col justify-between shrink-0 h-full">
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400 block mb-1">Annual SLA Cost</span>
                      <div className="flex items-baseline justify-center md:justify-start gap-1 mb-4">
                        <span className="text-4.5xl font-mono font-extrabold text-white">{serviceData.yearlySupport.price}</span>
                        <span className="text-gray-400 text-xs font-mono">/ year addon</span>
                      </div>
                      <p className="text-[11px] text-gray-505 mb-6">Fully comprehensive priority SLA support pipeline.</p>
                    </div>
                    
                    <button
                      onClick={() => handleSelectSupport(serviceData.name, serviceData.yearlySupport.price)}
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500/20 to-yellow-600/20 border border-amber-500/35 hover:border-amber-400 text-amber-300 font-bold text-xs transition-all flex items-center justify-center gap-2 group/sbtn"
                    >
                      Inquire Support Plan <ArrowRight className="w-3.5 h-3.5 text-amber-400 group-hover/sbtn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center scroll-mt-20">
        <div className="flex flex-col items-center mb-16 text-center space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
            // OUR PREMIUM MATRIX
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Comprehensive Digital Services
          </h2>
          <p className="text-gray-400 max-w-2xl text-center text-sm leading-relaxed">
            We deliver hand-crafted solutions for your online brand presence. We leverage modern toolchains for custom, highly secure, and extremely responsive digital environments.
          </p>
          <div className="h-[2px] w-24 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-lg mt-2"></div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Frontend */}
          <div className="p-8 bg-[#0d1322] border border-gray-800 rounded-2xl text-left hover:border-purple-500/40 relative group overflow-hidden transition-all duration-300 hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-all pointer-events-none"></div>
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-6">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Frontend Development</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              React.js, Next.js, and modern SPA/SSG architectures. Highly responsive and eye-catching styling with custom CSS grids.
            </p>
            <span className="inline-flex gap-1.5 items-center text-xs text-purple-300 font-mono">
              Next.js, React, Tailwind <ChevronRight className="w-3.5 h-3.5 text-purple-400" />
            </span>
          </div>

          {/* Card 2: Backend */}
          <div className="p-8 bg-[#0d1322] border border-gray-800 rounded-2xl text-left hover:border-indigo-500/40 relative group overflow-hidden transition-all duration-300 hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all pointer-events-none"></div>
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-6">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Backend Development</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Node.js and Express servers featuring rapid REST API pipelines, JWT authenticators, and responsive MongoDB databases.
            </p>
            <span className="inline-flex gap-1.5 items-center text-xs text-indigo-300 font-mono">
              Node.js, MongoDB, REST <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
            </span>
          </div>

          {/* Card 3: AI Orchestration */}
          <div className="p-8 bg-[#0d1322] border border-gray-800 rounded-2xl text-left hover:border-cyan-500/40 relative group overflow-hidden transition-all duration-300 hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-all pointer-events-none"></div>
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-6">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">AI Integration</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Integrating state-of-the-art LLMs (Gemini, ChatGPT) for smart agent automations, chat platforms, and customized context models.
            </p>
            <span className="inline-flex gap-1.5 items-center text-xs text-cyan-300 font-mono">
              Gemini API, Chatbots, Agents <ChevronRight className="w-3.5 h-3.5 text-cyan-400" />
            </span>
          </div>

          {/* Card 4: UI/UX Design */}
          <div className="p-8 bg-[#0d1322] border border-gray-800 rounded-2xl text-left hover:border-pink-500/40 relative group overflow-hidden transition-all duration-300 hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/5 rounded-full blur-2xl group-hover:bg-pink-500/10 transition-all pointer-events-none"></div>
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center mb-6">
              <Layout className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">UI/UX Design</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Building fully functional, highly detailed responsive Figma-to-code wireframes and gorgeous landing modules.
            </p>
            <span className="inline-flex gap-1.5 items-center text-xs text-pink-300 font-mono">
              Figma to Code, Micro-Anims <ChevronRight className="w-3.5 h-3.5 text-pink-400" />
            </span>
          </div>

          {/* Card 5: E-Commerce */}
          <div className="p-8 bg-[#0d1322] border border-gray-800 rounded-2xl text-left hover:border-emerald-500/40 relative group overflow-hidden transition-all duration-300 hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all pointer-events-none"></div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-6">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">E-Commerce Development</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Creating elegant digital store pipelines, admin merchandise catalog managers, shopping carts, and invoice generators.
            </p>
            <span className="inline-flex gap-1.5 items-center text-xs text-emerald-300 font-mono">
              Add-to-cart, Admins, Analytics <ChevronRight className="w-3.5 h-3.5 text-emerald-400" />
            </span>
          </div>

          {/* Card 6: SEO */}
          <div className="p-8 bg-[#0d1322] border border-gray-800 rounded-2xl text-left hover:border-amber-500/40 relative group overflow-hidden transition-all duration-300 hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all pointer-events-none"></div>
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-6">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">SEO Optimization</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Structuring metadata headers, sitemaps, semantic alt texts, and blazing core speed stats to rank high on Google index.
            </p>
            <span className="inline-flex gap-1.5 items-center text-xs text-amber-300 font-mono">
              Google Audits, Lighthouse, Meta <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
            </span>
          </div>

        </div>
      </section>

      {/* PORTFOLIO SHOWCASE: Fetching dynamic content from backend with Category filters & Admin integration! */}
      <section id="portfolio" className="py-24 bg-gray-950/40 border-y border-gray-900 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="text-left space-y-3">
              <span className="text-xs font-mono font-bold tracking-widest text-[#7c3aed] uppercase">// CRAFTED SNAPSHOTS</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Dynamic Portfolio Pipeline</h2>
              <p className="text-sm text-gray-400 max-w-lg">
                These projects represent our active deployments. You can dynamically insert or delete items in this list using the Developer Portal in the navbar!
              </p>
            </div>

            {/* Category selection */}
            <div className="flex flex-wrap gap-2 mt-6 md:mt-0 bg-[#0d1322] py-1.5 px-2 rounded-xl border border-gray-800 w-fit">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                    selectedCategory === cat 
                      ? "bg-purple-600 text-white shadow shadow-purple-500/20" 
                      : "text-gray-400 hover:text-white hover:bg-gray-800"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Loading Project Grid */}
          {projectsLoading ? (
            <div className="flex flex-col items-center justify-center py-16 space-y-4">
              <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
              <p className="text-xs font-mono text-gray-500">Querying project databases...</p>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="py-16 text-center border border-dashed border-gray-800 rounded-2xl bg-[#090d16]">
              <Database className="w-10 h-10 text-gray-600 mx-auto mb-3" />
              <p className="text-sm text-gray-400 font-medium">No projects found in category: {selectedCategory}</p>
              <button 
                onClick={() => setSelectedCategory("All")}
                className="mt-3 text-xs text-purple-400 hover:underline font-mono"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((proj) => (
                <div 
                  key={proj.id}
                  className="bg-[#0c101d] border border-gray-800/80 rounded-2xl overflow-hidden group shadow-lg shadow-black/30 hover:shadow-purple-500/5 hover:border-purple-500/30 transition-all duration-300"
                >
                  {/* Image Div */}
                  <div className="h-52 overflow-hidden bg-gray-900 relative">
                    <img 
                      src={proj.image || "/projects/dashboard.jpg"} 
                      alt={proj.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        // Fallback image if custom image URL fail.
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
                    
                    {/* Category Stamp */}
                    <span className="absolute top-4 left-4 text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-purple-900/80 text-purple-200 border border-purple-500/30">
                      {proj.category}
                    </span>

                    {/* Featured label if active */}
                    {proj.featured && (
                      <span className="absolute top-4 right-4 text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-900/90 text-cyan-100 border border-cyan-500/30 flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5 text-cyan-400" /> Featured
                      </span>
                    )}
                  </div>

                  {/* Body Info */}
                  <div className="p-6 text-left space-y-4">
                    <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                      {proj.name}
                    </h3>
                    
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-2 min-h-[32px]">
                      {proj.description}
                    </p>

                    {/* Technologies Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {proj.technology && proj.technology.map((tech, idx) => (
                        <span 
                          key={idx} 
                          className="px-2 py-0.5 text-[10px] bg-gray-900 border border-gray-800 rounded text-gray-300 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-gray-900/80 flex items-center justify-between">
                      {(() => {
                        const link = getProjectLink(proj);
                        if (link) {
                          return (
                            <a 
                              href={link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] font-mono text-cyan-400 font-bold hover:text-cyan-300 flex items-center gap-1 transition-all hover:underline"
                            >
                              Visit Live App <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                            </a>
                          );
                        }
                        return (
                          <span className="text-[11px] font-mono text-cyan-400 font-semibold group-hover:text-cyan-300 flex items-center gap-1 transition-all">
                            Active Prototype <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                          </span>
                        );
                      })()}
                      
                      <div className="flex gap-2">
                        <button 
                          onClick={() => {
                            setChatOpen(true);
                            setChatMessages((prev) => [
                              ...prev,
                              {
                                id: `ask-proj-${Date.now()}`,
                                sender: "user",
                                text: `Tell me how ${company.name} built the project: ${proj.name}`,
                                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                              }
                            ]);
                            handleAISend(`Tell me how ${company.name} built the project: ${proj.name}`);
                          }}
                          className="p-1.5 bg-cyan-950/20 text-cyan-400 rounded-lg hover:bg-cyan-900/35 border border-cyan-800/20 text-xs flex items-center gap-1 font-mono hover:scale-105 transition-all"
                          title="Ask AI about this tech stack"
                        >
                          <Cpu className="w-3.5 h-3.5" /> Explain Code
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center scroll-mt-20">
        <div className="flex flex-col items-center mb-16 text-center space-y-3">
          <span className="text-xs font-mono font-bold tracking-widest text-[#7c3aed] uppercase">// CLIENT HEARTS</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Words From Our Partners</h2>
          <p className="text-gray-400 max-w-lg text-sm">
            Read experience metrics from businesses we design, support, and deploy software for.
          </p>
          <div className="h-[2px] w-20 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-lg mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonialsLoading ? (
            <div className="col-span-2 py-10 flex flex-col items-center justify-center gap-2">
              <Loader2 className="w-6 h-6 text-purple-400 animate-spin" />
              <span className="text-xs text-gray-500 font-mono">Syncing testimonials dynamically...</span>
            </div>
          ) : testimonialsList.length === 0 ? (
            <div className="col-span-2 py-10 border border-dashed border-gray-800 rounded-2xl text-center">
              <p className="text-xs text-gray-500 font-mono">No feedback logs found. Use the Admin Console to register testimonials!</p>
            </div>
          ) : (
            testimonialsList.map((test, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={test.id} 
                  className={`p-8 bg-[#0d1322] border border-gray-850 rounded-2xl text-left relative transition-all group hover:-translate-y-1 ${
                    isEven ? "hover:border-purple-500/20" : "hover:border-cyan-500/20"
                  }`}
                >
                  <span className={`absolute top-6 right-8 text-4xl font-serif leading-none ${
                    isEven ? "text-purple-600/20 group-hover:text-purple-500/40" : "text-cyan-600/20 group-hover:text-cyan-500/40"
                  } transition-colors`}>“</span>
                  
                  <p className="text-sm text-gray-300 leading-relaxed mb-6 italic">
                    {test.text.includes("[COMPANY]") 
                      ? test.text.replace(/\[COMPANY\]/g, company.name) 
                      : (test.text.trim().startsWith("delivered") || test.text.trim().startsWith("Professional team"))
                        ? (test.text.trim().startsWith("delivered") ? `${company.name} ${test.text}` : test.text)
                        : test.text}
                  </p>

                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${
                      isEven ? "from-purple-600 to-pink-500" : "from-cyan-500 to-indigo-500"
                    } flex items-center justify-center font-bold text-white text-sm shadow-md`}>
                      {test.avatarInitials}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">{test.authorName}</h4>
                      <p className="text-[11px] text-gray-500 font-mono">{test.authorRole}</p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* DEVELOPER BACKEND CONSOLE (Interactive State Sync Demonstration) */}
      <section id="admin-console" className="py-20 bg-gray-900/30 border-t border-gray-900 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-[#0b101c] border border-purple-500/15 rounded-3xl p-6 md:p-10 shadow-xl shadow-black/45 relative overflow-hidden">
            {/* Ambient indicator lights */}
            <div className="absolute top-0 left-0 w-2 h-2 bg-purple-500 animate-pulse"></div>
            <div className="absolute top-0 right-0 w-2 h-2 bg-cyan-400 animate-pulse"></div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-gray-800 pb-8 mb-8">
              <div className="text-left space-y-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
                  <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                    {company.name.toUpperCase()} WEB DEVELOPMENT ENGINE v1.2
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                  Developer Control Center
                </h2>
                <p className="text-xs text-gray-400 max-w-xl leading-relaxed">
                  Authentication is bypassed inside this live preview container so you can verify the secure full-stack database links instantly! Manage live user inquiries and add real projects to the portfolio showcase.
                </p>
              </div>

              {/* Secure authorization banner widget */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
                <Lock className="w-3.5 h-3.5" /> Full access preview mode active
              </div>
            </div>

            {/* Admin Authenticator Screen if mock is implemented (can sign in instantly by hitting Submit) */}
            {!isAdminAuthenticated ? (
              <div className="max-w-md mx-auto py-10 text-center space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center mx-auto border border-purple-500/20 shadow-inner">
                  <Lock className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Developer Portal Authentication</h3>
                  <p className="text-xs text-gray-400">Unlock project deployment console and lead status tools.</p>
                </div>

                <form onSubmit={handleAdminAuth} className="space-y-3">
                  <div className="text-left">
                    <label className="text-[11px] font-mono text-gray-400 block mb-1">Architect Security Passkey</label>
                    <input 
                      type="password"
                      placeholder="Enter security passkey"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-950 border border-gray-800 text-sm focus:outline-none focus:border-purple-500 text-center text-white font-mono placeholder-gray-600 transition-all"
                    />
                  </div>
                  {authError && (
                    <p className="text-xs text-rose-400 font-medium font-mono">{authError}</p>
                  )}
                  
                  <button 
                    type="submit" 
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs hover:brightness-115 active:scale-95 transition-all uppercase tracking-wider"
                  >
                    Authorize Pipeline
                  </button>
                </form>
                <p className="text-[10px] text-gray-500 font-mono">Passkey Hint: <span className="text-purple-400 font-bold">syed1234</span></p>
              </div>
            ) : (
              // Authenticated View
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Column 1: Manage Live Contact Inquiries (span 4) */}
                <div className="lg:col-span-4 space-y-6 text-left">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                      <Mail className="w-4 h-4" /> Live Inbound Inquiries ({leadsList.length})
                    </h3>
                    <button 
                      onClick={loadData}
                      className="text-gray-500 hover:text-white p-1 rounded hover:bg-gray-850 transition-colors"
                      title="Sync Databases manually"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {leadsLoading ? (
                    <div className="flex justify-center p-8">
                      <Loader2 className="w-6 h-6 text-purple-400 animate-spin" />
                    </div>
                  ) : leadsList.length === 0 ? (
                    <div className="p-8 text-center bg-gray-950 border border-gray-800 rounded-xl">
                      <p className="text-[11px] text-gray-500 font-mono">No client submissions yet. Visit the contact section to submit one!</p>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                      {leadsList.map((lead) => (
                        <div 
                          key={lead.id}
                          className="p-4 bg-gray-950/60 rounded-xl border border-gray-850 flex flex-col justify-between gap-3 text-xs"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-white text-sm">{lead.name}</span>
                                <span className="text-gray-500 font-mono text-[9px] truncate max-w-[120px]">{lead.email}</span>
                              </div>
                              <span className="block font-semibold text-purple-300 mt-1">{lead.subject}</span>
                            </div>
                            
                            {/* Status label */}
                            <div className="flex shrink-0">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                                lead.status === "new" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                                lead.status === "replied" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                                "bg-gray-800 text-gray-400"
                              }`}>
                                {lead.status}
                              </span>
                            </div>
                          </div>

                          <p className="text-gray-300 leading-relaxed text-[11px] bg-gray-950 p-2.5 rounded border border-gray-900">
                            "{lead.message}"
                          </p>

                          {/* Action panel to toggle state and delete */}
                          <div className="flex items-center justify-between text-[11px] pt-1 border-t border-gray-900/60 font-mono">
                            <span className="text-gray-500">
                              {lead.createdAt ? new Date(lead.createdAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }) : "Recently"}
                            </span>

                            <div className="flex items-center gap-2">
                              {lead.status === "new" && (
                                <button 
                                  onClick={() => updateLeadStatus(lead.id, "replied")}
                                  className="px-2 py-0.5 bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 border border-amber-500/20 rounded transition-all text-[10px] font-bold"
                                >
                                  Mark Replied
                                </button>
                              )}
                              {lead.status !== "archived" && (
                                <button 
                                  onClick={() => updateLeadStatus(lead.id, "archived")}
                                  className="px-2 py-0.5 bg-gray-800 text-gray-400 hover:bg-gray-750 rounded transition-all text-[10px]"
                                >
                                  Archive
                                </button>
                              )}
                              <button 
                                onClick={() => deleteLead(lead.id)}
                                className="p-1 text-gray-500 hover:text-rose-400 hover:bg-rose-500/10 rounded transition-all"
                                title="Delete permanently"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Column 2: Showcase Templates Manager & Form (span 4) */}
                <div id="project-injector-form" className="lg:col-span-4 space-y-6 text-left border-t lg:border-t-0 lg:border-x border-gray-800 lg:px-6 pt-6 lg:pt-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                      {editingProject ? <Edit3 className="w-4 h-4 animate-pulse" /> : <Plus className="w-4 h-4" />}
                      {editingProject ? "Modify Build Specs" : "Live Project Injector"}
                    </h3>
                    <button 
                      onClick={resetProjects}
                      className="text-[10px] font-mono text-purple-400 hover:text-purple-300 border border-purple-500/20 hover:border-purple-500/40 px-2 py-0.5 bg-purple-950/20 rounded transition-all"
                      title="Reset projects dataset showcase to seeding"
                    >
                      Reset Seeds
                    </button>
                  </div>

                  {editingProject && (
                    <div className="p-2.5 rounded-lg bg-cyan-950/20 border border-cyan-500/30 text-cyan-300 text-[10px] uppercase font-mono flex items-center justify-between">
                      <span>Editing: {editingProject.name}</span>
                      <button 
                        onClick={handleCancelProjectEdit}
                        className="text-[9px] px-1.5 py-0.5 bg-cyan-900/40 hover:bg-cyan-900 hover:text-white rounded animate-pulse"
                      >
                        Cancel Edit
                      </button>
                    </div>
                  )}

                  <form onSubmit={createProject} className="space-y-4 text-xs">
                    <div>
                      <label className="block text-gray-400 mb-1 font-mono">Project Name *</label>
                      <input 
                        type="text"
                        required
                        placeholder="e.g. Next-Gen Financial Portal"
                        value={newProjectForm.name}
                        onChange={(e) => setNewProjectForm({...newProjectForm, name: e.target.value})}
                        className="w-full p-2.5 rounded-lg bg-gray-950 border border-gray-800 text-white focus:outline-none focus:border-cyan-500 font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-gray-400 mb-1 font-mono">Category</label>
                        <select 
                          value={newProjectForm.category}
                          onChange={(e) => setNewProjectForm({...newProjectForm, category: e.target.value as any})}
                          className="w-full p-2.5 rounded-lg bg-gray-950 border border-gray-800 text-white focus:outline-none focus:border-cyan-500 font-mono"
                        >
                          <option value="Web App">Web App</option>
                          <option value="AI Mobile">AI Mobile</option>
                          <option value="Design">Design</option>
                          <option value="Software">Software</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-gray-400 mb-1 font-mono">Technologies *</label>
                        <input 
                          type="text"
                          required
                          placeholder="React, Tailwind, Node"
                          value={newProjectForm.technology}
                          onChange={(e) => setNewProjectForm({...newProjectForm, technology: e.target.value})}
                          className="w-full p-2.5 rounded-lg bg-gray-950 border border-gray-800 text-white focus:outline-none focus:border-cyan-500 font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-400 mb-1 font-mono">Description *</label>
                      <textarea
                        required
                        rows={3}
                        placeholder="Specify key client solutions delivered..."
                        value={newProjectForm.description}
                        onChange={(e) => setNewProjectForm({...newProjectForm, description: e.target.value})}
                        className="w-full p-2.5 rounded-lg bg-gray-950 border border-gray-800 text-white focus:outline-none focus:border-cyan-500 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-400 mb-1 font-mono">Image URL (Optional)</label>
                      <input 
                        type="text"
                        placeholder="Automatic cosmic card default if empty"
                        value={newProjectForm.image}
                        onChange={(e) => setNewProjectForm({...newProjectForm, image: e.target.value})}
                        className="w-full p-2.5 rounded-lg bg-gray-950 border border-gray-800 text-white focus:outline-none focus:border-cyan-500 font-mono"
                      />
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <input 
                        type="checkbox"
                        id="form-featured"
                        checked={newProjectForm.featured}
                        onChange={(e) => setNewProjectForm({...newProjectForm, featured: e.target.checked})}
                        className="rounded border-gray-850 accent-cyan-500 bg-gray-950 w-4 h-4 cursor-pointer"
                      />
                      <label htmlFor="form-featured" className="text-gray-400 font-mono text-[10px] select-none cursor-pointer">Set as Featured (cyan layout banner)</label>
                    </div>

                    {projectMessage && (
                      <p className="text-xs text-rose-300 font-mono">{projectMessage}</p>
                    )}

                    <button 
                      type="submit"
                      disabled={projectCreating}
                      className="w-full py-2.5 rounded-lg bg-cyan-950 border border-cyan-500/30 text-cyan-300 font-bold hover:bg-cyan-900/30 active:scale-95 transition-all outline-none flex items-center justify-center gap-1.5 uppercase tracking-wide font-mono"
                    >
                      {projectCreating ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" /> Deploying Build...
                        </>
                      ) : (
                        <>
                          {editingProject ? "Update Template Specs" : "Inject Template Build"} <ChevronRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>

                  {/* List of projects under Column 2 with Edit as well */}
                  <div className="pt-5 border-t border-gray-900/60 font-mono">
                    <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">SHOWCASE MANAGEMENT PIPELINE</span>
                    <div className="space-y-2 max-h-[170px] overflow-y-auto pr-1 text-[11px]">
                      {projectsList.map((p) => (
                        <div key={p.id} className="p-2 mb-2 bg-gray-950 text-gray-400 rounded border border-gray-900 flex justify-between items-center hover:border-cyan-500/20 transition-colors">
                          <span className="truncate max-w-[140px] font-bold text-white" title={p.name}>{p.name}</span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="text-[9px] text-cyan-400 bg-cyan-950/40 px-1.5 py-0.5 rounded uppercase font-mono">{p.category}</span>
                            <button 
                              onClick={() => handleEditProject(p)}
                              className="p-1 text-gray-500 hover:text-cyan-400 transition-colors cursor-pointer"
                              title="Edit/Change Template"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => deleteProject(p.id, p.name)}
                              className="p-1 text-gray-500 hover:text-rose-400 transition-colors hover:bg-rose-500/10 rounded"
                              title="Delete project from db"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Column 3: Live Testimonials Feedback Injector & Editor Sheet (span 4) */}
                <div id="testimonial-injector-form" className="lg:col-span-4 space-y-6 text-left border-t lg:border-t-0 border-gray-800 lg:pl-6 pt-6 lg:pt-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                      {editingTestimonial ? <Edit3 className="w-4 h-4 animate-pulse" /> : <MessageSquare className="w-4 h-4" />}
                      {editingTestimonial ? "Change Client Heart" : "Live Testimonial Injector"}
                    </h3>
                    <button 
                      onClick={resetTestimonials}
                      className="text-[10px] font-mono text-purple-400 hover:text-purple-300 border border-purple-500/20 hover:border-purple-500/40 px-2 py-0.5 bg-purple-950/20 rounded transition-all"
                      title="Reset testimonials dataset to seeding"
                    >
                      Reset Seeds
                    </button>
                  </div>

                  {editingTestimonial && (
                    <div className="p-2.5 rounded-lg bg-purple-950/20 border border-purple-500/30 text-purple-300 text-[10px] uppercase font-mono flex items-center justify-between animate-pulse">
                      <span>Editing: {editingTestimonial.authorName}</span>
                      <button 
                        onClick={handleCancelTestimonialEdit}
                        className="text-[9px] px-1.5 py-0.5 bg-purple-900/40 hover:bg-purple-900 hover:text-white rounded"
                      >
                        Cancel Edit
                      </button>
                    </div>
                  )}

                  <form onSubmit={handleTestimonialSubmit} className="space-y-4 text-xs">
                    <div>
                      <label className="block text-gray-400 mb-1 font-mono">Feedback Review Text *</label>
                      <textarea
                        required
                        rows={3}
                        placeholder="Add client experience metrics. Use [COMPANY] to dynamically represent your brand name."
                        value={newTestimonialForm.text}
                        onChange={(e) => setNewTestimonialForm({...newTestimonialForm, text: e.target.value})}
                        className="w-full p-2.5 rounded-lg bg-gray-950 border border-gray-800 text-white focus:outline-none focus:border-purple-500 font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-gray-400 mb-1 font-mono">Client Name *</label>
                        <input 
                          type="text"
                          required
                          placeholder="Syed Shahul Ameeth.R"
                          value={newTestimonialForm.authorName}
                          onChange={(e) => setNewTestimonialForm({...newTestimonialForm, authorName: e.target.value})}
                          className="w-full p-2.5 rounded-lg bg-gray-950 border border-gray-800 text-white focus:outline-none focus:border-purple-500 font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-400 mb-1 font-mono">Client Designation</label>
                        <input 
                          type="text"
                          placeholder="CEO, KIPTO"
                          value={newTestimonialForm.authorRole}
                          onChange={(e) => setNewTestimonialForm({...newTestimonialForm, authorRole: e.target.value})}
                          className="w-full p-2.5 rounded-lg bg-gray-950 border border-gray-800 text-white focus:outline-none focus:border-purple-500 font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-400 mb-1 font-mono">Avatar Initials (Optional)</label>
                      <input 
                        type="text"
                        placeholder="e.g. VS (Auto-generated from initials if blank)"
                        maxLength={2}
                        value={newTestimonialForm.avatarInitials}
                        onChange={(e) => setNewTestimonialForm({...newTestimonialForm, avatarInitials: e.target.value})}
                        className="w-full p-2.5 rounded-lg bg-gray-950 border border-gray-800 text-white focus:outline-none focus:border-purple-500 font-mono uppercase text-center"
                      />
                    </div>

                    {testimonialMessage && (
                      <p className="text-xs text-rose-300 font-mono">{testimonialMessage}</p>
                    )}

                    <button 
                      type="submit"
                      disabled={testimonialCreating}
                      className="w-full py-2.5 rounded-lg bg-purple-950 border border-purple-500/30 text-purple-300 font-bold hover:bg-purple-900/30 active:scale-95 transition-all outline-none flex items-center justify-center gap-1.5 uppercase tracking-wide font-mono"
                    >
                      {testimonialCreating ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving Client Review...
                        </>
                      ) : (
                        <>
                          {editingTestimonial ? "Update Feedback Build" : "Deploy Client Heart"} <ChevronRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>

                  {/* List of testimonials in dynamic database store */}
                  <div className="pt-5 border-t border-gray-900/60 font-mono">
                    <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">TESTIMONIAL PIPELINE CLOUD</span>
                    <div className="space-y-2 max-h-[170px] overflow-y-auto pr-1 text-[11px]">
                      {testimonialsList.map((t) => (
                        <div key={t.id} className="p-2 mb-2 bg-gray-950 text-gray-400 rounded border border-gray-900 flex justify-between items-center hover:border-purple-500/20 transition-colors">
                          <div className="truncate max-w-[140px] text-left">
                            <span className="font-bold text-white block truncate" title={t.authorName}>{t.authorName}</span>
                            <span className="text-[9px] text-gray-500 block truncate leading-none" title={t.authorRole}>{t.authorRole}</span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button 
                              onClick={() => handleEditTestimonial(t)}
                              className="p-1 text-gray-500 hover:text-purple-400 transition-colors"
                              title="Edit/Change Feedback"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => handleDeleteTestimonial(t.id, t.authorName)}
                              className="p-1 text-gray-500 hover:text-rose-400 transition-colors hover:bg-rose-500/10 rounded"
                              title="Delete testimonial"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>

        </div>
      </section>

      {/* CONTACT SECTION (Hire Us) */}
      <section id="contact" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center scroll-mt-20">
        
        <div className="flex flex-col items-center mb-16 text-center space-y-3">
          <span className="text-xs font-mono font-bold tracking-widest text-[#7c3aed] uppercase">// CONNECT CHANNELS</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Let's Build Something Great</h2>
          <p className="text-gray-400 max-w-lg text-sm">
            Ready to design modern user experiences? Submit your inquiry blueprint, and we'll craft your custom solution.
          </p>
          <div className="h-[2px] w-20 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-lg mt-2"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-stretch">
          
          {/* Info Details column */}
          <div className="lg:col-span-5 bg-[#0d1322] border border-gray-800 rounded-3xl p-8 flex flex-col justify-between text-left space-y-8">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white">Contact Information</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Connect with {company.name} developers instantly. Ideal for small-scale web profiles, custom company layouts, full-stack database links, or custom API chatbots!
              </p>

              <div className="space-y-4 pt-4">
                
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-500 font-mono">SEND BLUEPRINT EMAIL</span>
                    <a href={`mailto:${company.email}`} className="text-sm font-semibold text-white hover:text-purple-400">
                      {company.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-500 font-mono">CALL DIRECT PHONE</span>
                    <a href={`tel:${company.phone.replace(/\s+/g, '')}`} className="text-sm font-semibold text-white hover:text-cyan-400">
                      {company.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-500 font-mono">HEADQUARTERS LOCATION</span>
                    <span className="text-sm font-semibold text-white">
                      {company.address}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Channels */}
            <div className="pt-6 border-t border-gray-900 max-w-xs">
              <span className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-3">FOLLOW CORE CHANNELS</span>
              <div className="flex gap-4">
                <a href="#github" className="p-2 bg-gray-950 border border-gray-850 hover:border-purple-500 text-gray-400 hover:text-purple-400 rounded-lg transition-all">
                  <Github className="w-4 h-4" />
                </a>
                <a href="#linkedin" className="p-2 bg-gray-950 border border-gray-850 hover:border-cyan-500 text-gray-400 hover:text-cyan-400 rounded-lg transition-all">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#instagram" className="p-2 bg-gray-950 border border-gray-850 hover:border-pink-500 text-gray-400 hover:text-pink-400 rounded-lg transition-all">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#facebook" className="p-2 bg-gray-950 border border-gray-850 hover:border-indigo-500 text-gray-400 hover:text-indigo-400 rounded-lg transition-all">
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Contact Lead Form Column */}
          <div className="lg:col-span-7 bg-[#0d1322] border border-gray-800 rounded-3xl p-8 text-left">
            <h3 className="text-xl font-bold text-white mb-6">Inquiry Submission Sheet</h3>
            
            <form onSubmit={handleContactSubmit} className="space-y-5 text-sm">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-400 block mb-1.5 font-mono">Your Full Name *</label>
                  <input 
                    type="text"
                    required
                    placeholder="Syed Shahul Ameeth.R"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-300 dark:border-gray-750 focus:outline-none focus:border-purple-500 transition-all font-sans text-sm"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-400 block mb-1.5 font-mono">Your Email Address *</label>
                  <input 
                    type="email"
                    required
                    placeholder="syedshahulameeth@gmail.com"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-300 dark:border-gray-750 focus:outline-none focus:border-purple-500 transition-all font-sans text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-400 block mb-1.5 font-mono">Subject Blueprint Inquiry</label>
                <input 
                  type="text"
                  placeholder="Need Next.js Web App with Gemini bot integration"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-300 dark:border-gray-750 focus:outline-none focus:border-purple-500 transition-all font-sans text-sm"
                />
              </div>

              <div>
                <label className="text-xs text-gray-400 block mb-1.5 font-mono">Detailed Requirements & Scope *</label>
                <textarea 
                  required
                  rows={4}
                  placeholder={`Hi ${company.name}, I need a comprehensive web application with an secure admin interface, visual dashboard metrics, and smooth scroll transitions. Let me know your estimated timeline.`}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-300 dark:border-gray-750 focus:outline-none focus:border-purple-500 transition-all font-sans text-sm"
                />
              </div>

              {contactError && (
                <p className="text-xs text-rose-400 font-mono font-bold">{contactError}</p>
              )}

              {contactSuccess && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs font-mono">
                  ✨ Inquiry captured! {company.name} database logged. View this lead instantly in the 'Developer Control Center' above!
                </div>
              )}

              <button 
                type="submit"
                disabled={contactSubmitting}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-1.5 uppercase font-mono tracking-wider shadow shadow-purple-500/10"
              >
                {contactSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> REGISTERING LEAD...
                  </>
                ) : (
                  <>
                    Transmit Inquiry <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

            </form>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 py-12 border-t border-gray-900 mt-auto text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg overflow-hidden bg-gray-950 border border-purple-500/25 flex items-center justify-center">
              <img src={kiptoLogo} alt={`${company.name} Logo`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <span className="font-bold text-white text-[13px] tracking-wider">{company.name}</span>
            <span className="text-gray-600">| © 2026 {company.name}. All Rights Reserved.</span>
          </div>

          <div className="flex gap-6 font-medium">
            <a href="#privacy" className="hover:text-white transition-all">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-all">Terms & Conditions</a>
            <a href="#support" className="hover:text-white transition-all">Support Desk</a>
          </div>

        </div>
      </footer>

      {/* FLOATING CHAT TRIGGER BUTTON */}
      {!chatOpen && (
        <button 
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 z-40 p-4 bg-gradient-to-tr from-purple-600 to-cyan-500 text-white rounded-full shadow-2xl shadow-purple-600/30 active:scale-95 hover:scale-105 hover:rotate-3 transition-all"
          aria-label="Open AI Assistant"
        >
          <MessageSquare className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full inline-block animate-ping"></span>
        </button>
      )}

      {/* EXPANDABLE CHATBOT DRAWER (Synced with /api/chat) */}
      {chatOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-full max-w-[370px] bg-gray-900 border border-gray-800 rounded-3xl shadow-2xl overflow-hidden animate-slideUp">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-800 to-indigo-900 px-4 py-4 flex items-center justify-between shadow">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-purple-950/80 flex items-center justify-center border border-purple-400/20 text-cyan-400">
                <Cpu className="w-4 h-4 text-cyan-400 animate-pulse" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-white flex items-center gap-1 leading-none">
                  {company.name} AI Assistant
                </h4>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono font-medium mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span> Online (Gemini 3.5)
                </span>
              </div>
            </div>
            <button 
              onClick={() => setChatOpen(false)}
              className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="h-[280px] overflow-y-auto p-4 space-y-3.5 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
            {chatMessages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex gap-2.5 max-w-[85%] text-left ${msg.sender === "user" ? "ml-auto flex-row-reverse" : ""}`}
              >
                {/* Avatar Icon */}
                {msg.sender === "user" ? (
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] uppercase shrink-0 font-bold bg-cyan-500/15 text-cyan-300">
                    <User className="w-3.5 h-3.5" />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full overflow-hidden flex items-center justify-center shrink-0 border border-purple-500/30 bg-gray-950">
                    <img src={kiptoLogo} alt="AI" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                )}

                {/* Bubble */}
                <div className="space-y-1">
                  <div className={`p-3 rounded-2xl text-[11px] leading-relaxed ${
                    msg.sender === "user" 
                      ? "bg-purple-600 text-white rounded-tr-none" 
                      : "bg-[#141b2c] border border-gray-800/80 text-gray-200 rounded-tl-none"
                  }`}>
                    {msg.text}
                  </div>
                  <span className="block text-[8px] text-gray-500 font-mono text-right px-1">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {/* Simulated/Real Typing load state */}
            {chatLoading && (
              <div className="flex gap-2.5 max-w-[80%] text-left">
                <div className="w-6 h-6 rounded-full overflow-hidden flex items-center justify-center shrink-0 border border-purple-500/30 bg-gray-950">
                  <img src={kiptoLogo} alt="AI" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="bg-[#141b2c] border border-gray-800/80 p-3 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce delay-100"></span>
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-200"></span>
                </div>
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>

          {/* Quick chips suggested input */}
          <div className="pb-2 border-t border-gray-800/50 bg-[#0d1322]">
            <span className="block text-[8px] font-mono text-gray-500 text-left pt-2 px-3 uppercase tracking-wider font-bold">Suggested questions</span>
            <div className="flex gap-1.5 overflow-x-auto py-1 px-3 whitespace-nowrap scrollbar-none scrollbar-invisible">
              {suggestChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    handleAISend(chip);
                  }}
                  className="px-2.5 py-1 bg-gray-950 hover:bg-purple-950/40 border border-gray-800 hover:border-purple-500/20 rounded-lg text-[9px] text-gray-300 hover:text-purple-300 transition-all cursor-pointer inline-block"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Footer input form */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleAISend(chatInput);
            }}
            className="p-3 bg-gray-950 flex items-center gap-2 border-t border-gray-800"
          >
            <input 
              type="text"
              placeholder={`Ask ${company.name} AI (e.g. NextJS price...)`}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 bg-gray-900 text-[11px] placeholder-gray-600 border border-gray-800 focus:outline-none focus:border-purple-500 text-white rounded-xl py-2 px-3.5 font-mono"
            />
            <button 
              type="submit"
              disabled={!chatInput.trim()}
              className="p-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white disabled:bg-gray-800 disabled:text-gray-600 transition-all outline-none"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}
