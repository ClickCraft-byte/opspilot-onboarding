"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard,
  Users,
  Kanban,
  CheckSquare,
  FileText,
  Layers,
  Zap,
  BarChart3,
  UserCog,
  Settings,
  Search,
  Bell,
  Plus,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Rocket,
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
  Trash2,
  Edit3,
  Eye,
  Upload,
  Download,
  ShieldCheck,
  X,
  Check,
  Filter,
  Calendar,
  Building2,
  Mail,
  Phone,
  Sparkles,
  LogOut,
  ExternalLink,
  RefreshCw,
  FileCheck,
  FileX,
  HelpCircle,
  Briefcase,
  Play,
  Pause,
  Lock,
  Menu,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";

const STORAGE_KEY = "opspilot_onboarding_v1";

const STAGES = [
  { id: "new", short: "New", label: "New Client", color: "#3478F6", bg: "#EBF2FF" },
  { id: "agreement", short: "Agreement", label: "Agreement & Welcome", color: "#7954E8", bg: "#F2EEFF" },
  { id: "information", short: "Information", label: "Information Collection", color: "#2455D6", bg: "#EAF0FF" },
  { id: "documents", short: "Documents", label: "Documents & Verification", color: "#F2A33A", bg: "#FFF5E6" },
  { id: "setup", short: "Setup", label: "Setup & Configuration", color: "#12A88A", bg: "#E7F7F3" },
  { id: "review", short: "Review", label: "Review & Approval", color: "#7954E8", bg: "#F2EEFF" },
  { id: "completed", short: "Completed", label: "Completed", color: "#16A36A", bg: "#E8F7F0" },
];

const INITIAL_TEAM = [
  { id: "tm1", name: "Alex Morgan", email: "alex@opspilot.io", role: "Admin", active: true, initials: "AM", color: "#3478F6" },
  { id: "tm2", name: "Jordan Lee", email: "jordan@opspilot.io", role: "Manager", active: true, initials: "JL", color: "#7954E8" },
  { id: "tm3", name: "Samira Patel", email: "samira@opspilot.io", role: "Manager", active: true, initials: "SP", color: "#12A88A" },
  { id: "tm4", name: "David Kim", email: "david@opspilot.io", role: "Team Member", active: true, initials: "DK", color: "#F2A33A" },
];

const INITIAL_TEMPLATES = [
  {
    id: "tpl1",
    name: "Digital Marketing Agency",
    category: "Marketing",
    timelineDays: 14,
    tasks: [
      { title: "Send welcome kit & kickoff calendar", priority: "High" },
      { title: "Collect ad account & analytics access", priority: "High" },
      { title: "Audit existing brand assets & campaigns", priority: "Medium" },
      { title: "Configure reporting dashboard", priority: "Medium" },
    ],
    documents: ["Signed Agreement", "Brand Guidelines", "Company Logo", "Payment Confirmation"],
  },
  {
    id: "tpl2",
    name: "Web Development Client",
    category: "Development",
    timelineDays: 21,
    tasks: [
      { title: "Collect domain & hosting credentials", priority: "High" },
      { title: "Finalize sitemap & wireframe sign-off", priority: "High" },
      { title: "Set up staging repository", priority: "Medium" },
    ],
    documents: ["Signed Agreement", "Client Information Form", "Company Logo", "Payment Confirmation"],
  },
  {
    id: "tpl3",
    name: "Consulting Client",
    category: "Consulting",
    timelineDays: 10,
    tasks: [
      { title: "Schedule executive discovery call", priority: "High" },
      { title: "Review historical KPIs & org chart", priority: "Medium" },
    ],
    documents: ["Signed Agreement", "Business Registration", "Client Information Form"],
  },
  {
    id: "tpl4",
    name: "SaaS Customer",
    category: "SaaS",
    timelineDays: 14,
    tasks: [
      { title: "Provision production workspace", priority: "High" },
      { title: "Import legacy CSV records", priority: "Medium" },
      { title: "Run team training webinar", priority: "Low" },
    ],
    documents: ["Signed Agreement", "Payment Confirmation", "Client Information Form"],
  },
  {
    id: "tpl5",
    name: "General Service Business",
    category: "General",
    timelineDays: 7,
    tasks: [
      { title: "Send welcome email & portal link", priority: "High" },
      { title: "Confirm billing schedule", priority: "Medium" },
    ],
    documents: ["Signed Agreement", "Client Information Form"],
  },
];

const todayStr = () => new Date().toISOString().slice(0, 10);
const addDays = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

const INITIAL_CLIENTS = [
  {
    id: "c1",
    name: "Maya Chen",
    email: "maya@northstarstudio.co",
    phone: "+1 (415) 555-0192",
    company: "Northstar Studio",
    category: "Design Agency",
    service: "Digital Marketing Retainer",
    managerId: "tm2",
    stage: "documents",
    status: "Active",
    priority: "High",
    startDate: addDays(-9),
    expectedDate: addDays(5),
    notes: "VIP client. Prefers Slack updates on Tuesdays. Keep billing contacts separate from creative lead.",
    stageHistory: [
      { stage: "new", date: addDays(-9), by: "Alex Morgan" },
      { stage: "agreement", date: addDays(-7), by: "Jordan Lee" },
      { stage: "information", date: addDays(-5), by: "Jordan Lee" },
      { stage: "documents", date: addDays(-2), by: "Jordan Lee" },
    ],
  },
  {
    id: "c2",
    name: "Daniel Brooks",
    email: "daniel@fieldwork.co",
    phone: "+1 (212) 555-0148",
    company: "Fieldwork Co.",
    category: "Architecture",
    service: "Web Development",
    managerId: "tm1",
    stage: "setup",
    status: "Active",
    priority: "Medium",
    startDate: addDays(-12),
    expectedDate: addDays(3),
    notes: "Needs staging environment on Vercel before final DNS cutover.",
    stageHistory: [
      { stage: "new", date: addDays(-12), by: "Alex Morgan" },
      { stage: "setup", date: addDays(-3), by: "Alex Morgan" },
    ],
  },
  {
    id: "c3",
    name: "Priya Shah",
    email: "priya@studiojuniper.io",
    phone: "+1 (312) 555-0174",
    company: "Studio Juniper",
    category: "E-Commerce",
    service: "SaaS Implementation",
    managerId: "tm2",
    stage: "information",
    status: "Awaiting Client",
    priority: "High",
    startDate: addDays(-5),
    expectedDate: addDays(9),
    notes: "Waiting on product catalog CSV and brand guidelines.",
    stageHistory: [{ stage: "new", date: addDays(-5), by: "Jordan Lee" }],
  },
  {
    id: "c4",
    name: "Marcus Vance",
    email: "marcus@apexledger.com",
    phone: "+1 (646) 555-0133",
    company: "Apex Ledger",
    category: "FinTech",
    service: "Consulting Retainer",
    managerId: "tm3",
    stage: "review",
    status: "Active",
    priority: "Medium",
    startDate: addDays(-14),
    expectedDate: addDays(2),
    notes: "Compliance review nearly complete.",
    stageHistory: [{ stage: "review", date: addDays(-1), by: "Samira Patel" }],
  },
  {
    id: "c5",
    name: "Elena Rostova",
    email: "elena@velocehealth.com",
    phone: "+1 (617) 555-0165",
    company: "Veloce Health",
    category: "Healthcare",
    service: "Digital Marketing Retainer",
    managerId: "tm1",
    stage: "completed",
    status: "Completed",
    priority: "Low",
    startDate: addDays(-20),
    expectedDate: addDays(-2),
    notes: "Onboarded ahead of schedule. Very happy with portal experience.",
    stageHistory: [{ stage: "completed", date: addDays(-2), by: "Alex Morgan" }],
  },
  {
    id: "c6",
    name: "Liam O'Connor",
    email: "liam@harborfreight.io",
    phone: "+1 (512) 555-0181",
    company: "Harbor Logistics",
    category: "Logistics",
    service: "Web Development",
    managerId: "tm3",
    stage: "agreement",
    status: "Awaiting Client",
    priority: "High",
    startDate: addDays(-3),
    expectedDate: addDays(14),
    notes: "Legal team reviewing MSA clause 4.",
    stageHistory: [{ stage: "agreement", date: addDays(-2), by: "Samira Patel" }],
  },
  {
    id: "c7",
    name: "Sofia Alvarez",
    email: "sofia@luminaai.co",
    phone: "+1 (408) 555-0129",
    company: "Lumina AI",
    category: "SaaS",
    service: "SaaS Implementation",
    managerId: "tm4",
    stage: "new",
    status: "Active",
    priority: "Medium",
    startDate: todayStr(),
    expectedDate: addDays(14),
    notes: "Inbound enterprise referral.",
    stageHistory: [{ stage: "new", date: todayStr(), by: "Alex Morgan" }],
  },
];

const INITIAL_TASKS = [
  { id: "t1", clientId: "c1", title: "Collect signed agreement", description: "Ensure countersigned MSA is uploaded.", assigneeId: "tm2", priority: "High", dueDate: todayStr(), status: "In Progress" },
  { id: "t2", clientId: "c1", title: "Upload Company Logo", description: "Request vector SVG and PNG formats.", assigneeId: "tm2", priority: "Medium", dueDate: addDays(-1), status: "Completed" },
  { id: "t3", clientId: "c2", title: "Verify documents", description: "Cross-check business registration and payment.", assigneeId: "tm1", priority: "High", dueDate: todayStr(), status: "To Do" },
  { id: "t4", clientId: "c3", title: "Send setup guide", description: "Share workspace configuration checklist.", assigneeId: "tm2", priority: "Medium", dueDate: addDays(1), status: "To Do" },
  { id: "t5", clientId: "c6", title: "Follow up on MSA signature", description: "Overdue signature from legal.", assigneeId: "tm3", priority: "High", dueDate: addDays(-2), status: "Waiting" },
  { id: "t6", clientId: "c4", title: "Final stakeholder sign-off", description: "Confirm launch readiness.", assigneeId: "tm3", priority: "Medium", dueDate: addDays(2), status: "In Progress" },
  { id: "t7", clientId: "c5", title: "Post-onboarding check-in", description: "Completed kickoff call.", assigneeId: "tm1", priority: "Low", dueDate: addDays(-3), status: "Completed" },
  { id: "t8", clientId: "c7", title: "Send welcome kit & portal link", description: "Auto-created on registration.", assigneeId: "tm4", priority: "High", dueDate: addDays(-1), status: "To Do" },
];

const INITIAL_DOCUMENTS = [
  { id: "d1", clientId: "c1", name: "Signed Agreement", status: "Submitted", fileName: "northstar_msa_signed.pdf", updatedAt: todayStr(), comment: "Awaiting legal verification.", history: ["Required created", "Submitted by client"] },
  { id: "d2", clientId: "c1", name: "Company Logo", status: "Approved", fileName: "northstar_logo.svg", updatedAt: addDays(-1), comment: "High-res SVG verified.", history: ["Required created", "Submitted", "Approved by Jordan Lee"] },
  { id: "d3", clientId: "c1", name: "Brand Guidelines", status: "Required", fileName: "", updatedAt: addDays(-3), comment: "", history: ["Required created"] },
  { id: "d4", clientId: "c2", name: "Signed Agreement", status: "Approved", fileName: "fieldwork_msa.pdf", updatedAt: addDays(-8), comment: "Looks good.", history: ["Approved by Alex Morgan"] },
  { id: "d5", clientId: "c2", name: "Payment Confirmation", status: "Under Review", fileName: "wire_receipt_8821.pdf", updatedAt: todayStr(), comment: "Checking bank settlement.", history: ["Submitted", "Moved to Under Review"] },
  { id: "d6", clientId: "c3", name: "Client Information Form", status: "Required", fileName: "", updatedAt: addDays(-4), comment: "", history: ["Required created"] },
  { id: "d7", clientId: "c4", name: "Business Registration", status: "Approved", fileName: "apex_ein.pdf", updatedAt: addDays(-5), comment: "Verified.", history: ["Approved"] },
  { id: "d8", clientId: "c5", name: "Signed Agreement", status: "Approved", fileName: "veloce_msa.pdf", updatedAt: addDays(-15), comment: "Approved.", history: ["Approved"] },
  { id: "d9", clientId: "c6", name: "Signed Agreement", status: "Rejected", fileName: "draft_unsigned.pdf", updatedAt: addDays(-1), comment: "Missing signature on page 6.", history: ["Submitted", "Rejected by Samira Patel"] },
];

const INITIAL_AUTOMATIONS = [
  {
    id: "auto1",
    name: "New Client Welcome",
    trigger: "client_created",
    triggerLabel: "New client created",
    condition: "All new clients",
    actions: ["Create welcome task", "Add agreement checklist", "Notify assigned manager"],
    enabled: true,
    runs: 14,
  },
  {
    id: "auto2",
    name: "Document Submitted",
    trigger: "document_submitted",
    triggerLabel: "Document submitted",
    condition: "Any required document",
    actions: ["Create review task", "Notify reviewer"],
    enabled: true,
    runs: 9,
  },
  {
    id: "auto3",
    name: "Overdue Task Alert",
    trigger: "task_overdue",
    triggerLabel: "Task becomes overdue",
    condition: "Due date < today & not completed",
    actions: ["Generate notification", "Flag the task"],
    enabled: true,
    runs: 5,
  },
  {
    id: "auto4",
    name: "Onboarding Completed",
    trigger: "onboarding_completed",
    triggerLabel: "All required tasks & docs approved",
    condition: "100% requirements met",
    actions: ["Update onboarding status", "Record activity", "Create follow-up task"],
    enabled: true,
    runs: 3,
  },
];

const INITIAL_ACTIVITIES = [
  { id: "a1", clientId: "c1", text: "Maya Chen completed the 'Upload Company Logo' task", time: "2m ago", type: "success" },
  { id: "a2", clientId: "c2", text: "Daniel Brooks submitted required documents", time: "12m ago", type: "info" },
  { id: "a3", clientId: "c3", text: "New client Priya Shah onboarded", time: "25m ago", type: "primary" },
  { id: "a4", clientId: "c6", text: "Signed Agreement rejected for Liam O'Connor (missing signature)", time: "1h ago", type: "danger" },
];

const INITIAL_NOTIFICATIONS = [
  { id: "n1", title: "Document submitted", body: "Maya Chen uploaded northstar_msa_signed.pdf", clientId: "c1", read: false, time: "5m ago", type: "info" },
  { id: "n2", title: "Task overdue", body: "Follow up on MSA signature for Harbor Logistics is overdue", clientId: "c6", read: false, time: "1h ago", type: "danger" },
  { id: "n3", title: "New client registered", body: "Sofia Alvarez (Lumina AI) joined the pipeline", clientId: "c7", read: false, time: "2h ago", type: "primary" },
];

const INITIAL_EXECUTION_LOGS = [
  { id: "el1", automationName: "New Client Welcome", target: "Sofia Alvarez (Lumina AI)", status: "Success", time: "2h ago", detail: "Created welcome task, added agreement checklist, notified David Kim." },
  { id: "el2", automationName: "Document Submitted", target: "Maya Chen (Northstar Studio)", status: "Success", time: "12m ago", detail: "Created review task & notified Jordan Lee." },
];

const INITIAL_SETTINGS = {
  workspaceName: "OpsPilot Agency",
  businessEmail: "ops@opspilot.io",
  website: "https://opspilot.io",
  defaultTimelineDays: 14,
  notifyOverdue: true,
  notifyDocSubmit: true,
  requireOverrideReason: true,
};

function getInitialState() {
  return {
    clients: INITIAL_CLIENTS,
    tasks: INITIAL_TASKS,
    documents: INITIAL_DOCUMENTS,
    templates: INITIAL_TEMPLATES,
    automations: INITIAL_AUTOMATIONS,
    executionLogs: INITIAL_EXECUTION_LOGS,
    activities: INITIAL_ACTIVITIES,
    notifications: INITIAL_NOTIFICATIONS,
    team: INITIAL_TEAM,
    settings: INITIAL_SETTINGS,
  };
}

export default function App() {
  const [data, setData] = useState(getInitialState);
  const [hydrated, setHydrated] = useState(false);

  // Navigation & UI state
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [workspace, setWorkspace] = useState("OpsPilot Agency");
  const [currentRole, setCurrentRole] = useState("Admin");
  const [selectedClientId, setSelectedClientId] = useState(null);
  const [clientWorkspaceTab, setClientWorkspaceTab] = useState("overview");
  const [portalMode, setPortalMode] = useState(false);
  const [portalClientId, setPortalClientId] = useState("c1");
  const [notifOpen, setNotifOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Filters & modals
  const [stageFilter, setStageFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [managerFilter, setManagerFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [taskView, setTaskView] = useState("list");
  const [taskPriorityFilter, setTaskPriorityFilter] = useState("all");
  const [reportRange, setReportRange] = useState("30d");

  const [showClientModal, setShowClientModal] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showDocModal, setShowDocModal] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [overrideModal, setOverrideModal] = useState(null);
  const [overrideReason, setOverrideReason] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);

  // Form states
  const [clientForm, setClientForm] = useState({
    name: "", email: "", phone: "", company: "", category: "SaaS", service: "Digital Marketing Retainer",
    managerId: "tm1", priority: "Medium", expectedDate: addDays(14), notes: "", templateId: "tpl1",
  });
  const [taskForm, setTaskForm] = useState({
    title: "", description: "", clientId: "c1", assigneeId: "tm1", priority: "Medium", dueDate: addDays(3), status: "To Do",
  });
  const [docForm, setDocForm] = useState({ clientId: "c1", name: "" });
  const [templateForm, setTemplateForm] = useState({ name: "", category: "General", timelineDays: 14, tasksText: "Send welcome email\nKickoff call", docsText: "Signed Agreement\nClient Information Form" });

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setData(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load local state", e);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (e) {
        console.error("Failed to save local state", e);
      }
    }
  }, [data, hydrated]);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

  // Helpers
  const getManager = (id) => data.team.find((t) => t.id === id) || data.team[0];
  const getClient = (id) => data.clients.find((c) => c.id === id);

  const getClientProgress = (clientId) => {
    const cTasks = data.tasks.filter((t) => t.clientId === clientId);
    const cDocs = data.documents.filter((d) => d.clientId === clientId);
    const total = cTasks.length + cDocs.length;
    if (total === 0) {
      const c = getClient(clientId);
      const idx = STAGES.findIndex((s) => s.id === c?.stage);
      return idx >= 0 ? Math.round(((idx + 1) / STAGES.length) * 100) : 0;
    }
    const doneTasks = cTasks.filter((t) => t.status === "Completed").length;
    const doneDocs = cDocs.filter((d) => d.status === "Approved").length;
    return Math.round(((doneTasks + doneDocs) / total) * 100);
  };

  const isTaskOverdue = (task) => task.status !== "Completed" && task.dueDate < todayStr();

  // Metrics
  const metrics = useMemo(() => {
    const totalClients = data.clients.length;
    const activeOnboardings = data.clients.filter((c) => c.stage !== "completed").length;
    const awaitingClient = data.clients.filter((c) => c.status === "Awaiting Client").length;
    const overdueTasks = data.tasks.filter(isTaskOverdue).length;
    const completedThisMonth = data.clients.filter((c) => c.stage === "completed").length;
    const completionRate = totalClients ? Math.round((completedThisMonth / totalClients) * 100) : 0;
    return { totalClients, activeOnboardings, awaitingClient, overdueTasks, completedThisMonth, completionRate };
  }, [data]);

  const unreadNotifs = data.notifications.filter((n) => !n.read).length;

  // Automation runner
  const runAutomation = (trigger, payload, draftState) => {
    const rule = draftState.automations.find((a) => a.trigger === trigger && a.enabled);
    if (!rule) return draftState;

    const next = { ...draftState };
    const nowTime = "Just now";

    if (trigger === "client_created") {
      const { client } = payload;
      const welcomeTask = {
        id: "t_" + Date.now() + "_w",
        clientId: client.id,
        title: `Welcome & kickoff call for ${client.company}`,
        description: "Auto-created by New Client Welcome automation.",
        assigneeId: client.managerId,
        priority: "High",
        dueDate: addDays(2),
        status: "To Do",
      };
      next.tasks = [welcomeTask, ...next.tasks];
      const hasAgreement = next.documents.some((d) => d.clientId === client.id && d.name.toLowerCase().includes("agreement"));
      if (!hasAgreement) {
        next.documents = [
          {
            id: "d_" + Date.now() + "_a",
            clientId: client.id,
            name: "Signed Agreement",
            status: "Required",
            fileName: "",
            updatedAt: todayStr(),
            comment: "Auto-added by automation.",
            history: ["Auto-created by New Client Welcome"],
          },
          ...next.documents,
        ];
      }
      next.notifications = [
        { id: "n_" + Date.now(), title: "New Client Assigned", body: `${client.name} (${client.company}) assigned to ${getManager(client.managerId)?.name}`, clientId: client.id, read: false, time: nowTime, type: "primary" },
        ...next.notifications,
      ];
      next.executionLogs = [
        { id: "el_" + Date.now(), automationName: rule.name, target: `${client.name} (${client.company})`, status: "Success", time: nowTime, detail: "Created welcome task, verified agreement checklist, notified manager." },
        ...next.executionLogs,
      ];
    }

    if (trigger === "document_submitted") {
      const { doc, client } = payload;
      next.tasks = [
        {
          id: "t_" + Date.now() + "_r",
          clientId: client.id,
          title: `Review document: ${doc.name}`,
          description: `Auto-created when ${client.name} submitted ${doc.fileName || doc.name}.`,
          assigneeId: client.managerId,
          priority: "High",
          dueDate: addDays(1),
          status: "To Do",
        },
        ...next.tasks,
      ];
      next.notifications = [
        { id: "n_" + Date.now(), title: "Document Submitted", body: `${client.name} submitted ${doc.name}`, clientId: client.id, read: false, time: nowTime, type: "info" },
        ...next.notifications,
      ];
      next.executionLogs = [
        { id: "el_" + Date.now(), automationName: rule.name, target: `${client.name} — ${doc.name}`, status: "Success", time: nowTime, detail: "Created review task and notified reviewer." },
        ...next.executionLogs,
      ];
    }

    if (trigger === "onboarding_completed") {
      const { client } = payload;
      next.tasks = [
        {
          id: "t_" + Date.now() + "_f",
          clientId: client.id,
          title: `30-day post-onboarding check-in: ${client.company}`,
          description: "Auto-created on onboarding completion.",
          assigneeId: client.managerId,
          priority: "Low",
          dueDate: addDays(30),
          status: "To Do",
        },
        ...next.tasks,
      ];
      next.notifications = [
        { id: "n_" + Date.now(), title: "Onboarding Completed!", body: `${client.name} (${client.company}) completed onboarding.`, clientId: client.id, read: false, time: nowTime, type: "success" },
        ...next.notifications,
      ];
      next.executionLogs = [
        { id: "el_" + Date.now(), automationName: rule.name, target: `${client.name} (${client.company})`, status: "Success", time: nowTime, detail: "Updated status to Completed, logged activity, created follow-up task." },
        ...next.executionLogs,
      ];
    }

    next.automations = next.automations.map((a) => (a.id === rule.id ? { ...a, runs: a.runs + 1 } : a));
    return next;
  };

  // Actions
  const handleSaveClient = (e) => {
    e.preventDefault();
    if (!clientForm.name.trim() || !clientForm.company.trim()) {
      showToast("Client name and company are required.", "error");
      return;
    }

    if (editingClient) {
      setData((prev) => ({
        ...prev,
        clients: prev.clients.map((c) => (c.id === editingClient.id ? { ...c, ...clientForm } : c)),
        activities: [{ id: "a_" + Date.now(), clientId: editingClient.id, text: `Updated profile for ${clientForm.name} (${clientForm.company})`, time: "Just now", type: "info" }, ...prev.activities],
      }));
      showToast("Client updated successfully.");
    } else {
      const newClient = {
        id: "c_" + Date.now(),
        name: clientForm.name.trim(),
        email: clientForm.email.trim() || "client@example.com",
        phone: clientForm.phone.trim() || "+1 (555) 010-0000",
        company: clientForm.company.trim(),
        category: clientForm.category,
        service: clientForm.service,
        managerId: clientForm.managerId,
        stage: "new",
        status: "Active",
        priority: clientForm.priority,
        startDate: todayStr(),
        expectedDate: clientForm.expectedDate || addDays(14),
        notes: clientForm.notes,
        stageHistory: [{ stage: "new", date: todayStr(), by: "Alex Morgan" }],
      };

      setData((prev) => {
        let next = {
          ...prev,
          clients: [newClient, ...prev.clients],
          activities: [{ id: "a_" + Date.now(), clientId: newClient.id, text: `New client ${newClient.name} (${newClient.company}) registered`, time: "Just now", type: "primary" }, ...prev.activities],
        };

        // Apply selected template
        const tpl = prev.templates.find((t) => t.id === clientForm.templateId);
        if (tpl) {
          const tplTasks = tpl.tasks.map((t, i) => ({
            id: `t_${Date.now()}_${i}`,
            clientId: newClient.id,
            title: t.title,
            description: `Generated from ${tpl.name} template.`,
            assigneeId: newClient.managerId,
            priority: t.priority,
            dueDate: addDays(3 + i * 2),
            status: "To Do",
          }));
          const tplDocs = tpl.documents.map((docName, i) => ({
            id: `d_${Date.now()}_${i}`,
            clientId: newClient.id,
            name: docName,
            status: "Required",
            fileName: "",
            updatedAt: todayStr(),
            comment: "",
            history: [`Required from ${tpl.name} template`],
          }));
          next.tasks = [...tplTasks, ...next.tasks];
          next.documents = [...tplDocs, ...next.documents];
        }

        next = runAutomation("client_created", { client: newClient }, next);
        return next;
      });
      showToast("Client created & onboarding template applied!");
    }
    setShowClientModal(false);
    setEditingClient(null);
  };

  const handleDeleteClient = (clientId) => {
    const c = getClient(clientId);
    setData((prev) => ({
      ...prev,
      clients: prev.clients.filter((x) => x.id !== clientId),
      tasks: prev.tasks.filter((x) => x.clientId !== clientId),
      documents: prev.documents.filter((x) => x.clientId !== clientId),
      activities: [{ id: "a_" + Date.now(), clientId: null, text: `Deleted client ${c?.name || ""}`, time: "Just now", type: "danger" }, ...prev.activities],
    }));
    if (selectedClientId === clientId) setSelectedClientId(null);
    setConfirmDelete(null);
    showToast("Client deleted.");
  };

  const attemptStageChange = (clientId, newStage) => {
    const client = getClient(clientId);
    if (!client || client.stage === newStage) return;

    if (newStage === "completed") {
      const pendingTasks = data.tasks.filter((t) => t.clientId === clientId && t.status !== "Completed");
      const pendingDocs = data.documents.filter((d) => d.clientId === clientId && d.status !== "Approved");
      if (pendingTasks.length > 0 || pendingDocs.length > 0) {
        if (currentRole === "Team Member") {
          showToast(`Cannot complete: ${pendingTasks.length} pending tasks & ${pendingDocs.length} unapproved docs. Admin/Manager override required.`, "error");
          return;
        }
        setOverrideModal({ client, pendingTasks: pendingTasks.length, pendingDocs: pendingDocs.length });
        setOverrideReason("");
        return;
      }
    }
    applyStageChange(clientId, newStage, "");
  };

  const applyStageChange = (clientId, newStage, reason) => {
    const client = getClient(clientId);
    if (!client) return;
    const stageObj = STAGES.find((s) => s.id === newStage);
    setData((prev) => {
      let next = {
        ...prev,
        clients: prev.clients.map((c) =>
          c.id === clientId
            ? {
                ...c,
                stage: newStage,
                status: newStage === "completed" ? "Completed" : c.status === "Completed" ? "Active" : c.status,
                stageHistory: [
                  ...c.stageHistory,
                  { stage: newStage, date: todayStr(), by: `${currentRole}${reason ? ` (Override: ${reason})` : ""}` },
                ],
              }
            : c
        ),
        activities: [
          {
            id: "a_" + Date.now(),
            clientId,
            text: `${client.name} moved to ${stageObj?.label}${reason ? ` [Override: ${reason}]` : ""}`,
            time: "Just now",
            type: newStage === "completed" ? "success" : "info",
          },
          ...prev.activities,
        ],
        notifications: [
          { id: "n_" + Date.now(), title: "Stage Updated", body: `${client.name} moved to ${stageObj?.label}`, clientId, read: false, time: "Just now", type: "info" },
          ...prev.notifications,
        ],
      };
      if (newStage === "completed") {
        next = runAutomation("onboarding_completed", { client }, next);
      }
      return next;
    });
    showToast(`Moved ${client.name} to ${stageObj?.label}`);
  };

  const toggleTaskComplete = (taskId) => {
    const task = data.tasks.find((t) => t.id === taskId);
    if (!task) return;
    const newStatus = task.status === "Completed" ? "To Do" : "Completed";
    const client = getClient(task.clientId);
    setData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)),
      activities: [
        { id: "a_" + Date.now(), clientId: task.clientId, text: `${client?.name || "Client"}: '${task.title}' marked ${newStatus}`, time: "Just now", type: newStatus === "Completed" ? "success" : "info" },
        ...prev.activities,
      ],
    }));
    showToast(`Task marked ${newStatus}`);
  };

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!taskForm.title.trim()) return showToast("Task title required", "error");
    const newTask = { id: "t_" + Date.now(), ...taskForm };
    setData((prev) => ({
      ...prev,
      tasks: [newTask, ...prev.tasks],
      notifications: [{ id: "n_" + Date.now(), title: "Task Assigned", body: `${newTask.title} assigned to ${getManager(newTask.assigneeId)?.name}`, clientId: newTask.clientId, read: false, time: "Just now", type: "primary" }, ...prev.notifications],
    }));
    setShowTaskModal(false);
    setTaskForm({ title: "", description: "", clientId: data.clients[0]?.id || "c1", assigneeId: "tm1", priority: "Medium", dueDate: addDays(3), status: "To Do" });
    showToast("Task created.");
  };

  const handleDocumentAction = (docId, newStatus, comment = "", fileName = null) => {
    const doc = data.documents.find((d) => d.id === docId);
    if (!doc) return;
    const client = getClient(doc.clientId);
    setData((prev) => {
      let next = {
        ...prev,
        documents: prev.documents.map((d) =>
          d.id === docId
            ? {
                ...d,
                status: newStatus,
                fileName: fileName || d.fileName || `${d.name.toLowerCase().replace(/\s+/g, "_")}.pdf`,
                updatedAt: todayStr(),
                comment: comment || d.comment,
                history: [...d.history, `${newStatus} on ${todayStr()}${comment ? ` (${comment})` : ""}`],
              }
            : d
        ),
        activities: [
          { id: "a_" + Date.now(), clientId: doc.clientId, text: `Document '${doc.name}' for ${client?.name} marked ${newStatus}`, time: "Just now", type: newStatus === "Approved" ? "success" : newStatus === "Rejected" ? "danger" : "info" },
          ...prev.activities,
        ],
      };
      if (newStatus === "Submitted" && client) {
        next = runAutomation("document_submitted", { doc: { ...doc, fileName: fileName || doc.fileName }, client }, next);
      }
      return next;
    });
    showToast(`Document ${newStatus}`);
  };

  const handleAddDocumentReq = (e) => {
    e.preventDefault();
    if (!docForm.name.trim()) return;
    setData((prev) => ({
      ...prev,
      documents: [
        { id: "d_" + Date.now(), clientId: docForm.clientId, name: docForm.name.trim(), status: "Required", fileName: "", updatedAt: todayStr(), comment: "", history: ["Requirement created"] },
        ...prev.documents,
      ],
    }));
    setShowDocModal(false);
    setDocForm({ clientId: data.clients[0]?.id || "c1", name: "" });
    showToast("Document requirement added.");
  };

  const handleCreateTemplate = (e) => {
    e.preventDefault();
    if (!templateForm.name.trim()) return;
    const newTpl = {
      id: "tpl_" + Date.now(),
      name: templateForm.name.trim(),
      category: templateForm.category,
      timelineDays: Number(templateForm.timelineDays) || 14,
      tasks: templateForm.tasksText.split("\n").filter(Boolean).map((t) => ({ title: t.trim(), priority: "Medium" })),
      documents: templateForm.docsText.split("\n").filter(Boolean).map((d) => d.trim()),
    };
    setData((prev) => ({ ...prev, templates: [newTpl, ...prev.templates] }));
    setShowTemplateModal(false);
    showToast("Template created.");
  };

  const exportCSV = () => {
    const headers = ["Client", "Company", "Stage", "Status", "Progress%", "Manager", "Start Date", "Expected Date"];
    const rows = data.clients.map((c) => [
      c.name,
      c.company,
      STAGES.find((s) => s.id === c.stage)?.label || c.stage,
      c.status,
      getClientProgress(c.id),
      getManager(c.managerId)?.name || "",
      c.startDate,
      c.expectedDate,
    ]);
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `opspilot-onboarding-report-${todayStr()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("CSV report exported.");
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `opspilot-backup-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Workspace JSON exported.");
  };

  const importJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.clients && parsed.tasks) {
          setData(parsed);
          showToast("Workspace data imported.");
        } else {
          showToast("Invalid backup file.", "error");
        }
      } catch {
        showToast("Failed to parse JSON.", "error");
      }
    };
    reader.readAsText(file);
  };

  // Filtered clients
  const filteredClients = useMemo(() => {
    return data.clients
      .filter((c) => {
        const q = globalSearch.toLowerCase();
        const matchQ = !q || c.name.toLowerCase().includes(q) || c.company.toLowerCase().includes(q) || c.email.toLowerCase().includes(q);
        const matchStage = stageFilter === "all" || c.stage === stageFilter;
        const matchStatus = statusFilter === "all" || c.status === statusFilter;
        const matchMgr = managerFilter === "all" || c.managerId === managerFilter;
        return matchQ && matchStage && matchStatus && matchMgr;
      })
      .sort((a, b) => {
        if (sortBy === "name") return a.name.localeCompare(b.name);
        if (sortBy === "progress") return getClientProgress(b.id) - getClientProgress(a.id);
        return b.startDate.localeCompare(a.startDate);
      });
  }, [data.clients, data.tasks, data.documents, globalSearch, stageFilter, statusFilter, managerFilter, sortBy]);

  // Sparkline demo series derived from metrics
  const sparkData = [
    { v: 12 }, { v: 18 }, { v: 15 }, { v: 24 }, { v: 21 }, { v: 30 }, { v: 35 },
  ];

  // ==================== CLIENT PORTAL (DEMO) ====================
  if (portalMode) {
    const pClient = getClient(portalClientId) || data.clients[0];
    const pDocs = data.documents.filter((d) => d.clientId === pClient?.id);
    const pTasks = data.tasks.filter((t) => t.clientId === pClient?.id);
    const pProgress = pClient ? getClientProgress(pClient.id) : 0;

    return (
      <div className="min-h-screen bg-[#F3F6FF] text-[#17233D]">
        <header className="bg-[#111C3A] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4 shadow">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3478F6] to-[#7954E8] flex items-center justify-center">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-base leading-tight">OpsPilot Client Portal</div>
              <div className="text-xs text-blue-200">Demo Authentication Mode • Privacy Isolated</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={portalClientId}
              onChange={(e) => setPortalClientId(e.target.value)}
              className="bg-[#1B2B52] text-white text-sm px-3 py-1.5 rounded-lg border border-blue-400/30"
            >
              {data.clients.map((c) => (
                <option key={c.id} value={c.id}>
                  Viewing as: {c.name} ({c.company})
                </option>
              ))}
            </select>
            <button
              onClick={() => setPortalMode(false)}
              className="bg-white/10 hover:bg-white/20 text-white text-sm px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition"
            >
              <LogOut className="w-4 h-4" /> Exit Portal
            </button>
          </div>
        </header>

        <main className="max-w-5xl mx-auto p-6 space-y-6">
          <div className="bg-gradient-to-r from-[#3478F6] to-[#7954E8] rounded-2xl p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
            <div>
              <span className="text-xs uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full font-medium">
                Welcome to {workspace}
              </span>
              <h1 className="text-2xl font-bold mt-2">Hello, {pClient?.name}!</h1>
              <p className="text-blue-100 text-sm mt-1">
                Track your onboarding milestones, upload required documents, and see what&apos;s next for {pClient?.company}.
              </p>
            </div>
            <div className="bg-white/15 backdrop-blur rounded-xl p-4 min-w-[180px] text-center">
              <div className="text-3xl font-bold">{pProgress}%</div>
              <div className="text-xs text-blue-100 mt-0.5">Onboarding Complete</div>
              <div className="w-full bg-white/25 h-2 rounded-full mt-2 overflow-hidden">
                <div className="bg-[#12A88A] h-full rounded-full" style={{ width: `${pProgress}%` }} />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5 shadow-sm">
              <h2 className="font-bold text-base mb-1">Required Documents</h2>
              <p className="text-xs text-[#71809B] mb-4">Demo local storage — files are simulated in your browser.</p>
              <div className="space-y-3">
                {pDocs.length === 0 && <p className="text-sm text-[#71809B]">No documents requested yet.</p>}
                {pDocs.map((d) => (
                  <div key={d.id} className="p-3 rounded-xl border border-[#E5EAF5] flex items-center justify-between gap-3">
                    <div>
                      <div className="font-medium text-sm">{d.name}</div>
                      <div className="text-xs text-[#71809B]">
                        Status: <span className="font-semibold text-[#17233D]">{d.status}</span>
                        {d.fileName && ` • ${d.fileName}`}
                      </div>
                    </div>
                    {(d.status === "Required" || d.status === "Rejected") && (
                      <label className="cursor-pointer bg-[#3478F6] hover:bg-[#2455D6] text-white text-xs font-medium px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                        <Upload className="w-3.5 h-3.5" /> Upload
                        <input
                          type="file"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            handleDocumentAction(d.id, "Submitted", "Uploaded via Client Portal", f?.name || `${d.name.toLowerCase().replace(/\s+/g, "_")}.pdf`);
                          }}
                        />
                      </label>
                    )}
                    {d.status === "Approved" && <CheckCircle2 className="w-5 h-5 text-[#16A36A]" />}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5 shadow-sm">
              <h2 className="font-bold text-base mb-1">Upcoming Milestones</h2>
              <p className="text-xs text-[#71809B] mb-4">Current stage: {STAGES.find((s) => s.id === pClient?.stage)?.label}</p>
              <div className="space-y-3">
                {pTasks.map((t) => (
                  <div key={t.id} className="p-3 rounded-xl border border-[#E5EAF5] flex items-center justify-between">
                    <div>
                      <div className={`text-sm font-medium ${t.status === "Completed" ? "line-through text-[#71809B]" : ""}`}>{t.title}</div>
                      <div className="text-xs text-[#71809B]">Target date: {t.dueDate}</div>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${t.status === "Completed" ? "bg-[#E8F7F0] text-[#16A36A]" : "bg-[#EBF2FF] text-[#3478F6]"}`}>
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5EAF5] p-4 flex items-center gap-3 text-xs text-[#71809B]">
            <Lock className="w-4 h-4 text-[#12A88A] shrink-0" />
            <span>Privacy Guarantee: Internal team notes, private discussions, and other clients&apos; records are strictly hidden from this Client Portal.</span>
          </div>
        </main>

        {toast && (
          <div className="fixed bottom-5 right-5 bg-[#101A35] text-white px-4 py-2.5 rounded-xl shadow-lg text-sm z-50">
            {toast.msg}
          </div>
        )}
      </div>
    );
  }

  // ==================== MAIN SAAS SHELL ====================
  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "clients", label: "Clients", icon: Users },
    { id: "pipeline", label: "Onboarding Pipeline", icon: Kanban },
    { id: "tasks", label: "Tasks", icon: CheckSquare, badge: metrics.overdueTasks || null },
    { id: "documents", label: "Documents", icon: FileText },
    { id: "templates", label: "Templates", icon: Layers },
    { id: "automations", label: "Automations", icon: Zap },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "team", label: "Team", icon: UserCog },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const selectedClient = selectedClientId ? getClient(selectedClientId) : null;

  return (
    <div className="min-h-screen flex bg-[#F3F6FF] text-[#17233D]">
      {/* SIDEBAR — Always visible on sm+ (w-60 or w-[72px]), icon rail on mobile */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 bg-[#111C3A] text-white flex flex-col transition-all duration-200 border-r border-white/10 ${
          mobileDrawerOpen ? "w-60" : sidebarCollapsed ? "w-[72px]" : "w-16 sm:w-60"
        }`}
      >
        {/* Brand */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3478F6] to-[#7954E8] flex items-center justify-center shrink-0 shadow">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            {(!sidebarCollapsed || mobileDrawerOpen) && (
              <div className={`${mobileDrawerOpen ? "block" : "hidden sm:block"} truncate`}>
                <div className="font-bold text-base leading-tight">OpsPilot</div>
                <div className="text-[11px] text-blue-200/80">Client Onboarding</div>
              </div>
            )}
          </div>
          <button
            onClick={() => setSidebarCollapsed((s) => !s)}
            className="hidden sm:flex p-1 rounded-lg hover:bg-white/10 text-blue-200"
            title="Toggle sidebar"
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileDrawerOpen((o) => !o)}
            className="sm:hidden p-1 rounded-lg hover:bg-white/10 text-blue-200"
            title="Toggle menu"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto py-3 px-2.5 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id && !selectedClientId;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSelectedClientId(null);
                  setMobileDrawerOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  active
                    ? "bg-gradient-to-r from-[#3478F6] to-[#2455D6] text-white shadow-sm"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3 truncate">
                  <Icon className="w-4 h-4 shrink-0" />
                  {(!sidebarCollapsed || mobileDrawerOpen) && (
                    <span className={`${mobileDrawerOpen ? "inline" : "hidden sm:inline"} truncate`}>{item.label}</span>
                  )}
                </span>
                {item.badge && (!sidebarCollapsed || mobileDrawerOpen) && (
                  <span className="bg-[#EA5B67] text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        {(!sidebarCollapsed || mobileDrawerOpen) && (
          <div className={`${mobileDrawerOpen ? "block" : "hidden sm:block"} p-3 space-y-3 border-t border-white/10`}>
            <div className="bg-[#18264E] rounded-xl p-3 border border-white/10">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                <HelpCircle className="w-4 h-4" /> Need Help?
              </div>
              <p className="text-[11px] text-slate-300 mt-1">Our support team is here to assist you.</p>
              <button
                onClick={() => showToast("Support ticket shortcut opened (Demo).")}
                className="mt-2.5 w-full bg-[#3478F6] hover:bg-[#2455D6] text-white text-xs font-medium py-1.5 rounded-lg transition"
              >
                Contact Support →
              </button>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider text-slate-400 mb-1">Workspace</div>
              <select
                value={workspace}
                onChange={(e) => {
                  setWorkspace(e.target.value);
                  showToast(`Switched workspace to ${e.target.value}`);
                }}
                className="w-full bg-[#18264E] text-white text-xs px-2.5 py-2 rounded-lg border border-white/10"
              >
                <option>OpsPilot Agency</option>
                <option>OpsPilot Studio</option>
                <option>OpsPilot Consulting</option>
              </select>
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 mt-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> Online
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${sidebarCollapsed ? "pl-[72px]" : "pl-16 sm:pl-60"}`}>
        {/* TOP BAR */}
        <header className="sticky top-0 z-30 h-16 bg-white/90 backdrop-blur border-b border-[#E5EAF5] px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#71809B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search clients, tasks, or documents..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-[#F3F6FF] border border-[#E5EAF5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3478F6]"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setPortalMode(true)}
              className="hidden md:flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-[#F2EEFF] text-[#7954E8] hover:bg-[#E7DFFF] transition"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Client Portal (Demo)
            </button>

            <button
              onClick={() => {
                setEditingClient(null);
                setClientForm({ name: "", email: "", phone: "", company: "", category: "SaaS", service: "Digital Marketing Retainer", managerId: "tm1", priority: "Medium", expectedDate: addDays(14), notes: "", templateId: "tpl1" });
                setShowClientModal(true);
              }}
              className="bg-[#3478F6] hover:bg-[#2455D6] text-white text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition"
            >
              <Plus className="w-4 h-4" /> <span className="hidden sm:inline">New Client</span>
            </button>

            <div className="relative">
              <button
                onClick={() => setNotifOpen((o) => !o)}
                className="relative p-2 rounded-xl bg-[#F3F6FF] hover:bg-[#E5EAF5] text-[#17233D] transition"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifs > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#EA5B67] text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadNotifs}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-[#E5EAF5] p-3 z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-[#E5EAF5]">
                    <span className="font-bold text-sm">Notifications</span>
                    <button
                      onClick={() => setData((p) => ({ ...p, notifications: p.notifications.map((n) => ({ ...n, read: true })) }))}
                      className="text-xs text-[#3478F6] hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-[#E5EAF5]">
                    {data.notifications.map((n) => (
                      <button
                        key={n.id}
                        onClick={() => {
                          setData((p) => ({ ...p, notifications: p.notifications.map((x) => (x.id === n.id ? { ...x, read: true } : x)) }));
                          if (n.clientId) setSelectedClientId(n.clientId);
                          setNotifOpen(false);
                        }}
                        className={`w-full text-left py-2.5 px-1 hover:bg-[#F3F6FF] rounded-lg ${!n.read ? "bg-[#F3F6FF]/60" : ""}`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold">{n.title}</span>
                          <span className="text-[10px] text-[#71809B]">{n.time}</span>
                        </div>
                        <p className="text-xs text-[#71809B] mt-0.5">{n.body}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <select
              value={currentRole}
              onChange={(e) => {
                setCurrentRole(e.target.value);
                showToast(`Demo Role switched to ${e.target.value}`);
              }}
              className="hidden lg:block text-xs font-medium bg-[#F3F6FF] border border-[#E5EAF5] rounded-xl px-2.5 py-2"
              title="Switch Demo Role"
            >
              <option value="Admin">Role: Admin</option>
              <option value="Manager">Role: Manager</option>
              <option value="Team Member">Role: Team Member</option>
            </select>

            <div className="w-9 h-9 rounded-full bg-[#111C3A] text-white text-xs font-bold flex items-center justify-center">
              AM
            </div>
          </div>
        </header>

        {/* BODY */}
        <main className="p-4 sm:p-6 space-y-6 max-w-[1440px] w-full mx-auto">
          {/* CLIENT DETAIL WORKSPACE */}
          {selectedClient ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedClientId(null)}
                    className="p-2 rounded-xl bg-white border border-[#E5EAF5] hover:bg-[#F3F6FF]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div>
                    <h1 className="text-xl font-bold">{selectedClient.name}</h1>
                    <p className="text-xs text-[#71809B]">{selectedClient.company} • {selectedClient.service}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={selectedClient.stage}
                    onChange={(e) => attemptStageChange(selectedClient.id, e.target.value)}
                    className="bg-white border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm font-medium"
                  >
                    {STAGES.map((s) => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => {
                      setPortalClientId(selectedClient.id);
                      setPortalMode(true);
                    }}
                    className="bg-[#7954E8] text-white text-xs font-medium px-3.5 py-2 rounded-xl flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" /> Preview Portal
                  </button>
                </div>
              </div>

              {/* Workspace Tabs */}
              <div className="flex gap-2 border-b border-[#E5EAF5] overflow-x-auto">
                {["overview", "tasks", "documents", "activity", "notes"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setClientWorkspaceTab(tab)}
                    className={`px-4 py-2.5 text-sm font-medium capitalize border-b-2 transition ${
                      clientWorkspaceTab === tab ? "border-[#3478F6] text-[#3478F6]" : "border-transparent text-[#71809B] hover:text-[#17233D]"
                    }`}
                  >
                    {tab === "notes" ? "Internal Notes (Private)" : tab}
                  </button>
                ))}
              </div>

              {clientWorkspaceTab === "overview" && (
                <div className="grid md:grid-cols-3 gap-5">
                  <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5 space-y-3">
                    <h3 className="font-bold text-sm">Contact & Company</h3>
                    <div className="text-sm space-y-2 text-[#71809B]">
                      <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#3478F6]" /> {selectedClient.email}</div>
                      <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#12A88A]" /> {selectedClient.phone}</div>
                      <div className="flex items-center gap-2"><Building2 className="w-4 h-4 text-[#7954E8]" /> {selectedClient.company} ({selectedClient.category})</div>
                      <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#F2A33A]" /> {selectedClient.startDate} → {selectedClient.expectedDate}</div>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5">
                    <h3 className="font-bold text-sm mb-3">Onboarding Progress</h3>
                    <div className="text-3xl font-bold text-[#3478F6]">{getClientProgress(selectedClient.id)}%</div>
                    <div className="w-full h-2.5 bg-[#E5EAF5] rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-[#12A88A] rounded-full" style={{ width: `${getClientProgress(selectedClient.id)}%` }} />
                    </div>
                    <p className="text-xs text-[#71809B] mt-3">Assigned Manager: <strong className="text-[#17233D]">{getManager(selectedClient.managerId)?.name}</strong></p>
                  </div>
                  <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5">
                    <h3 className="font-bold text-sm mb-3">Stage History</h3>
                    <div className="space-y-2 text-xs">
                      {selectedClient.stageHistory.map((h, i) => (
                        <div key={i} className="flex justify-between text-[#71809B]">
                          <span className="font-medium text-[#17233D]">{STAGES.find((s) => s.id === h.stage)?.label}</span>
                          <span>{h.date} • {h.by}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {clientWorkspaceTab === "tasks" && (
                <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5 space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-sm">Client Tasks</h3>
                    <button
                      onClick={() => {
                        setTaskForm((f) => ({ ...f, clientId: selectedClient.id }));
                        setShowTaskModal(true);
                      }}
                      className="text-xs bg-[#3478F6] text-white px-3 py-1.5 rounded-lg"
                    >
                      + Add Task
                    </button>
                  </div>
                  {data.tasks.filter((t) => t.clientId === selectedClient.id).map((t) => (
                    <div key={t.id} className="flex items-center justify-between p-3 rounded-xl border border-[#E5EAF5]">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" checked={t.status === "Completed"} onChange={() => toggleTaskComplete(t.id)} className="w-4 h-4 accent-[#3478F6]" />
                        <div>
                          <div className={`text-sm font-medium ${t.status === "Completed" ? "line-through text-[#71809B]" : ""}`}>{t.title}</div>
                          <div className="text-xs text-[#71809B]">Due {t.dueDate} • {t.priority}</div>
                        </div>
                      </div>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-[#F3F6FF] font-medium">{t.status}</span>
                    </div>
                  ))}
                </div>
              )}

              {clientWorkspaceTab === "documents" && (
                <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5 space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-sm">Document Checklist (Local Demo Storage)</h3>
                    <button
                      onClick={() => {
                        setDocForm({ clientId: selectedClient.id, name: "" });
                        setShowDocModal(true);
                      }}
                      className="text-xs bg-[#3478F6] text-white px-3 py-1.5 rounded-lg"
                    >
                      + Request Document
                    </button>
                  </div>
                  {data.documents.filter((d) => d.clientId === selectedClient.id).map((d) => (
                    <div key={d.id} className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-[#E5EAF5]">
                      <div>
                        <div className="text-sm font-semibold">{d.name}</div>
                        <div className="text-xs text-[#71809B]">{d.fileName || "No file uploaded"} • Status: <strong>{d.status}</strong></div>
                        {d.comment && <div className="text-xs text-[#7954E8] mt-0.5">Note: {d.comment}</div>}
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => handleDocumentAction(d.id, "Submitted", "Uploaded by team")} className="text-xs px-2.5 py-1 rounded-lg bg-[#EBF2FF] text-[#3478F6]">Submit</button>
                        <button onClick={() => handleDocumentAction(d.id, "Approved", "Verified")} className="text-xs px-2.5 py-1 rounded-lg bg-[#E8F7F0] text-[#16A36A]">Approve</button>
                        <button onClick={() => handleDocumentAction(d.id, "Rejected", "Needs revision")} className="text-xs px-2.5 py-1 rounded-lg bg-[#FDEEEF] text-[#EA5B67]">Reject</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {clientWorkspaceTab === "activity" && (
                <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5 space-y-3">
                  {data.activities.filter((a) => a.clientId === selectedClient.id).map((a) => (
                    <div key={a.id} className="text-sm flex justify-between py-2 border-b border-[#E5EAF5] last:border-0">
                      <span>{a.text}</span>
                      <span className="text-xs text-[#71809B]">{a.time}</span>
                    </div>
                  ))}
                </div>
              )}

              {clientWorkspaceTab === "notes" && (
                <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-amber-700 bg-amber-50 px-3 py-2 rounded-xl">
                    <Lock className="w-4 h-4" /> Internal Only — These notes are never visible in the Client Portal.
                  </div>
                  <textarea
                    rows={5}
                    value={selectedClient.notes}
                    onChange={(e) => {
                      const val = e.target.value;
                      setData((prev) => ({
                        ...prev,
                        clients: prev.clients.map((c) => (c.id === selectedClient.id ? { ...c, notes: val } : c)),
                      }));
                    }}
                    className="w-full border border-[#E5EAF5] rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3478F6]"
                    placeholder="Add internal team notes..."
                  />
                </div>
              )}
            </div>
          ) : (
            <>
              {/* ==================== 1. OVERVIEW DASHBOARD ==================== */}
              {activeTab === "overview" && (
                <div className="space-y-6">
                  {/* Welcome + Automation Banner */}
                  <div className="grid lg:grid-cols-12 gap-5 items-center">
                    <div className="lg:col-span-6">
                      <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#F2EEFF] text-[#7954E8] mb-2">
                        Client Onboarding Dashboard
                      </span>
                      <h1 className="text-2xl sm:text-3xl font-bold text-[#17233D]">Welcome back, Alex! 👋</h1>
                      <p className="text-sm text-[#71809B] mt-1">Let&apos;s make your client onboarding process smooth and efficient.</p>
                    </div>
                    <div className="lg:col-span-6 bg-gradient-to-r from-[#2455D6] via-[#3478F6] to-[#7954E8] rounded-2xl p-5 text-white flex items-center justify-between gap-4 shadow-md">
                      <div>
                        <div className="font-bold text-lg">Automate. Organise. Grow.</div>
                        <div className="text-xs text-blue-100 mt-0.5">A better first experience. From day one.</div>
                        <button
                          onClick={() => setActiveTab("automations")}
                          className="mt-3 bg-white text-[#17233D] hover:bg-blue-50 text-xs font-semibold px-4 py-2 rounded-xl transition"
                        >
                          Explore Automations →
                        </button>
                      </div>
                      <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                        <Rocket className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* 5 KPI Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {[
                      { label: "Total Clients", val: metrics.totalClients, trend: "+12%", up: true, color: "#3478F6", bg: "#EBF2FF", icon: Users },
                      { label: "Active Onboardings", val: metrics.activeOnboardings, trend: "+8%", up: true, color: "#7954E8", bg: "#F2EEFF", icon: Rocket },
                      { label: "Awaiting Client Action", val: metrics.awaitingClient, trend: "-1", up: false, color: "#F2A33A", bg: "#FFF5E6", icon: Clock },
                      { label: "Overdue Tasks", val: metrics.overdueTasks, trend: metrics.overdueTasks > 0 ? "Action needed" : "All clear", up: metrics.overdueTasks === 0, color: "#EA5B67", bg: "#FDEEEF", icon: AlertCircle },
                      { label: "Completed This Month", val: metrics.completedThisMonth, trend: "+20%", up: true, color: "#16A36A", bg: "#E8F7F0", icon: CheckCircle2 },
                    ].map((kpi, idx) => {
                      const Icon = kpi.icon;
                      return (
                        <div key={idx} className="bg-white rounded-2xl border border-[#E5EAF5] p-4 shadow-sm hover:shadow transition">
                          <div className="flex items-start justify-between">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: kpi.bg, color: kpi.color }}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className={`text-xs font-semibold flex items-center ${kpi.up ? "text-[#16A36A]" : "text-[#EA5B67]"}`}>
                              {kpi.trend}
                            </span>
                          </div>
                          <div className="mt-3 text-xs text-[#71809B] font-medium">{kpi.label}</div>
                          <div className="flex items-end justify-between mt-1">
                            <div className="text-2xl font-bold">{kpi.val}</div>
                            <div className="w-16 h-8">
                              <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={sparkData}>
                                  <Area type="monotone" dataKey="v" stroke={kpi.color} fill={kpi.bg} strokeWidth={2} />
                                </AreaChart>
                              </ResponsiveContainer>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Pipeline Overview + Completion Rate */}
                  <div className="grid lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-9 bg-white rounded-2xl border border-[#E5EAF5] p-5 shadow-sm">
                      <div className="flex items-center justify-between mb-5">
                        <h2 className="font-bold text-base">Onboarding Pipeline</h2>
                        <button onClick={() => setActiveTab("pipeline")} className="text-xs font-semibold text-[#3478F6] hover:underline">
                          View pipeline →
                        </button>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                        {STAGES.map((stage) => {
                          const count = data.clients.filter((c) => c.stage === stage.id).length;
                          return (
                            <button
                              key={stage.id}
                              onClick={() => {
                                setStageFilter(stage.id);
                                setActiveTab("clients");
                              }}
                              className="flex flex-col items-center p-3 rounded-xl border border-[#E5EAF5] hover:border-[#3478F6] hover:bg-[#F3F6FF] transition"
                            >
                              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm" style={{ backgroundColor: stage.color }}>
                                {count}
                              </div>
                              <div className="text-xs font-semibold mt-2 text-[#17233D]">{stage.short}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="lg:col-span-3 bg-white rounded-2xl border border-[#E5EAF5] p-5 shadow-sm flex flex-col items-center justify-center">
                      <h2 className="font-bold text-sm self-start mb-2">Completion Rate</h2>
                      <div className="w-36 h-36 relative">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={[
                                { name: "Done", value: metrics.completionRate || 1 },
                                { name: "Remaining", value: Math.max(100 - metrics.completionRate, 0) },
                              ]}
                              innerRadius={46}
                              outerRadius={62}
                              dataKey="value"
                              startAngle={90}
                              endAngle={-270}
                            >
                              <Cell fill="#12A88A" />
                              <Cell fill="#E5EAF5" />
                            </Pie>
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-2xl font-bold">{metrics.completionRate}%</span>
                          <span className="text-[10px] text-[#71809B]">This Month</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recent Clients + Upcoming Tasks + Activity Feed */}
                  <div className="grid lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5EAF5] p-5 shadow-sm overflow-x-auto">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="font-bold text-base">Recent Clients</h2>
                        <button onClick={() => setActiveTab("clients")} className="text-xs font-semibold text-[#3478F6] hover:underline">View all →</button>
                      </div>
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left text-xs text-[#71809B] border-b border-[#E5EAF5]">
                            <th className="pb-2">Client</th>
                            <th className="pb-2">Company</th>
                            <th className="pb-2">Stage</th>
                            <th className="pb-2">Progress</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5EAF5]">
                          {data.clients.slice(0, 5).map((c) => {
                            const st = STAGES.find((s) => s.id === c.stage);
                            const prog = getClientProgress(c.id);
                            return (
                              <tr key={c.id} onClick={() => setSelectedClientId(c.id)} className="hover:bg-[#F3F6FF] cursor-pointer">
                                <td className="py-3 font-medium">{c.name}</td>
                                <td className="py-3 text-[#71809B]">{c.company}</td>
                                <td className="py-3">
                                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ backgroundColor: st?.bg, color: st?.color }}>
                                    {st?.short}
                                  </span>
                                </td>
                                <td className="py-3">
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs font-semibold w-8">{prog}%</span>
                                    <div className="w-20 h-1.5 bg-[#E5EAF5] rounded-full overflow-hidden">
                                      <div className="h-full bg-[#3478F6]" style={{ width: `${prog}%` }} />
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    <div className="lg:col-span-5 space-y-5">
                      <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                          <h2 className="font-bold text-base">Upcoming Tasks</h2>
                          <button onClick={() => setActiveTab("tasks")} className="text-xs font-semibold text-[#3478F6] hover:underline">View all →</button>
                        </div>
                        <div className="space-y-2.5">
                          {data.tasks.filter((t) => t.status !== "Completed").slice(0, 4).map((t) => (
                            <div key={t.id} className="flex items-center justify-between p-2.5 rounded-xl bg-[#F3F6FF]">
                              <div className="flex items-center gap-2.5">
                                <input type="checkbox" checked={false} onChange={() => toggleTaskComplete(t.id)} className="w-4 h-4 accent-[#3478F6]" />
                                <div>
                                  <div className="text-xs font-semibold">{t.title}</div>
                                  <div className="text-[11px] text-[#71809B]">{getClient(t.clientId)?.company}</div>
                                </div>
                              </div>
                              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${isTaskOverdue(t) ? "bg-[#FDEEEF] text-[#EA5B67]" : "bg-white text-[#3478F6]"}`}>
                                {t.dueDate}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5 shadow-sm">
                        <h2 className="font-bold text-base mb-3">Activity Feed</h2>
                        <div className="space-y-2.5">
                          {data.activities.slice(0, 4).map((a) => (
                            <div key={a.id} className="flex items-start justify-between gap-2 text-xs">
                              <span className="text-[#17233D]">{a.text}</span>
                              <span className="text-[#71809B] shrink-0">{a.time}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== 2. CLIENTS ==================== */}
              {activeTab === "clients" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h1 className="text-2xl font-bold">Clients</h1>
                      <p className="text-xs text-[#71809B]">Manage all onboardings, contacts, and assigned managers.</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)} className="bg-white border border-[#E5EAF5] rounded-xl px-3 py-2 text-xs">
                        <option value="all">All Stages</option>
                        {STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                      </select>
                      <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-white border border-[#E5EAF5] rounded-xl px-3 py-2 text-xs">
                        <option value="all">All Statuses</option>
                        <option value="Active">Active</option>
                        <option value="Awaiting Client">Awaiting Client</option>
                        <option value="Completed">Completed</option>
                      </select>
                      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-white border border-[#E5EAF5] rounded-xl px-3 py-2 text-xs">
                        <option value="date">Sort: Start Date</option>
                        <option value="name">Sort: Name</option>
                        <option value="progress">Sort: Progress</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-[#E5EAF5] shadow-sm overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-[#F3F6FF] text-xs text-[#71809B]">
                        <tr>
                          <th className="text-left p-3.5">Client</th>
                          <th className="text-left p-3.5">Company</th>
                          <th className="text-left p-3.5">Stage</th>
                          <th className="text-left p-3.5">Progress</th>
                          <th className="text-left p-3.5">Manager</th>
                          <th className="text-left p-3.5">Target Date</th>
                          <th className="text-right p-3.5">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5EAF5]">
                        {filteredClients.map((c) => {
                          const st = STAGES.find((s) => s.id === c.stage);
                          const prog = getClientProgress(c.id);
                          return (
                            <tr key={c.id} className="hover:bg-[#F3F6FF]/60">
                              <td className="p-3.5 font-semibold cursor-pointer text-[#3478F6]" onClick={() => setSelectedClientId(c.id)}>
                                {c.name}
                                <div className="text-xs font-normal text-[#71809B]">{c.email}</div>
                              </td>
                              <td className="p-3.5">{c.company}</td>
                              <td className="p-3.5">
                                <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ backgroundColor: st?.bg, color: st?.color }}>
                                  {st?.short}
                                </span>
                              </td>
                              <td className="p-3.5">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-semibold w-8">{prog}%</span>
                                  <div className="w-20 h-1.5 bg-[#E5EAF5] rounded-full overflow-hidden">
                                    <div className="h-full bg-[#12A88A]" style={{ width: `${prog}%` }} />
                                  </div>
                                </div>
                              </td>
                              <td className="p-3.5 text-xs">{getManager(c.managerId)?.name}</td>
                              <td className="p-3.5 text-xs text-[#71809B]">{c.expectedDate}</td>
                              <td className="p-3.5 text-right space-x-1">
                                <button onClick={() => setSelectedClientId(c.id)} className="p-1.5 rounded-lg hover:bg-[#EBF2FF] text-[#3478F6]" title="Open Workspace"><Eye className="w-4 h-4" /></button>
                                <button
                                  onClick={() => {
                                    setEditingClient(c);
                                    setClientForm({ ...c, templateId: "" });
                                    setShowClientModal(true);
                                  }}
                                  className="p-1.5 rounded-lg hover:bg-[#F2EEFF] text-[#7954E8]"
                                  title="Edit"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button onClick={() => setConfirmDelete(c)} className="p-1.5 rounded-lg hover:bg-[#FDEEEF] text-[#EA5B67]" title="Delete"><Trash2 className="w-4 h-4" /></button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ==================== 3. ONBOARDING PIPELINE (KANBAN) ==================== */}
              {activeTab === "pipeline" && (
                <div className="space-y-4">
                  <div>
                    <h1 className="text-2xl font-bold">Onboarding Pipeline</h1>
                    <p className="text-xs text-[#71809B]">Drag cards or use the stage dropdown. Completing a client requires all tasks & documents approved (or Admin/Manager override).</p>
                  </div>
                  <div className="flex gap-4 overflow-x-auto pb-4">
                    {STAGES.map((stage) => {
                      const stageClients = filteredClients.filter((c) => c.stage === stage.id);
                      return (
                        <div
                          key={stage.id}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            const cid = e.dataTransfer.getData("clientId");
                            if (cid) attemptStageChange(cid, stage.id);
                          }}
                          className="w-72 shrink-0 bg-white rounded-2xl border border-[#E5EAF5] p-3 flex flex-col gap-3"
                        >
                          <div className="flex items-center justify-between pb-2 border-b border-[#E5EAF5]">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: stage.color }} />
                              <span className="font-bold text-xs">{stage.label}</span>
                            </div>
                            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#F3F6FF]">{stageClients.length}</span>
                          </div>
                          <div className="space-y-3 min-h-[160px]">
                            {stageClients.map((c) => {
                              const prog = getClientProgress(c.id);
                              const overdue = c.expectedDate < todayStr() && c.stage !== "completed";
                              return (
                                <div
                                  key={c.id}
                                  draggable
                                  onDragStart={(e) => e.dataTransfer.setData("clientId", c.id)}
                                  className="p-3.5 rounded-xl border border-[#E5EAF5] bg-[#F9FBFF] hover:border-[#3478F6] cursor-grab active:cursor-grabbing space-y-2.5 shadow-sm"
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <button onClick={() => setSelectedClientId(c.id)} className="text-left">
                                      <div className="font-bold text-sm hover:text-[#3478F6]">{c.name}</div>
                                      <div className="text-xs text-[#71809B]">{c.company}</div>
                                    </button>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${c.priority === "High" ? "bg-[#FDEEEF] text-[#EA5B67]" : "bg-[#EBF2FF] text-[#3478F6]"}`}>
                                      {c.priority}
                                    </span>
                                  </div>
                                  <div>
                                    <div className="flex justify-between text-[11px] mb-1">
                                      <span className="text-[#71809B]">Progress</span>
                                      <span className="font-bold">{prog}%</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-[#E5EAF5] rounded-full overflow-hidden">
                                      <div className="h-full bg-[#12A88A]" style={{ width: `${prog}%` }} />
                                    </div>
                                  </div>
                                  <div className="flex items-center justify-between text-[11px] text-[#71809B]">
                                    <span>{getManager(c.managerId)?.name}</span>
                                    <span className={overdue ? "text-[#EA5B67] font-bold" : ""}>{c.expectedDate}</span>
                                  </div>
                                  <select
                                    value={c.stage}
                                    onChange={(e) => attemptStageChange(c.id, e.target.value)}
                                    className="w-full text-xs bg-white border border-[#E5EAF5] rounded-lg px-2 py-1"
                                  >
                                    {STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                                  </select>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ==================== 4. TASKS ==================== */}
              {activeTab === "tasks" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h1 className="text-2xl font-bold">Tasks</h1>
                      <p className="text-xs text-[#71809B]">Completing tasks automatically updates client onboarding progress.</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select value={taskPriorityFilter} onChange={(e) => setTaskPriorityFilter(e.target.value)} className="bg-white border border-[#E5EAF5] rounded-xl px-3 py-2 text-xs">
                        <option value="all">All Priorities</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                      <button onClick={() => setTaskView(taskView === "list" ? "board" : "list")} className="bg-white border border-[#E5EAF5] rounded-xl px-3 py-2 text-xs font-medium">
                        View: {taskView === "list" ? "List" : "Board"}
                      </button>
                      <button onClick={() => setShowTaskModal(true)} className="bg-[#3478F6] text-white rounded-xl px-3.5 py-2 text-xs font-semibold">
                        + New Task
                      </button>
                    </div>
                  </div>

                  {taskView === "list" ? (
                    <div className="bg-white rounded-2xl border border-[#E5EAF5] divide-y divide-[#E5EAF5]">
                      {data.tasks
                        .filter((t) => (taskPriorityFilter === "all" || t.priority === taskPriorityFilter) && (!globalSearch || t.title.toLowerCase().includes(globalSearch.toLowerCase())))
                        .map((t) => (
                          <div key={t.id} className="p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-[#F3F6FF]/50">
                            <div className="flex items-center gap-3">
                              <input type="checkbox" checked={t.status === "Completed"} onChange={() => toggleTaskComplete(t.id)} className="w-4 h-4 accent-[#3478F6]" />
                              <div>
                                <div className={`text-sm font-semibold ${t.status === "Completed" ? "line-through text-[#71809B]" : ""}`}>{t.title}</div>
                                <div className="text-xs text-[#71809B]">
                                  {getClient(t.clientId)?.name} ({getClient(t.clientId)?.company}) • Assigned to {getManager(t.assigneeId)?.name}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${isTaskOverdue(t) ? "bg-[#FDEEEF] text-[#EA5B67]" : "bg-[#F3F6FF] text-[#17233D]"}`}>
                                {t.dueDate} {isTaskOverdue(t) && "• Overdue"}
                              </span>
                              <span className="text-xs px-2.5 py-1 rounded-full bg-[#F2EEFF] text-[#7954E8] font-medium">{t.priority}</span>
                            </div>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {["To Do", "In Progress", "Waiting", "Completed"].map((st) => (
                        <div key={st} className="bg-white rounded-2xl border border-[#E5EAF5] p-3.5 space-y-3">
                          <div className="font-bold text-xs uppercase text-[#71809B]">{st}</div>
                          {data.tasks.filter((t) => t.status === st).map((t) => (
                            <div key={t.id} className="p-3 rounded-xl bg-[#F3F6FF] space-y-1.5">
                              <div className="font-semibold text-xs">{t.title}</div>
                              <div className="text-[11px] text-[#71809B]">{getClient(t.clientId)?.company} • {t.dueDate}</div>
                              <button onClick={() => toggleTaskComplete(t.id)} className="text-[11px] text-[#3478F6] font-semibold">
                                {t.status === "Completed" ? "Reopen" : "Mark Complete"}
                              </button>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ==================== 5. DOCUMENTS ==================== */}
              {activeTab === "documents" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h1 className="text-2xl font-bold">Documents</h1>
                      <p className="text-xs text-[#71809B]">Local demo storage — track submissions, approvals, and reviewer comments.</p>
                    </div>
                    <button onClick={() => setShowDocModal(true)} className="bg-[#3478F6] text-white text-xs font-semibold px-4 py-2 rounded-xl">
                      + Add Requirement
                    </button>
                  </div>
                  <div className="bg-white rounded-2xl border border-[#E5EAF5] overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-[#F3F6FF] text-xs text-[#71809B]">
                        <tr>
                          <th className="text-left p-3.5">Document</th>
                          <th className="text-left p-3.5">Client</th>
                          <th className="text-left p-3.5">Status</th>
                          <th className="text-left p-3.5">File</th>
                          <th className="text-right p-3.5">Review Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5EAF5]">
                        {data.documents.map((d) => (
                          <tr key={d.id}>
                            <td className="p-3.5 font-semibold">{d.name}</td>
                            <td className="p-3.5 text-xs">{getClient(d.clientId)?.name} ({getClient(d.clientId)?.company})</td>
                            <td className="p-3.5">
                              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                                d.status === "Approved" ? "bg-[#E8F7F0] text-[#16A36A]" :
                                d.status === "Rejected" ? "bg-[#FDEEEF] text-[#EA5B67]" :
                                d.status === "Submitted" ? "bg-[#EBF2FF] text-[#3478F6]" :
                                "bg-[#FFF5E6] text-[#F2A33A]"
                              }`}>{d.status}</span>
                            </td>
                            <td className="p-3.5 text-xs text-[#71809B]">{d.fileName || "Pending upload"}</td>
                            <td className="p-3.5 text-right space-x-1.5">
                              <button onClick={() => handleDocumentAction(d.id, "Submitted", "Submitted")} className="text-xs px-2.5 py-1 rounded-lg bg-[#EBF2FF] text-[#3478F6]">Submit</button>
                              <button onClick={() => handleDocumentAction(d.id, "Approved", "Approved by team")} className="text-xs px-2.5 py-1 rounded-lg bg-[#E8F7F0] text-[#16A36A]">Approve</button>
                              <button onClick={() => handleDocumentAction(d.id, "Rejected", "Please re-upload")} className="text-xs px-2.5 py-1 rounded-lg bg-[#FDEEEF] text-[#EA5B67]">Reject</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ==================== 6. TEMPLATES ==================== */}
              {activeTab === "templates" && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-2xl font-bold">Onboarding Templates</h1>
                      <p className="text-xs text-[#71809B]">Reusable task & document blueprints applied automatically to new clients.</p>
                    </div>
                    <button onClick={() => setShowTemplateModal(true)} className="bg-[#3478F6] text-white text-xs font-semibold px-4 py-2 rounded-xl">
                      + Create Template
                    </button>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {data.templates.map((tpl) => (
                      <div key={tpl.id} className="bg-white rounded-2xl border border-[#E5EAF5] p-5 flex flex-col justify-between gap-4 shadow-sm">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F2EEFF] text-[#7954E8]">{tpl.category}</span>
                            <span className="text-xs text-[#71809B]">{tpl.timelineDays} days</span>
                          </div>
                          <h3 className="font-bold text-base mt-2">{tpl.name}</h3>
                          <div className="mt-3 text-xs text-[#71809B] space-y-1">
                            <div><strong>{tpl.tasks.length}</strong> default tasks</div>
                            <div><strong>{tpl.documents.length}</strong> required documents</div>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setEditingClient(null);
                            setClientForm((f) => ({ ...f, templateId: tpl.id, expectedDate: addDays(tpl.timelineDays) }));
                            setShowClientModal(true);
                          }}
                          className="w-full bg-[#F3F6FF] hover:bg-[#3478F6] hover:text-white text-[#3478F6] text-xs font-semibold py-2 rounded-xl transition"
                        >
                          Use Template for New Client
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ==================== 7. AUTOMATION STUDIO ==================== */}
              {activeTab === "automations" && (
                <div className="space-y-5">
                  <div>
                    <h1 className="text-2xl font-bold">Automation Studio</h1>
                    <p className="text-xs text-[#71809B]">Local deterministic rule engine — triggers real tasks, checklists, and notifications.</p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {data.automations.map((auto) => (
                      <div key={auto.id} className="bg-white rounded-2xl border border-[#E5EAF5] p-5 space-y-3 shadow-sm">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-xl bg-[#F2EEFF] text-[#7954E8] flex items-center justify-center">
                              <Zap className="w-4 h-4" />
                            </div>
                            <div>
                              <h3 className="font-bold text-sm">{auto.name}</h3>
                              <div className="text-[11px] text-[#71809B]">Runs: {auto.runs}</div>
                            </div>
                          </div>
                          <button
                            onClick={() =>
                              setData((prev) => ({
                                ...prev,
                                automations: prev.automations.map((a) => (a.id === auto.id ? { ...a, enabled: !a.enabled } : a)),
                              }))
                            }
                            className={`text-xs font-semibold px-3 py-1.5 rounded-full ${auto.enabled ? "bg-[#E8F7F0] text-[#16A36A]" : "bg-[#E5EAF5] text-[#71809B]"}`}
                          >
                            {auto.enabled ? "Enabled" : "Disabled"}
                          </button>
                        </div>
                        <div className="text-xs space-y-1 bg-[#F3F6FF] p-3 rounded-xl">
                          <div><strong>Trigger:</strong> {auto.triggerLabel}</div>
                          <div><strong>Condition:</strong> {auto.condition}</div>
                          <div><strong>Actions:</strong> {auto.actions.join(" → ")}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5">
                    <h2 className="font-bold text-base mb-3">Execution History</h2>
                    <div className="divide-y divide-[#E5EAF5] text-xs">
                      {data.executionLogs.map((log) => (
                        <div key={log.id} className="py-2.5 flex flex-wrap justify-between gap-2">
                          <div>
                            <span className="font-bold text-[#17233D]">{log.automationName}</span> — <span className="text-[#3478F6]">{log.target}</span>
                            <div className="text-[#71809B] mt-0.5">{log.detail}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded-full bg-[#E8F7F0] text-[#16A36A] font-semibold">{log.status}</span>
                            <span className="text-[#71809B]">{log.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== 8. REPORTS & ANALYTICS ==================== */}
              {activeTab === "reports" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h1 className="text-2xl font-bold">Reports & Analytics</h1>
                      <p className="text-xs text-[#71809B]">Live metrics computed from your onboarding records.</p>
                    </div>
                    <div className="flex gap-2">
                      <select value={reportRange} onChange={(e) => setReportRange(e.target.value)} className="bg-white border border-[#E5EAF5] rounded-xl px-3 py-2 text-xs">
                        <option value="7d">Last 7 Days</option>
                        <option value="30d">Last 30 Days</option>
                        <option value="all">All Time</option>
                      </select>
                      <button onClick={exportCSV} className="bg-[#12A88A] text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5">
                        <Download className="w-3.5 h-3.5" /> Export CSV
                      </button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5">
                      <h3 className="font-bold text-sm mb-4">Clients by Stage</h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={STAGES.map((s) => ({ name: s.short, count: data.clients.filter((c) => c.stage === s.id).length }))}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF5" />
                            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                            <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                            <Tooltip />
                            <Bar dataKey="count" fill="#3478F6" radius={[6, 6, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5">
                      <h3 className="font-bold text-sm mb-4">Manager Workload (Active Clients & Tasks)</h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={data.team.map((m) => ({
                            name: m.name.split(" ")[0],
                            clients: data.clients.filter((c) => c.managerId === m.id).length,
                            tasks: data.tasks.filter((t) => t.assigneeId === m.id && t.status !== "Completed").length,
                          }))}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF5" />
                            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                            <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                            <Tooltip />
                            <Bar dataKey="clients" fill="#7954E8" radius={[6, 6, 0, 0]} />
                            <Bar dataKey="tasks" fill="#12A88A" radius={[6, 6, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== 9. TEAM ==================== */}
              {activeTab === "team" && (
                <div className="space-y-5">
                  <div>
                    <h1 className="text-2xl font-bold">Team Management</h1>
                    <p className="text-xs text-[#71809B]">Demo role-based permissions. Switch your active role in the top bar.</p>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {data.team.map((m) => (
                      <div key={m.id} className="bg-white rounded-2xl border border-[#E5EAF5] p-5 space-y-3 shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full text-white font-bold flex items-center justify-center text-sm" style={{ backgroundColor: m.color }}>
                            {m.initials}
                          </div>
                          <div>
                            <div className="font-bold text-sm">{m.name}</div>
                            <div className="text-xs text-[#71809B]">{m.email}</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs pt-2 border-t border-[#E5EAF5]">
                          <span className="font-semibold text-[#7954E8]">{m.role}</span>
                          <span className="text-[#16A36A] font-medium">Active</span>
                        </div>
                        <div className="text-xs text-[#71809B]">
                          Assigned: <strong>{data.clients.filter((c) => c.managerId === m.id).length}</strong> clients • <strong>{data.tasks.filter((t) => t.assigneeId === m.id).length}</strong> tasks
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ==================== 10. SETTINGS ==================== */}
              {activeTab === "settings" && (
                <div className="max-w-3xl space-y-5">
                  <div>
                    <h1 className="text-2xl font-bold">Settings</h1>
                    <p className="text-xs text-[#71809B]">Workspace configuration, backup, and demo data controls.</p>
                  </div>
                  <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5 space-y-4">
                    <h3 className="font-bold text-sm">Workspace Details</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-[#71809B]">Workspace Name</label>
                        <input
                          value={workspace}
                          onChange={(e) => setWorkspace(e.target.value)}
                          className="w-full mt-1 border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-[#71809B]">Support Email</label>
                        <input
                          value={data.settings.businessEmail}
                          onChange={(e) => setData((p) => ({ ...p, settings: { ...p.settings, businessEmail: e.target.value } }))}
                          className="w-full mt-1 border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-[#E5EAF5] p-5 space-y-3">
                    <h3 className="font-bold text-sm">Data Management (LocalStorage)</h3>
                    <div className="flex flex-wrap gap-3">
                      <button onClick={exportJSON} className="bg-[#3478F6] text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5">
                        <Download className="w-3.5 h-3.5" /> Export Backup (JSON)
                      </button>
                      <label className="cursor-pointer bg-[#F3F6FF] border border-[#E5EAF5] text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5">
                        <Upload className="w-3.5 h-3.5" /> Import Backup (JSON)
                        <input type="file" accept=".json" onChange={importJSON} className="hidden" />
                      </label>
                      <button
                        onClick={() => {
                          localStorage.removeItem(STORAGE_KEY);
                          setData(getInitialState());
                          showToast("Demo data reset to defaults.");
                        }}
                        className="bg-[#FDEEEF] text-[#EA5B67] text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Reset Demo Data
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* ==================== MODALS ==================== */}
      {showClientModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form onSubmit={handleSaveClient} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-lg">{editingClient ? "Edit Client" : "Add New Client"}</h2>
              <button type="button" onClick={() => setShowClientModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <input required placeholder="Full Name *" value={clientForm.name} onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })} className="border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm" />
              <input required placeholder="Company Name *" value={clientForm.company} onChange={(e) => setClientForm({ ...clientForm, company: e.target.value })} className="border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm" />
              <input type="email" placeholder="Email" value={clientForm.email} onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })} className="border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm" />
              <input placeholder="Phone" value={clientForm.phone} onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })} className="border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm" />
              <select value={clientForm.managerId} onChange={(e) => setClientForm({ ...clientForm, managerId: e.target.value })} className="border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm">
                {data.team.map((m) => <option key={m.id} value={m.id}>Manager: {m.name}</option>)}
              </select>
              <select value={clientForm.priority} onChange={(e) => setClientForm({ ...clientForm, priority: e.target.value })} className="border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm">
                <option value="High">Priority: High</option>
                <option value="Medium">Priority: Medium</option>
                <option value="Low">Priority: Low</option>
              </select>
            </div>
            {!editingClient && (
              <div>
                <label className="text-xs font-semibold text-[#71809B]">Apply Onboarding Template</label>
                <select value={clientForm.templateId} onChange={(e) => setClientForm({ ...clientForm, templateId: e.target.value })} className="w-full mt-1 border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm">
                  <option value="">None (Blank)</option>
                  {data.templates.map((t) => <option key={t.id} value={t.id}>{t.name} ({t.tasks.length} tasks, {t.documents.length} docs)</option>)}
                </select>
              </div>
            )}
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowClientModal(false)} className="px-4 py-2 text-sm rounded-xl border border-[#E5EAF5]">Cancel</button>
              <button type="submit" className="px-4 py-2 text-sm rounded-xl bg-[#3478F6] text-white font-semibold">Save Client</button>
            </div>
          </form>
        </div>
      )}

      {showTaskModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form onSubmit={handleCreateTask} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-3 shadow-xl">
            <h2 className="font-bold text-lg">Create Task</h2>
            <input required placeholder="Task Title" value={taskForm.title} onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })} className="w-full border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm" />
            <select value={taskForm.clientId} onChange={(e) => setTaskForm({ ...taskForm, clientId: e.target.value })} className="w-full border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm">
              {data.clients.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.company})</option>)}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <select value={taskForm.priority} onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })} className="border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm">
                <option>High</option><option>Medium</option><option>Low</option>
              </select>
              <input type="date" value={taskForm.dueDate} onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })} className="border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowTaskModal(false)} className="px-4 py-2 text-sm rounded-xl border border-[#E5EAF5]">Cancel</button>
              <button type="submit" className="px-4 py-2 text-sm rounded-xl bg-[#3478F6] text-white font-semibold">Create</button>
            </div>
          </form>
        </div>
      )}

      {showDocModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form onSubmit={handleAddDocumentReq} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-3 shadow-xl">
            <h2 className="font-bold text-lg">Request Document</h2>
            <select value={docForm.clientId} onChange={(e) => setDocForm({ ...docForm, clientId: e.target.value })} className="w-full border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm">
              {data.clients.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.company})</option>)}
            </select>
            <input required placeholder="Document Name (e.g., Tax ID, Brand Kit)" value={docForm.name} onChange={(e) => setDocForm({ ...docForm, name: e.target.value })} className="w-full border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm" />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowDocModal(false)} className="px-4 py-2 text-sm rounded-xl border border-[#E5EAF5]">Cancel</button>
              <button type="submit" className="px-4 py-2 text-sm rounded-xl bg-[#3478F6] text-white font-semibold">Add</button>
            </div>
          </form>
        </div>
      )}

      {showTemplateModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form onSubmit={handleCreateTemplate} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-3 shadow-xl">
            <h2 className="font-bold text-lg">New Onboarding Template</h2>
            <input required placeholder="Template Name" value={templateForm.name} onChange={(e) => setTemplateForm({ ...templateForm, name: e.target.value })} className="w-full border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm" />
            <textarea rows={3} placeholder="Default tasks (one per line)" value={templateForm.tasksText} onChange={(e) => setTemplateForm({ ...templateForm, tasksText: e.target.value })} className="w-full border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm" />
            <textarea rows={3} placeholder="Required documents (one per line)" value={templateForm.docsText} onChange={(e) => setTemplateForm({ ...templateForm, docsText: e.target.value })} className="w-full border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm" />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowTemplateModal(false)} className="px-4 py-2 text-sm rounded-xl border border-[#E5EAF5]">Cancel</button>
              <button type="submit" className="px-4 py-2 text-sm rounded-xl bg-[#3478F6] text-white font-semibold">Save</button>
            </div>
          </form>
        </div>
      )}

      {overrideModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h2 className="font-bold text-lg text-[#EA5B67]">Completion Gate Override</h2>
            <p className="text-xs text-[#71809B]">
              <strong>{overrideModal.client.name}</strong> still has {overrideModal.pendingTasks} pending task(s) and {overrideModal.pendingDocs} unapproved document(s). As <strong>{currentRole}</strong>, provide a recorded reason to override:
            </p>
            <input
              placeholder="Reason for override..."
              value={overrideReason}
              onChange={(e) => setOverrideReason(e.target.value)}
              className="w-full border border-[#E5EAF5] rounded-xl px-3 py-2 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setOverrideModal(null)} className="px-4 py-2 text-sm rounded-xl border border-[#E5EAF5]">Cancel</button>
              <button
                onClick={() => {
                  if (!overrideReason.trim()) return showToast("Override reason is required.", "error");
                  applyStageChange(overrideModal.client.id, "completed", overrideReason.trim());
                  setOverrideModal(null);
                }}
                className="px-4 py-2 text-sm rounded-xl bg-[#EA5B67] text-white font-semibold"
              >
                Confirm Override
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-xl">
            <h2 className="font-bold text-lg">Delete Client?</h2>
            <p className="text-xs text-[#71809B]">This will permanently remove <strong>{confirmDelete.name}</strong> and their tasks/documents.</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setConfirmDelete(null)} className="px-4 py-2 text-sm rounded-xl border border-[#E5EAF5]">Cancel</button>
              <button onClick={() => handleDeleteClient(confirmDelete.id)} className="px-4 py-2 text-sm rounded-xl bg-[#EA5B67] text-white font-semibold">Delete</button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className={`fixed bottom-5 right-5 px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium text-white z-50 ${toast.type === "error" ? "bg-[#EA5B67]" : "bg-[#101A35]"}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}
