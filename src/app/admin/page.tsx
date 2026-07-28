"use client";

import React, { useEffect, useState } from "react";
import { 
  User, Briefcase, Cpu, Award, MessageSquare, Clock, Plus, Trash2, 
  Upload, Save, LogOut, CheckCircle, AlertTriangle, Eye, EyeOff, LayoutGrid, Terminal 
} from "lucide-react";

interface Profile {
  name: string;
  email: string;
  phone: string;
  location: string;
  timezone: string;
  resumeUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  availableForWork: boolean;
  avatar: string;
  heroDescription: string;
  bioTitle: string;
  bioParagraphs: string[];
  titles: string[];
  web3FormsKey: string;
  experienceYears: number;
  projectsFinished: number;
  happyClients: number;
}

interface Service {
  title: string;
  description: string;
  icon: string;
  color: string;
}

interface Skill {
  name: string;
  percentage: number;
}

interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  tech: string[];
  image: string;
  github: string;
  live: string;
  featured: boolean;
}

interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  content: string;
  rating: number;
  image: string;
}

interface TimelineItem {
  year: string;
  role: string;
  company: string;
  description: string;
}

interface TechStack {
  row1: string[];
  row2: string[];
}

interface PortfolioData {
  profile: Profile;
  services: Service[];
  skills: Skill[];
  techStack: TechStack;
  projects: Project[];
  testimonials: Testimonial[];
  timeline: TimelineItem[];
}

const AVAILABLE_ICONS = ["Code2", "Layers", "Cpu", "Palette", "Wind", "Bot", "Zap", "Sparkles", "Globe", "Github", "ExternalLink", "Shield", "Terminal"];
const AVAILABLE_COLORS = [
  "from-primary to-accent",
  "from-text via-secondary to-primary",
  "from-secondary to-primary",
  "from-accent to-secondary",
  "from-primary to-secondary",
  "from-accent via-primary to-secondary",
  "from-secondary to-accent"
];

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("general");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  // Core portfolio state
  const [data, setData] = useState<PortfolioData | null>(null);

  // Authentication check
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth");
        if (res.ok) {
          setAuthenticated(true);
          fetchPortfolioData();
        } else {
          setAuthenticated(false);
          setLoading(false);
        }
      } catch {
        setAuthenticated(false);
        setLoading(false);
      }
    }
    checkAuth();
  }, []);

  const fetchPortfolioData = async () => {
    try {
      const res = await fetch("/api/portfolio");
      if (res.ok) {
        const portfolioData = await res.json();
        setData(portfolioData);
      } else {
        showToast("Failed to load portfolio data", "error");
      }
    } catch {
      showToast("Network error loading data", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        setAuthenticated(true);
        setLoading(true);
        fetchPortfolioData();
      } else {
        const err = await res.json();
        setAuthError(err.error || "Login failed");
      }
    } catch {
      setAuthError("Network error. Try again.");
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth", { method: "DELETE" });
      setAuthenticated(false);
      setData(null);
    } catch {
      showToast("Logout failed", "error");
    }
  };

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    try {
      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        showToast("Changes saved successfully!");
      } else {
        const err = await res.json();
        showToast(err.error || "Failed to save changes", "error");
      }
    } catch {
      showToast("Network error while saving", "error");
    } finally {
      setSaving(false);
    }
  };

  // Image Upload handler
  const handleImageUpload = async (file: File, type: "avatar" | "project" | "testimonial", index?: number) => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const resData = await res.json();
      
      if (res.ok && resData.success) {
        showToast("Image uploaded successfully!");
        if (type === "avatar") {
          updateProfile("avatar", resData.url);
        } else if (type === "project" && index !== undefined && data) {
          const updatedProjects = [...data.projects];
          updatedProjects[index].image = resData.url;
          setData({ ...data, projects: updatedProjects });
        } else if (type === "testimonial" && index !== undefined && data) {
          const updatedTestimonials = [...data.testimonials];
          updatedTestimonials[index].image = resData.url;
          setData({ ...data, testimonials: updatedTestimonials });
        }
      } else {
        showToast(resData.error || "Upload failed", "error");
      }
    } catch {
      showToast("Upload network error", "error");
    }
  };

  // State update helpers
  const updateProfile = (field: keyof Profile, value: any) => {
    if (!data) return;
    setData({
      ...data,
      profile: {
        ...data.profile,
        [field]: value
      }
    });
  };

  if (authenticated === null || (authenticated && !data)) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center relative">
        <div className="absolute w-[300px] h-[300px] rounded-full bg-primary/10 blur-[100px] animate-pulse" />
        <div className="text-center z-10 flex flex-col items-center space-y-4">
          <div className="w-12 h-12 rounded-full border-t-2 border-r-2 border-primary animate-spin" />
          <p className="text-muted text-sm font-semibold tracking-wider">Verifying Session...</p>
        </div>
      </div>
    );
  }

  // LOGIN SCREEN
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#0a0518] text-text flex items-center justify-center p-6 relative overflow-hidden font-sans">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[120px] pointer-events-none" />

        <div className="glass max-w-md w-full rounded-3xl p-8 md:p-10 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] border border-white/5 relative z-10">
          <div className="flex flex-col items-center space-y-4 mb-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow-lg">
              <Terminal size={32} />
            </div>
            <h1 className="text-3xl font-display font-extrabold tracking-tight">Antigravity CMS</h1>
            <p className="text-xs text-muted max-w-xs leading-relaxed">
              Secure developer administration workspace. Authenticate using your custom administration PIN.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted uppercase tracking-wider pl-1">Admin Access Pin</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors pr-10 font-mono"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-muted hover:text-text transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {authError && (
              <div className="flex items-center space-x-2 text-red-400 text-xs pl-1 animate-shake">
                <AlertTriangle size={14} />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer text-sm"
            >
              Sign In to Workspace
            </button>
          </form>

          <div className="mt-8 text-center border-t border-border-custom pt-6">
            <span className="text-[10px] text-muted tracking-wider uppercase font-semibold">
              LOCAL PORTFOLIO CONTROL SYSTEM
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ADMIN DASHBOARD SCREEN
  const tabs = [
    { id: "general", name: "Bio & General", icon: <User size={16} /> },
    { id: "services", name: "Services", icon: <Briefcase size={16} /> },
    { id: "skills", name: "Tech Stack", icon: <Cpu size={16} /> },
    { id: "projects", name: "Portfolio Projects", icon: <Award size={16} /> },
    { id: "testimonials", name: "Testimonials", icon: <MessageSquare size={16} /> },
    { id: "timeline", name: "Career Journey", icon: <Clock size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-[#0a0518] text-text font-sans flex flex-col">
      {/* Toast Alert */}
      {toast && (
        <div className={`fixed top-6 right-6 z-50 px-5 py-3.5 rounded-2xl flex items-center space-x-3 shadow-2xl border transition-all duration-300 transform scale-100 ${
          toast.type === "success" 
            ? "bg-secondary/10 border-secondary/20 text-secondary" 
            : "bg-red-500/10 border-red-500/20 text-red-400"
        }`}>
          {toast.type === "success" ? <CheckCircle size={18} /> : <AlertTriangle size={18} />}
          <span className="text-sm font-semibold">{toast.message}</span>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border-custom px-6 py-4 flex items-center justify-between z-30">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow">
            <Terminal size={20} />
          </div>
          <div>
            <h1 className="text-lg font-display font-extrabold tracking-tight">Antigravity Console</h1>
            <span className="text-[10px] text-muted font-bold tracking-widest uppercase">Content Management Hub</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-5 py-2.5 bg-gradient-to-r from-primary to-secondary hover:opacity-90 disabled:opacity-50 text-white text-xs font-bold rounded-full flex items-center space-x-2 shadow-lg transition-all scale-100 active:scale-[0.98] cursor-pointer"
          >
            <Save size={14} />
            <span>{saving ? "Saving Changes..." : "Save Workspace"}</span>
          </button>
          <button
            onClick={handleLogout}
            className="p-2.5 bg-white/5 border border-border-custom rounded-full hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 transition-all cursor-pointer"
            title="Log Out"
          >
            <LogOut size={15} />
          </button>
        </div>
      </header>

      {/* Dashboard Body */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-[260px] bg-background/50 border-r border-border-custom p-4 space-y-2 flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible shrink-0 select-none">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full px-4 py-3 rounded-xl flex items-center space-x-3 text-xs font-semibold border transition-all cursor-pointer shrink-0 ${
                activeTab === tab.id
                  ? "bg-primary border-primary text-white shadow-md"
                  : "bg-transparent border-transparent text-muted hover:text-text hover:bg-white/5"
              }`}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          ))}
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-5xl">
          {data && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* TAB 1: GENERAL */}
              {activeTab === "general" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-border-custom pb-4">
                    <h2 className="text-xl font-display font-extrabold flex items-center space-x-2">
                      <User className="text-primary" size={20} />
                      <span>General & Bio Settings</span>
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted">Developer Name</label>
                      <input
                        type="text"
                        value={data.profile.name}
                        onChange={(e) => updateProfile("name", e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted">Contact Email</label>
                      <input
                        type="email"
                        value={data.profile.email}
                        onChange={(e) => updateProfile("email", e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted">Contact Phone</label>
                      <input
                        type="text"
                        value={data.profile.phone}
                        onChange={(e) => updateProfile("phone", e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted">Location</label>
                      <input
                        type="text"
                        value={data.profile.location}
                        onChange={(e) => updateProfile("location", e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted">Timezone / Availability Footer</label>
                      <input
                        type="text"
                        value={data.profile.timezone}
                        onChange={(e) => updateProfile("timezone", e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted">Resume File Link / PDF Path</label>
                      <input
                        type="text"
                        value={data.profile.resumeUrl}
                        onChange={(e) => updateProfile("resumeUrl", e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted">GitHub Profile URL</label>
                      <input
                        type="text"
                        value={data.profile.githubUrl}
                        onChange={(e) => updateProfile("githubUrl", e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted">LinkedIn Profile URL</label>
                      <input
                        type="text"
                        value={data.profile.linkedinUrl}
                        onChange={(e) => updateProfile("linkedinUrl", e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted">Web3Forms Access Key (Contact Page)</label>
                      <input
                        type="text"
                        value={data.profile.web3FormsKey}
                        onChange={(e) => updateProfile("web3FormsKey", e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="flex items-center space-x-3 pt-6">
                      <input
                        type="checkbox"
                        id="availableForWork"
                        checked={data.profile.availableForWork}
                        onChange={(e) => updateProfile("availableForWork", e.target.checked)}
                        className="w-4 h-4 rounded bg-white/5 border border-border-custom focus:ring-0 text-primary cursor-pointer"
                      />
                      <label htmlFor="availableForWork" className="text-xs font-semibold text-text cursor-pointer">
                        Mark as "Available for projects" (Green ping on Hero)
                      </label>
                    </div>
                  </div>

                  <div className="border-t border-border-custom pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted">Years Experience Counter</label>
                      <input
                        type="number"
                        value={data.profile.experienceYears}
                        onChange={(e) => updateProfile("experienceYears", parseInt(e.target.value) || 0)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted">Projects Finished Counter</label>
                      <input
                        type="number"
                        value={data.profile.projectsFinished}
                        onChange={(e) => updateProfile("projectsFinished", parseInt(e.target.value) || 0)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted">Happy Clients Counter</label>
                      <input
                        type="number"
                        value={data.profile.happyClients}
                        onChange={(e) => updateProfile("happyClients", parseInt(e.target.value) || 0)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="border-t border-border-custom pt-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                    {/* Avatar Upload */}
                    <div className="md:col-span-4 flex flex-col items-center space-y-4 bg-white/5 border border-border-custom p-6 rounded-2xl text-center">
                      <label className="text-xs font-semibold text-muted uppercase tracking-wider">Profile Canvas Photo</label>
                      <div className="relative w-36 h-36 rounded-full overflow-hidden border border-white/10 shadow-lg bg-[#140b2b] flex items-center justify-center">
                        {data.profile.avatar ? (
                          <img src={data.profile.avatar} alt="Avatar Preview" className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-muted text-xs">No Photo</span>
                        )}
                      </div>
                      <label className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-border-custom text-xs font-bold rounded-full cursor-pointer flex items-center space-x-2 text-text transition-all">
                        <Upload size={13} />
                        <span>Upload File</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              handleImageUpload(e.target.files[0], "avatar");
                            }
                          }}
                        />
                      </label>
                      <span className="text-[9px] text-muted">Supports PNG/JPG with transparent/dark backdrops</span>
                    </div>

                    <div className="md:col-span-8 space-y-6">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-muted">Hero Description Bio Text</label>
                        <textarea
                          rows={2}
                          value={data.profile.heroDescription || ""}
                          onChange={(e) => updateProfile("heroDescription", e.target.value)}
                          className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors resize-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-muted">Rotating Title List (Comma-separated)</label>
                        <input
                          type="text"
                          value={data.profile.titles.join(", ")}
                          onChange={(e) => {
                            const parsed = e.target.value.split(",").map(t => t.trim()).filter(Boolean);
                            updateProfile("titles", parsed);
                          }}
                          className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-muted">Bio Section Header Title</label>
                        <input
                          type="text"
                          value={data.profile.bioTitle}
                          onChange={(e) => updateProfile("bioTitle", e.target.value)}
                          className="w-full px-4 py-2.5 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-4">
                        <label className="text-xs font-semibold text-muted flex justify-between items-center">
                          <span>Bio Paragraphs</span>
                          <button
                            onClick={() => {
                              const updated = [...data.profile.bioParagraphs, ""];
                              updateProfile("bioParagraphs", updated);
                            }}
                            className="text-primary hover:text-white flex items-center space-x-1 text-[11px] font-bold"
                          >
                            <Plus size={12} />
                            <span>Add Paragraph</span>
                          </button>
                        </label>
                        
                        {data.profile.bioParagraphs.map((para, i) => (
                          <div key={i} className="flex space-x-2 items-start">
                            <textarea
                              rows={3}
                              value={para}
                              onChange={(e) => {
                                const updated = [...data.profile.bioParagraphs];
                                updated[i] = e.target.value;
                                updateProfile("bioParagraphs", updated);
                              }}
                              className="flex-1 px-4 py-2 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-text focus:outline-none transition-colors resize-none"
                            />
                            <button
                              onClick={() => {
                                const updated = data.profile.bioParagraphs.filter((_, idx) => idx !== i);
                                updateProfile("bioParagraphs", updated);
                              }}
                              className="p-2.5 bg-white/5 border border-border-custom hover:border-red-500/20 hover:text-red-400 rounded-xl transition-all"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: SERVICES */}
              {activeTab === "services" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-border-custom pb-4">
                    <h2 className="text-xl font-display font-extrabold flex items-center space-x-2">
                      <Briefcase className="text-primary" size={20} />
                      <span>Services Offered</span>
                    </h2>
                    <button
                      onClick={() => {
                        const newService: Service = {
                          title: "New Service",
                          description: "Short description of what you offer.",
                          icon: "Code2",
                          color: "from-primary to-accent"
                        };
                        setData({ ...data, services: [...data.services, newService] });
                      }}
                      className="px-4 py-2 bg-primary/10 border border-primary/20 text-primary text-xs font-bold rounded-full flex items-center space-x-1 hover:bg-primary hover:text-white transition-all cursor-pointer"
                    >
                      <Plus size={12} />
                      <span>Add New Service</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {data.services.map((service, index) => (
                      <div key={index} className="glass border border-border-custom rounded-2xl p-6 relative group space-y-4">
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => {
                              const updated = data.services.filter((_, i) => i !== index);
                              setData({ ...data, services: updated });
                            }}
                            className="p-1.5 bg-white/5 border border-white/5 rounded-lg hover:border-red-500/20 hover:text-red-400 transition-all cursor-pointer"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[10px] font-semibold text-muted uppercase">Service Title</label>
                            <input
                              type="text"
                              value={service.title}
                              onChange={(e) => {
                                const updated = [...data.services];
                                updated[index].title = e.target.value;
                                setData({ ...data, services: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors"
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="text-[10px] font-semibold text-muted uppercase">Lucide Icon name</label>
                            <select
                              value={service.icon}
                              onChange={(e) => {
                                const updated = [...data.services];
                                updated[index].icon = e.target.value;
                                setData({ ...data, services: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors text-text"
                            >
                              {AVAILABLE_ICONS.map(icon => (
                                <option key={icon} value={icon} className="bg-background text-text">{icon}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-semibold text-muted uppercase">Gradient Color Theme</label>
                          <select
                            value={service.color}
                            onChange={(e) => {
                              const updated = [...data.services];
                              updated[index].color = e.target.value;
                              setData({ ...data, services: updated });
                            }}
                            className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors text-text"
                          >
                            {AVAILABLE_COLORS.map(color => (
                              <option key={color} value={color} className="bg-background text-text">{color}</option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-semibold text-muted uppercase">Description</label>
                          <textarea
                            rows={2}
                            value={service.description}
                            onChange={(e) => {
                              const updated = [...data.services];
                              updated[index].description = e.target.value;
                              setData({ ...data, services: updated });
                            }}
                            className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors resize-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: SKILLS */}
              {activeTab === "skills" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-border-custom pb-4">
                    <h2 className="text-xl font-display font-extrabold flex items-center space-x-2">
                      <Cpu className="text-primary" size={20} />
                      <span>Tech Stack & Skill Matrix</span>
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                    
                    {/* Skills Grid */}
                    <div className="md:col-span-7 bg-white/5 border border-border-custom rounded-2xl p-6 space-y-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-semibold text-muted uppercase tracking-wider">Proficiency Skill Bars</span>
                        <button
                          onClick={() => {
                            const newSkill: Skill = { name: "New Skill", percentage: 80 };
                            setData({ ...data, skills: [...data.skills, newSkill] });
                          }}
                          className="text-primary hover:text-white flex items-center space-x-1 text-[11px] font-bold"
                        >
                          <Plus size={12} />
                          <span>Add Skill</span>
                        </button>
                      </div>

                      {data.skills.map((skill, index) => (
                        <div key={index} className="flex items-center space-x-4 p-3 glass border border-white/5 rounded-xl">
                          <div className="flex-1 space-y-1">
                            <input
                              type="text"
                              value={skill.name}
                              onChange={(e) => {
                                const updated = [...data.skills];
                                updated[index].name = e.target.value;
                                setData({ ...data, skills: updated });
                              }}
                              className="bg-transparent border-b border-transparent focus:border-primary hover:border-white/10 px-1 py-0.5 text-xs font-semibold text-text focus:outline-none transition-all w-1/2"
                            />
                            <div className="flex items-center space-x-2">
                              <input
                                type="range"
                                min="0"
                                max="100"
                                value={skill.percentage}
                                onChange={(e) => {
                                  const updated = [...data.skills];
                                  updated[index].percentage = parseInt(e.target.value) || 0;
                                  setData({ ...data, skills: updated });
                                }}
                                className="flex-1 accent-primary h-1 bg-border-custom rounded-lg appearance-none cursor-pointer"
                              />
                              <span className="text-[10px] font-bold text-muted w-8 text-right">{skill.percentage}%</span>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => {
                              const updated = data.skills.filter((_, i) => i !== index);
                              setData({ ...data, skills: updated });
                            }}
                            className="p-1.5 bg-white/5 border border-white/5 hover:border-red-500/20 hover:text-red-400 rounded-lg transition-all cursor-pointer"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Logo Ticker */}
                    <div className="md:col-span-5 bg-white/5 border border-border-custom rounded-2xl p-6 space-y-6">
                      <div className="flex flex-col space-y-1">
                        <span className="text-xs font-semibold text-muted uppercase tracking-wider">Logo Ticker Items</span>
                        <p className="text-[10px] text-muted">Words animating continuously in the bottom sections.</p>
                      </div>

                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-semibold text-muted uppercase">Row 1 Ticker (Comma-separated)</label>
                          <textarea
                            rows={3}
                            value={data.techStack.row1.join(", ")}
                            onChange={(e) => {
                              const parsed = e.target.value.split(",").map(w => w.trim()).filter(Boolean);
                              setData({
                                ...data,
                                techStack: {
                                  ...data.techStack,
                                  row1: parsed
                                }
                              });
                            }}
                            className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-xs focus:outline-none transition-colors resize-none"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-semibold text-muted uppercase">Row 2 Ticker (Comma-separated)</label>
                          <textarea
                            rows={3}
                            value={data.techStack.row2.join(", ")}
                            onChange={(e) => {
                              const parsed = e.target.value.split(",").map(w => w.trim()).filter(Boolean);
                              setData({
                                ...data,
                                techStack: {
                                  ...data.techStack,
                                  row2: parsed
                                }
                              });
                            }}
                            className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-xl focus:border-primary text-xs focus:outline-none transition-colors resize-none"
                          />
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* TAB 4: PROJECTS */}
              {activeTab === "projects" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-border-custom pb-4">
                    <h2 className="text-xl font-display font-extrabold flex items-center space-x-2">
                      <Award className="text-primary" size={20} />
                      <span>Portfolio Projects Showcase</span>
                    </h2>
                    <button
                      onClick={() => {
                        const newProject: Project = {
                          id: Date.now(),
                          title: "New Project Showcase",
                          description: "Short details of what was engineered.",
                          category: "Web App",
                          tech: ["React", "CSS3"],
                          image: "/multi-step-form.png",
                          github: "https://github.com",
                          live: "https://example.com",
                          featured: false
                        };
                        setData({ ...data, projects: [newProject, ...data.projects] });
                      }}
                      className="px-4 py-2 bg-primary/10 border border-primary/20 text-primary text-xs font-bold rounded-full flex items-center space-x-1 hover:bg-primary hover:text-white transition-all cursor-pointer"
                    >
                      <Plus size={12} />
                      <span>Add New Project</span>
                    </button>
                  </div>

                  <div className="space-y-6">
                    {data.projects.map((project, index) => (
                      <div key={project.id} className="glass border border-border-custom rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 relative group">
                        
                        {/* Remove button */}
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => {
                              const updated = data.projects.filter((p) => p.id !== project.id);
                              setData({ ...data, projects: updated });
                            }}
                            className="p-1.5 bg-white/5 border border-white/5 rounded-lg hover:border-red-500/20 hover:text-red-400 transition-all cursor-pointer"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>

                        {/* Image Preview / Upload */}
                        <div className="md:w-1/3 flex flex-col items-center justify-center space-y-3 bg-[#110926] border border-white/5 p-4 rounded-2xl shrink-0">
                          <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-background relative border border-white/10">
                            {project.image ? (
                              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[10px] text-muted">No Image Path</div>
                            )}
                          </div>
                          
                          <label className="w-full py-2 bg-white/5 hover:bg-white/10 border border-border-custom text-[11px] font-bold rounded-full cursor-pointer flex justify-center items-center space-x-2 text-text transition-all">
                            <Upload size={12} />
                            <span>Upload Mockup</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  handleImageUpload(e.target.files[0], "project", index);
                                }
                              }}
                            />
                          </label>
                          <input
                            type="text"
                            placeholder="Or enter path e.g. /apex3d.png"
                            value={project.image}
                            onChange={(e) => {
                              const updated = [...data.projects];
                              updated[index].image = e.target.value;
                              setData({ ...data, projects: updated });
                            }}
                            className="w-full text-center bg-transparent border-b border-white/5 hover:border-white/10 focus:border-primary text-[10px] text-muted focus:outline-none transition-all py-0.5 font-mono"
                          />
                        </div>

                        {/* Details form */}
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-muted uppercase">Project Title</label>
                            <input
                              type="text"
                              value={project.title}
                              onChange={(e) => {
                                const updated = [...data.projects];
                                updated[index].title = e.target.value;
                                setData({ ...data, projects: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors"
                            />
                          </div>

                          <div className="space-y-1 col-span-1">
                            <div className="flex items-center space-x-3 pt-6 pl-1">
                              <input
                                type="checkbox"
                                id={`featured-${project.id}`}
                                checked={project.featured}
                                onChange={(e) => {
                                  const updated = data.projects.map((p, idx) => ({
                                    ...p,
                                    featured: idx === index ? e.target.checked : false // Only one featured project
                                  }));
                                  setData({ ...data, projects: updated });
                                  if (e.target.checked) {
                                    showToast("Updated featured project!");
                                  }
                                }}
                                className="w-4 h-4 rounded bg-white/5 border border-border-custom focus:ring-0 text-primary cursor-pointer"
                              />
                              <label htmlFor={`featured-${project.id}`} className="text-xs font-semibold text-text cursor-pointer">
                                Mark as "Featured Work" (Top carousel showcase)
                              </label>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-muted uppercase">Category</label>
                            <select
                              value={project.category}
                              onChange={(e) => {
                                const updated = [...data.projects];
                                updated[index].category = e.target.value;
                                setData({ ...data, projects: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors text-text"
                            >
                              <option value="Web App" className="bg-background">Web App</option>
                              <option value="Interactive" className="bg-background">Interactive</option>
                              <option value="AI" className="bg-background">AI</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-muted uppercase">Tech Stack (Comma-separated)</label>
                            <input
                              type="text"
                              value={project.tech.join(", ")}
                              onChange={(e) => {
                                const updated = [...data.projects];
                                updated[index].tech = e.target.value.split(",").map(t => t.trim()).filter(Boolean);
                                setData({ ...data, projects: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-muted uppercase">Live Preview Link</label>
                            <input
                              type="text"
                              value={project.live}
                              onChange={(e) => {
                                const updated = [...data.projects];
                                updated[index].live = e.target.value;
                                setData({ ...data, projects: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors font-mono"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-muted uppercase">GitHub Code Link</label>
                            <input
                              type="text"
                              value={project.github}
                              onChange={(e) => {
                                const updated = [...data.projects];
                                updated[index].github = e.target.value;
                                setData({ ...data, projects: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors font-mono"
                            />
                          </div>

                          <div className="space-y-1 col-span-2">
                            <label className="text-[10px] font-semibold text-muted uppercase">Description</label>
                            <textarea
                              rows={2}
                              value={project.description}
                              onChange={(e) => {
                                const updated = [...data.projects];
                                updated[index].description = e.target.value;
                                setData({ ...data, projects: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors resize-none"
                            />
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: TESTIMONIALS */}
              {activeTab === "testimonials" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-border-custom pb-4">
                    <h2 className="text-xl font-display font-extrabold flex items-center space-x-2">
                      <MessageSquare className="text-primary" size={20} />
                      <span>Client Testimonials</span>
                    </h2>
                    <button
                      onClick={() => {
                        const newTestimonial: Testimonial = {
                          id: Date.now(),
                          name: "New Client",
                          position: "Product Manager",
                          company: "Global Tech Inc.",
                          content: "Haseeb delivered outstanding results.",
                          rating: 5,
                          image: "/micheal.jpg"
                        };
                        setData({ ...data, testimonials: [...data.testimonials, newTestimonial] });
                      }}
                      className="px-4 py-2 bg-primary/10 border border-primary/20 text-primary text-xs font-bold rounded-full flex items-center space-x-1 hover:bg-primary hover:text-white transition-all cursor-pointer"
                    >
                      <Plus size={12} />
                      <span>Add Testimonial</span>
                    </button>
                  </div>

                  <div className="space-y-6">
                    {data.testimonials.map((test, index) => (
                      <div key={test.id} className="glass border border-border-custom rounded-2xl p-6 flex flex-col md:flex-row gap-6 relative group">
                        
                        {/* Remove button */}
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => {
                              const updated = data.testimonials.filter((t) => t.id !== test.id);
                              setData({ ...data, testimonials: updated });
                            }}
                            className="p-1.5 bg-white/5 border border-white/5 rounded-lg hover:border-red-500/20 hover:text-red-400 transition-all cursor-pointer"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>

                        {/* Client Image Preview/Upload */}
                        <div className="md:w-1/4 flex flex-col items-center justify-center space-y-3 bg-[#110926] border border-white/5 p-4 rounded-xl shrink-0">
                          <div className="w-16 h-16 rounded-full overflow-hidden bg-background relative border border-white/10">
                            {test.image ? (
                              <img src={test.image} alt={test.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[10px] text-muted">No Image</div>
                            )}
                          </div>
                          
                          <label className="w-full py-1.5 bg-white/5 hover:bg-white/10 border border-border-custom text-[10px] font-bold rounded-full cursor-pointer flex justify-center items-center space-x-1.5 text-text transition-all">
                            <Upload size={11} />
                            <span>Upload Avatar</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  handleImageUpload(e.target.files[0], "testimonial", index);
                                }
                              }}
                            />
                          </label>
                          <input
                            type="text"
                            placeholder="Image Path"
                            value={test.image}
                            onChange={(e) => {
                              const updated = [...data.testimonials];
                              updated[index].image = e.target.value;
                              setData({ ...data, testimonials: updated });
                            }}
                            className="w-full text-center bg-transparent border-b border-white/5 hover:border-white/10 focus:border-primary text-[9px] text-muted focus:outline-none transition-all py-0.5 font-mono"
                          />
                        </div>

                        {/* Client details form */}
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-muted uppercase">Client Name</label>
                            <input
                              type="text"
                              value={test.name}
                              onChange={(e) => {
                                const updated = [...data.testimonials];
                                updated[index].name = e.target.value;
                                setData({ ...data, testimonials: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-muted uppercase">Client Position</label>
                            <input
                              type="text"
                              value={test.position}
                              onChange={(e) => {
                                const updated = [...data.testimonials];
                                updated[index].position = e.target.value;
                                setData({ ...data, testimonials: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-muted uppercase">Client Company</label>
                            <input
                              type="text"
                              value={test.company}
                              onChange={(e) => {
                                const updated = [...data.testimonials];
                                updated[index].company = e.target.value;
                                setData({ ...data, testimonials: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-muted uppercase">Star Rating (1 - 5)</label>
                            <input
                              type="number"
                              min="1"
                              max="5"
                              value={test.rating}
                              onChange={(e) => {
                                const updated = [...data.testimonials];
                                updated[index].rating = Math.min(5, Math.max(1, parseInt(e.target.value) || 5));
                                setData({ ...data, testimonials: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors"
                            />
                          </div>

                          <div className="space-y-1 md:col-span-2">
                            <label className="text-[10px] font-semibold text-muted uppercase">Review Content</label>
                            <textarea
                              rows={2}
                              value={test.content}
                              onChange={(e) => {
                                const updated = [...data.testimonials];
                                updated[index].content = e.target.value;
                                setData({ ...data, testimonials: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors resize-none"
                            />
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: TIMELINE */}
              {activeTab === "timeline" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-border-custom pb-4">
                    <h2 className="text-xl font-display font-extrabold flex items-center space-x-2">
                      <Clock className="text-primary" size={20} />
                      <span>Career Journey & Milestones</span>
                    </h2>
                    <button
                      onClick={() => {
                        const newMilestone: TimelineItem = {
                          year: "2024",
                          role: "Developer",
                          company: "Startup Co.",
                          description: "Helped develop interactive products."
                        };
                        setData({ ...data, timeline: [newMilestone, ...data.timeline] });
                      }}
                      className="px-4 py-2 bg-primary/10 border border-primary/20 text-primary text-xs font-bold rounded-full flex items-center space-x-1 hover:bg-primary hover:text-white transition-all cursor-pointer"
                    >
                      <Plus size={12} />
                      <span>Add Milestone</span>
                    </button>
                  </div>

                  <div className="space-y-6">
                    {data.timeline.map((item, index) => (
                      <div key={index} className="glass border border-border-custom rounded-2xl p-6 relative group space-y-4">
                        
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => {
                              const updated = data.timeline.filter((_, i) => i !== index);
                              setData({ ...data, timeline: updated });
                            }}
                            className="p-1.5 bg-white/5 border border-white/5 rounded-lg hover:border-red-500/20 hover:text-red-400 transition-all cursor-pointer"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-muted uppercase">Duration Year(s)</label>
                            <input
                              type="text"
                              placeholder="e.g. 2022 - Present"
                              value={item.year}
                              onChange={(e) => {
                                const updated = [...data.timeline];
                                updated[index].year = e.target.value;
                                setData({ ...data, timeline: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-muted uppercase">Role Title</label>
                            <input
                              type="text"
                              placeholder="e.g. Senior Developer"
                              value={item.role}
                              onChange={(e) => {
                                const updated = [...data.timeline];
                                updated[index].role = e.target.value;
                                setData({ ...data, timeline: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-muted uppercase">Company / Platform</label>
                            <input
                              type="text"
                              placeholder="e.g. Google Inc."
                              value={item.company}
                              onChange={(e) => {
                                const updated = [...data.timeline];
                                updated[index].company = e.target.value;
                                setData({ ...data, timeline: updated });
                              }}
                              className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-semibold text-muted uppercase">Job Responsibilities & Accomplishments</label>
                          <textarea
                            rows={3}
                            value={item.description}
                            onChange={(e) => {
                              const updated = [...data.timeline];
                              updated[index].description = e.target.value;
                              setData({ ...data, timeline: updated });
                            }}
                            className="w-full px-3 py-2 bg-white/5 border border-border-custom rounded-lg focus:border-primary text-xs focus:outline-none transition-colors resize-none"
                          />
                        </div>

                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </main>
      </div>
    </div>
  );
}
