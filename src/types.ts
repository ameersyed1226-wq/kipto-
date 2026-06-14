export interface Project {
  id: string;
  name: string;
  technology: string[];
  description: string;
  image: string;
  featured: boolean;
  category: "Web App" | "AI Mobile" | "Design" | "Software";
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

export interface ServiceItem {
  name: string;
  description: string;
  iconName: string; // Name of Lucide icon to display dynamically
}
