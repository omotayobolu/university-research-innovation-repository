"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type View =
  | "home"
  | "research"
  | "innovations"
  | "people"
  | "dashboard"
  | "workspace";
type Status = "Published" | "Pending" | "Rejected";

type ResearchWork = {
  id: string;
  title: string;
  abstract: string;
  summary: string;
  authors: string[];
  department: string;
  faculty: string;
  keywords: string[];
  year: number;
  category: string;
  type: string;
  venue: string;
  funding: string;
  collaboration: string;
  documentLink?: string;
  status: Status;
  featured?: boolean;
};

type InnovationRecord = {
  id: string;
  title: string;
  summary: string;
  linkedResearch: string;
  researchers: string[];
  department: string;
  ipttoStatus: string;
  patentStatus: string;
  prototypeStage: string;
  commercializationStage: string;
  industryApplication: string;
  partners: string[];
  status: Status;
  featured?: boolean;
};

type Lecturer = {
  id: string;
  name: string;
  title: string;
  department: string;
  initials: string;
  interests: string[];
  email: string;
};

const departments = ["Chemistry", "Computer Science", "Agricultural Science", "Electrical Engineering"];

const seededResearch: ResearchWork[] = [
  {
    id: "r-001",
    title: "Plant-derived compounds for resistant malaria treatment",
    abstract:
      "This study evaluates bioactive compounds isolated from indigenous medicinal plants against drug-resistant Plasmodium falciparum strains using molecular and laboratory analysis.",
    summary:
      "Researchers identified two promising plant compounds that could support the development of more affordable malaria medicines, especially where existing treatments are becoming less effective.",
    authors: ["Dr. Amara Okafor", "Prof. Tunde Adebayo"],
    department: "Chemistry",
    faculty: "Faculty of Science",
    keywords: ["malaria", "drug discovery", "medicinal plants", "public health"],
    year: 2025,
    category: "Health & Life Sciences",
    type: "Journal Article",
    venue: "African Journal of Medicinal Chemistry",
    funding: "TETFund National Research Fund",
    collaboration: "University Teaching Hospital",
    documentLink: "#",
    status: "Published",
    featured: true,
  },
  {
    id: "r-002",
    title: "Low-cost solar microgrids for underserved communities",
    abstract:
      "A modular solar microgrid architecture is proposed for rural communities, combining demand forecasting, affordable storage and adaptive energy distribution.",
    summary:
      "A locally maintainable solar system can provide reliable electricity to rural clinics and small businesses while reducing installation and battery costs.",
    authors: ["Engr. David Eze", "Dr. Zainab Bello"],
    department: "Electrical Engineering",
    faculty: "Faculty of Technology",
    keywords: ["renewable energy", "solar", "microgrid", "rural development"],
    year: 2025,
    category: "Energy & Environment",
    type: "Conference Paper",
    venue: "IEEE Power Africa",
    funding: "Africa Energy Innovation Fund",
    collaboration: "SunGrid Nigeria Ltd.",
    documentLink: "#",
    status: "Published",
    featured: true,
  },
  {
    id: "r-003",
    title: "Machine learning model for early crop disease detection",
    abstract:
      "A lightweight vision model was trained on field images to identify cassava and maize leaf diseases under variable lighting conditions.",
    summary:
      "Farmers can photograph crop leaves with a basic smartphone and receive an early warning about common diseases before a large part of the farm is affected.",
    authors: ["Dr. Kemi Adeyemi", "Prof. Grace Nwosu"],
    department: "Computer Science",
    faculty: "Faculty of Science",
    keywords: ["artificial intelligence", "crop disease", "computer vision", "food security"],
    year: 2024,
    category: "Digital Innovation",
    type: "Journal Article",
    venue: "Computers and Electronics in Agriculture",
    funding: "Google Research Award",
    collaboration: "Agricultural Extension Network",
    documentLink: "#",
    status: "Published",
    featured: true,
  },
  {
    id: "r-004",
    title: "Climate-smart storage techniques for reducing maize loss",
    abstract:
      "The work compares hermetic storage systems with conventional storage methods across three agro-ecological zones.",
    summary:
      "Improved airtight storage can reduce post-harvest maize loss by more than a third without relying on expensive chemical treatments.",
    authors: ["Prof. Grace Nwosu"],
    department: "Agricultural Science",
    faculty: "Faculty of Agriculture",
    keywords: ["food security", "maize", "post-harvest", "climate resilience"],
    year: 2024,
    category: "Agriculture & Food",
    type: "Journal Article",
    venue: "Journal of Stored Products Research",
    funding: "FAO Innovation Grant",
    collaboration: "State Farmers Cooperative",
    documentLink: "#",
    status: "Published",
  },
  {
    id: "r-005",
    title: "Catalytic conversion of plastic waste into transport fuel",
    abstract:
      "Locally sourced catalysts were evaluated for the pyrolytic conversion of mixed plastic waste into usable liquid hydrocarbon fractions.",
    summary:
      "The project converts difficult plastic waste into useful fuel with a lower-cost catalyst made from locally available materials.",
    authors: ["Prof. Tunde Adebayo", "Dr. Amara Okafor"],
    department: "Chemistry",
    faculty: "Faculty of Science",
    keywords: ["plastic waste", "circular economy", "fuel", "catalysis"],
    year: 2023,
    category: "Energy & Environment",
    type: "Journal Article",
    venue: "Waste and Biomass Valorization",
    funding: "University Research Grant",
    collaboration: "GreenCycle Industries",
    documentLink: "#",
    status: "Published",
  },
  {
    id: "r-006",
    title: "A privacy-preserving digital identity framework for universities",
    abstract:
      "The framework applies decentralized verification to academic identity while minimizing exposure of personal data.",
    summary:
      "Students and staff could prove their university credentials online without repeatedly sharing sensitive personal information.",
    authors: ["Dr. Kemi Adeyemi"],
    department: "Computer Science",
    faculty: "Faculty of Science",
    keywords: ["digital identity", "privacy", "cybersecurity", "blockchain"],
    year: 2025,
    category: "Digital Innovation",
    type: "Conference Paper",
    venue: "International Conference on Digital Trust",
    funding: "University Research Grant",
    collaboration: "National Identity Commission",
    documentLink: "#",
    status: "Published",
  },
  {
    id: "r-007",
    title: "Smart irrigation scheduling using low-power soil sensors",
    abstract:
      "Low-power sensor nodes and weather-aware scheduling were tested for smallholder vegetable farms during dry-season production.",
    summary:
      "A simple sensor network tells farmers when irrigation is actually needed, conserving water while keeping crop yields stable.",
    authors: ["Dr. Zainab Bello", "Prof. Grace Nwosu"],
    department: "Electrical Engineering",
    faculty: "Faculty of Technology",
    keywords: ["smart agriculture", "irrigation", "sensors", "water conservation"],
    year: 2023,
    category: "Agriculture & Food",
    type: "Prototype Report",
    venue: "University Innovation Series",
    funding: "National Agricultural Technology Programme",
    collaboration: "Kaduna Irrigation Cooperative",
    documentLink: "#",
    status: "Published",
  },
  {
    id: "r-008",
    title: "Natural coagulants for safer community water treatment",
    abstract:
      "Seed-derived coagulants were optimized for turbidity reduction and microbial safety in surface water treatment.",
    summary:
      "A plant-based treatment method can help communities clarify unsafe water using materials that are cheap and locally available.",
    authors: ["Dr. Amara Okafor"],
    department: "Chemistry",
    faculty: "Faculty of Science",
    keywords: ["clean water", "natural coagulants", "public health", "sustainability"],
    year: 2022,
    category: "Health & Life Sciences",
    type: "Journal Article",
    venue: "Water Practice and Technology",
    funding: "UNICEF Water Innovation Fund",
    collaboration: "Rural Water Agency",
    documentLink: "#",
    status: "Published",
  },
  {
    id: "r-009",
    title: "Conversational AI for multilingual student support",
    abstract:
      "A retrieval-augmented assistant was evaluated for answering university service questions in English, Yoruba and Pidgin.",
    summary:
      "The assistant helps students find reliable university information in familiar languages while keeping staff in control of approved answers.",
    authors: ["Mr. Samuel Mensah", "Dr. Kemi Adeyemi"],
    department: "Computer Science",
    faculty: "Faculty of Science",
    keywords: ["artificial intelligence", "education", "language", "student support"],
    year: 2025,
    category: "Digital Innovation",
    type: "Working Paper",
    venue: "University Research Repository",
    funding: "Department Innovation Fund",
    collaboration: "Student Affairs Division",
    documentLink: "#",
    status: "Published",
  },
  {
    id: "r-010",
    title: "Biofortified cassava adoption and household nutrition",
    abstract:
      "A multi-state household study examines adoption factors and nutritional outcomes associated with vitamin-A cassava varieties.",
    summary:
      "Access to biofortified cassava improves household nutrition, but adoption depends on trusted extension services and reliable planting material.",
    authors: ["Prof. Grace Nwosu"],
    department: "Agricultural Science",
    faculty: "Faculty of Agriculture",
    keywords: ["cassava", "nutrition", "food security", "rural livelihoods"],
    year: 2022,
    category: "Agriculture & Food",
    type: "Policy Brief",
    venue: "Agricultural Policy Review",
    funding: "HarvestPlus",
    collaboration: "Federal Ministry of Agriculture",
    documentLink: "#",
    status: "Published",
  },
  {
    id: "r-011",
    title: "Battery health prediction for tropical operating conditions",
    abstract:
      "A hybrid degradation model predicts lithium battery health under high-temperature and inconsistent charging conditions.",
    summary:
      "Better battery-health predictions can extend the useful life of solar and electric mobility systems designed for tropical climates.",
    authors: ["Engr. David Eze"],
    department: "Electrical Engineering",
    faculty: "Faculty of Technology",
    keywords: ["battery", "renewable energy", "predictive maintenance", "electric mobility"],
    year: 2024,
    category: "Energy & Environment",
    type: "Journal Article",
    venue: "Journal of Energy Storage",
    funding: "CleanTech Research Partnership",
    collaboration: "West African Battery Lab",
    documentLink: "#",
    status: "Published",
  },
  {
    id: "r-012",
    title: "Biodegradable packaging films from cassava starch",
    abstract:
      "Cassava starch films reinforced with plant fibres were characterized for strength, permeability and biodegradation.",
    summary:
      "Cassava starch can be turned into compostable food packaging, creating value for farmers while reducing single-use plastic.",
    authors: ["Prof. Tunde Adebayo", "Prof. Grace Nwosu"],
    department: "Chemistry",
    faculty: "Faculty of Science",
    keywords: ["biodegradable packaging", "cassava", "materials", "circular economy"],
    year: 2024,
    category: "Agriculture & Food",
    type: "Journal Article",
    venue: "Sustainable Materials and Technologies",
    funding: "African Materials Research Fund",
    collaboration: "PackRight Foods Ltd.",
    documentLink: "#",
    status: "Published",
  },
];

const seededInnovations: InnovationRecord[] = [
  {
    id: "i-001",
    title: "SolarBox Community Microgrid Controller",
    summary:
      "A rugged, modular controller that balances community electricity demand and makes rural solar systems cheaper to maintain.",
    linkedResearch: "r-002",
    researchers: ["Engr. David Eze", "Dr. Zainab Bello"],
    department: "Electrical Engineering",
    ipttoStatus: "Technology assessment complete",
    patentStatus: "Patent application filed",
    prototypeStage: "Field-tested prototype",
    commercializationStage: "Industry validation",
    industryApplication: "Rural clinics, schools and small-business energy clusters",
    partners: ["SunGrid Nigeria Ltd.", "Rural Electrification Agency"],
    status: "Published",
    featured: true,
  },
  {
    id: "i-002",
    title: "CropGuard Mobile Disease Scanner",
    summary:
      "An offline-capable mobile tool that identifies common cassava and maize diseases from a photograph.",
    linkedResearch: "r-003",
    researchers: ["Dr. Kemi Adeyemi", "Prof. Grace Nwosu"],
    department: "Computer Science",
    ipttoStatus: "Commercial assessment in progress",
    patentStatus: "Copyright registered",
    prototypeStage: "Beta pilot",
    commercializationStage: "Pilot deployment",
    industryApplication: "Agricultural extension and smallholder farm support",
    partners: ["Agricultural Extension Network"],
    status: "Published",
    featured: true,
  },
  {
    id: "i-003",
    title: "RePlast Catalytic Fuel Processor",
    summary:
      "A compact processing unit that converts mixed plastic waste into usable liquid fuel using a low-cost local catalyst.",
    linkedResearch: "r-005",
    researchers: ["Prof. Tunde Adebayo", "Dr. Amara Okafor"],
    department: "Chemistry",
    ipttoStatus: "IP protection approved",
    patentStatus: "Provisional patent granted",
    prototypeStage: "Laboratory prototype",
    commercializationStage: "Partner discovery",
    industryApplication: "Municipal waste recovery and industrial heating",
    partners: ["GreenCycle Industries"],
    status: "Published",
    featured: true,
  },
  {
    id: "i-004",
    title: "AquaSeed Natural Water Treatment Kit",
    summary:
      "A community-scale water clarification kit that uses safe, locally sourced plant materials.",
    linkedResearch: "r-008",
    researchers: ["Dr. Amara Okafor"],
    department: "Chemistry",
    ipttoStatus: "Technology disclosure received",
    patentStatus: "Prior-art review",
    prototypeStage: "Proof of concept",
    commercializationStage: "Pre-commercial",
    industryApplication: "Household and emergency community water treatment",
    partners: ["Rural Water Agency"],
    status: "Published",
  },
];

const lecturers: Lecturer[] = [
  { id: "l1", name: "Dr. Amara Okafor", title: "Senior Lecturer", department: "Chemistry", initials: "AO", interests: ["Medicinal chemistry", "Water treatment", "Natural products"], email: "a.okafor@nexus.edu" },
  { id: "l2", name: "Prof. Tunde Adebayo", title: "Professor", department: "Chemistry", initials: "TA", interests: ["Catalysis", "Sustainable materials", "Circular economy"], email: "t.adebayo@nexus.edu" },
  { id: "l3", name: "Dr. Kemi Adeyemi", title: "Associate Professor", department: "Computer Science", initials: "KA", interests: ["Artificial intelligence", "Computer vision", "Digital trust"], email: "k.adeyemi@nexus.edu" },
  { id: "l4", name: "Prof. Grace Nwosu", title: "Professor", department: "Agricultural Science", initials: "GN", interests: ["Food security", "Crop systems", "Rural livelihoods"], email: "g.nwosu@nexus.edu" },
  { id: "l5", name: "Engr. David Eze", title: "Senior Lecturer", department: "Electrical Engineering", initials: "DE", interests: ["Renewable energy", "Battery systems", "Microgrids"], email: "d.eze@nexus.edu" },
  { id: "l6", name: "Dr. Zainab Bello", title: "Lecturer", department: "Electrical Engineering", initials: "ZB", interests: ["Embedded systems", "Smart agriculture", "IoT"], email: "z.bello@nexus.edu" },
];

const defaultPendingResearch: ResearchWork[] = [
  {
    id: "pending-demo",
    title: "Community air-quality monitoring with low-cost sensors",
    abstract: "A network of calibrated low-cost sensors is proposed for neighbourhood-level air-quality monitoring.",
    summary: "Affordable sensors could help communities and policymakers identify local pollution hotspots.",
    authors: ["Dr. Zainab Bello"],
    department: "Electrical Engineering",
    faculty: "Faculty of Technology",
    keywords: ["air quality", "sensors", "public health"],
    year: 2026,
    category: "Energy & Environment",
    type: "Working Paper",
    venue: "University Research Repository",
    funding: "University Research Grant",
    collaboration: "State Environmental Agency",
    status: "Pending",
  },
];

const navItems: { id: View; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "research", label: "Explore research" },
  { id: "innovations", label: "Innovations" },
  { id: "people", label: "Researchers" },
  { id: "dashboard", label: "Impact" },
];

function Icon({ children }: { children: string }) {
  return <span className="icon" aria-hidden="true">{children}</span>;
}

function AppLogo() {
  return (
    <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Nexus home">
      <span className="brand-mark"><span>N</span></span>
      <span><b>NEXUS</b><small>Research & Innovation</small></span>
    </button>
  );
}

export default function Home() {
  const [view, setView] = useState<View>("home");
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All departments");
  const [year, setYear] = useState("All years");
  const [category, setCategory] = useState("All categories");
  const [type, setType] = useState("All types");
  const [selectedResearch, setSelectedResearch] = useState<ResearchWork | null>(null);
  const [selectedInnovation, setSelectedInnovation] = useState<InnovationRecord | null>(null);
  const [role, setRole] = useState("Lecturer");
  const [pendingResearch, setPendingResearch] = useState<ResearchWork[]>(defaultPendingResearch);
  const [approvedResearch, setApprovedResearch] = useState<ResearchWork[]>([]);
  const [pendingInnovations, setPendingInnovations] = useState<InnovationRecord[]>([]);
  const [approvedInnovations, setApprovedInnovations] = useState<InnovationRecord[]>([]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("nexus-demo-state");
      if (stored) {
        const state = JSON.parse(stored);
        setPendingResearch(state.pendingResearch ?? defaultPendingResearch);
        setApprovedResearch(state.approvedResearch ?? []);
        setPendingInnovations(state.pendingInnovations ?? []);
        setApprovedInnovations(state.approvedInnovations ?? []);
      }
    } catch {
      // The demo remains usable with its seeded data if browser storage is unavailable.
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("nexus-demo-state", JSON.stringify({
      pendingResearch,
      approvedResearch,
      pendingInnovations,
      approvedInnovations,
    }));
  }, [pendingResearch, approvedResearch, pendingInnovations, approvedInnovations]);

  const allResearch = [...seededResearch, ...approvedResearch];
  const allInnovations = [...seededInnovations, ...approvedInnovations];
  const categories = [...new Set(allResearch.map((item) => item.category))];
  const types = [...new Set(allResearch.map((item) => item.type))];
  const years = [...new Set(allResearch.map((item) => item.year))].sort((a, b) => b - a);

  const filteredResearch = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return allResearch.filter((item) => {
      const searchable = [item.title, item.summary, item.abstract, item.department, ...item.authors, ...item.keywords].join(" ").toLowerCase();
      return (!needle || searchable.includes(needle))
        && (department === "All departments" || item.department === department)
        && (year === "All years" || item.year === Number(year))
        && (category === "All categories" || item.category === category)
        && (type === "All types" || item.type === type);
    });
  }, [allResearch, query, department, year, category, type]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const navigate = (next: View) => {
    setSelectedResearch(null);
    setSelectedInnovation(null);
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const explore = (term = query) => {
    setQuery(term);
    navigate("research");
  };

  const openResearch = (item: ResearchWork) => {
    setSelectedResearch(item);
    setView("research");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openInnovation = (item: InnovationRecord) => {
    setSelectedInnovation(item);
    setView("innovations");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitResearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const titleValue = String(form.get("title") || "");
    const summaryValue = String(form.get("summary") || "");
    const deptValue = String(form.get("department") || departments[0]);
    const keywords = String(form.get("keywords") || "").split(",").map((item) => item.trim()).filter(Boolean);
    const newItem: ResearchWork = {
      id: `r-local-${Date.now()}`,
      title: titleValue,
      abstract: String(form.get("abstract") || summaryValue),
      summary: summaryValue,
      authors: ["Dr. Zainab Bello"],
      department: deptValue,
      faculty: deptValue === "Agricultural Science" ? "Faculty of Agriculture" : deptValue === "Electrical Engineering" ? "Faculty of Technology" : "Faculty of Science",
      keywords,
      year: Number(form.get("year")) || 2026,
      category: String(form.get("category") || "Digital Innovation"),
      type: String(form.get("type") || "Journal Article"),
      venue: String(form.get("venue") || "University Research Repository"),
      funding: String(form.get("funding") || "Not specified"),
      collaboration: String(form.get("collaboration") || "None declared"),
      status: "Pending",
    };
    setPendingResearch((items) => [newItem, ...items]);
    event.currentTarget.reset();
    showToast("Research submitted for departmental review");
  };

  const submitInnovation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const newItem: InnovationRecord = {
      id: `i-local-${Date.now()}`,
      title: String(form.get("title") || ""),
      summary: String(form.get("summary") || ""),
      linkedResearch: String(form.get("linkedResearch") || "r-001"),
      researchers: ["Dr. Zainab Bello"],
      department: String(form.get("department") || departments[0]),
      ipttoStatus: "Technology disclosure received",
      patentStatus: String(form.get("patentStatus") || "Prior-art review"),
      prototypeStage: String(form.get("prototypeStage") || "Concept"),
      commercializationStage: String(form.get("commercializationStage") || "Pre-commercial"),
      industryApplication: String(form.get("industryApplication") || ""),
      partners: String(form.get("partners") || "").split(",").map((item) => item.trim()).filter(Boolean),
      status: "Pending",
    };
    setPendingInnovations((items) => [newItem, ...items]);
    event.currentTarget.reset();
    showToast("Innovation disclosure submitted to the approval queue");
  };

  const approveResearch = (item: ResearchWork) => {
    setPendingResearch((items) => items.filter((candidate) => candidate.id !== item.id));
    setApprovedResearch((items) => [{ ...item, status: "Published" }, ...items]);
    showToast("Research approved and published");
  };

  const approveInnovation = (item: InnovationRecord) => {
    setPendingInnovations((items) => items.filter((candidate) => candidate.id !== item.id));
    setApprovedInnovations((items) => [{ ...item, status: "Published" }, ...items]);
    showToast("Innovation approved and published");
  };

  const exportCsv = () => {
    const header = ["Title", "Authors", "Department", "Year", "Category", "Type", "Venue"];
    const rows = filteredResearch.map((item) => [
      item.title, item.authors.join("; "), item.department, String(item.year), item.category, item.type, item.venue,
    ]);
    const csv = [header, ...rows].map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "nexus-research-report.csv";
    link.click();
    URL.revokeObjectURL(url);
    showToast("Research report downloaded");
  };

  const resetDemo = () => {
    setPendingResearch(defaultPendingResearch);
    setApprovedResearch([]);
    setPendingInnovations([]);
    setApprovedInnovations([]);
    showToast("Demo data restored");
  };

  return (
    <div className="app-shell">
      {toast && <div className="toast"><span>✓</span>{toast}</div>}
      <header className="site-header">
        <div className="nav-shell">
          <AppLogo />
          <nav aria-label="Main navigation">
            {navItems.map((item) => (
              <button key={item.id} className={view === item.id ? "active" : ""} onClick={() => navigate(item.id)}>{item.label}</button>
            ))}
          </nav>
          <button className="workspace-button" onClick={() => navigate("workspace")}><Icon>↗</Icon> Workspace</button>
        </div>
      </header>

      <main>
        {view === "home" && (
          <>
            <section className="hero">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="hero-content">
                <div className="eyebrow light"><span /> University knowledge, connected</div>
                <h1>Research that moves<br /><em>society forward.</em></h1>
                <p>Discover the people, ideas and inventions shaping a better future—across every department of our university.</p>
                <form className="hero-search" onSubmit={(event) => { event.preventDefault(); explore(); }}>
                  <span className="search-symbol">⌕</span>
                  <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search research, people, topics or keywords…" aria-label="Search research" />
                  <button type="submit">Explore research <span>→</span></button>
                </form>
                <div className="quick-search"><span>Popular:</span>
                  {["Renewable energy", "Food security", "Artificial intelligence", "Malaria"].map((item) => <button key={item} onClick={() => explore(item)}>{item}</button>)}
                </div>
              </div>
              <aside className="impact-card">
                <div className="impact-top"><span>Research impact</span><b>2025/26</b></div>
                <strong>{allResearch.length + 180}<sup>+</sup></strong>
                <p>Published research outputs</p>
                <div className="mini-bars" aria-label="Research output trend">
                  {[35, 48, 42, 63, 58, 78, 66, 92].map((height, index) => <i key={index} style={{ height: `${height}%` }} className={index === 7 ? "hot" : ""} />)}
                </div>
                <div className="impact-foot"><span><b>↑ 18%</b> from last session</span><span>8 years</span></div>
              </aside>
            </section>

            <section className="metrics strip">
              <div><Icon>▤</Icon><span><strong>{allResearch.length + 180}</strong><small>Research outputs</small></span></div>
              <div><Icon>♙</Icon><span><strong>{lecturers.length + 76}</strong><small>Active researchers</small></span></div>
              <div><Icon>◆</Icon><span><strong>{allInnovations.length + 20}</strong><small>Innovations disclosed</small></span></div>
              <div><Icon>◎</Icon><span><strong>14</strong><small>Patents filed</small></span></div>
              <div><Icon>⌂</Icon><span><strong>4</strong><small>Departments</small></span></div>
            </section>

            <section className="section-shell featured-section">
              <div className="section-heading">
                <div><div className="eyebrow"><span /> Featured work</div><h2>Ideas worth discovering</h2><p>A selection of research creating measurable impact in our communities and industries.</p></div>
                <button className="text-link" onClick={() => navigate("research")}>View all research <span>→</span></button>
              </div>
              <div className="featured-grid">
                {allResearch.filter((item) => item.featured).slice(0, 3).map((item, index) => (
                  <article className={`research-card tone-${index + 1}`} key={item.id} onClick={() => openResearch(item)}>
                    <div className="card-visual">
                      <span className="category-pill">{item.category}</span>
                      <div className="visual-motif"><span>{index === 0 ? "C₁₇" : index === 1 ? "☀" : "AI"}</span><i /></div>
                      <button aria-label={`Open ${item.title}`}>↗</button>
                    </div>
                    <div className="card-body">
                      <div className="card-meta"><span>{item.type}</span><i />{item.year}</div>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                      <div className="author-row">
                        <span className="avatar">{item.authors[0].split(" ").slice(-1)[0].slice(0, 2).toUpperCase()}</span>
                        <span><b>{item.authors[0]}</b><small>{item.department}</small></span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="innovation-band">
              <div className="section-shell innovation-inner">
                <div className="innovation-copy">
                  <div className="eyebrow light"><span /> From insight to impact</div>
                  <h2>Innovation lives here.</h2>
                  <p>Explore inventions, patents and prototypes moving from university laboratories into the real world.</p>
                  <button className="light-button" onClick={() => navigate("innovations")}>Explore innovation portfolio <span>→</span></button>
                </div>
                <div className="innovation-stack">
                  {allInnovations.filter((item) => item.featured).slice(0, 2).map((item, index) => (
                    <button key={item.id} className="innovation-feature" onClick={() => openInnovation(item)}>
                      <span className={`innovation-number n-${index}`}>0{index + 1}</span>
                      <span><small>{item.prototypeStage}</small><b>{item.title}</b><em>{item.department}</em></span>
                      <i>→</i>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="section-shell department-section">
              <div className="section-heading compact">
                <div><div className="eyebrow"><span /> Explore by discipline</div><h2>Research across the university</h2></div>
              </div>
              <div className="department-grid">
                {departments.map((item, index) => {
                  const count = allResearch.filter((work) => work.department === item).length;
                  return <button key={item} onClick={() => { setDepartment(item); navigate("research"); }}>
                    <span className={`dept-icon d-${index}`}>{["⚗", "⌘", "♧", "ϟ"][index]}</span>
                    <span><b>{item}</b><small>{count + 20} research outputs</small></span><i>→</i>
                  </button>;
                })}
              </div>
            </section>

            <section className="closing-quote">
              <span className="quote-mark">“</span>
              <blockquote>One platform for discovering university research, tracking innovation, and showing society what the institution is contributing.</blockquote>
              <p>Knowledge preserved. Impact made visible.</p>
            </section>
          </>
        )}

        {view === "research" && !selectedResearch && (
          <section className="page-shell">
            <div className="page-intro split">
              <div><div className="eyebrow"><span /> Research repository</div><h1>Explore our research</h1><p>Search across disciplines, people and ideas shaping our world.</p></div>
              <button className="outline-button" onClick={exportCsv}>↓ Export current report</button>
            </div>
            <div className="discovery-panel">
              <div className="large-search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search titles, authors, keywords or topics…" /></div>
              <div className="filters">
                <label>Department<select value={department} onChange={(event) => setDepartment(event.target.value)}><option>All departments</option>{departments.map((item) => <option key={item}>{item}</option>)}</select></label>
                <label>Year<select value={year} onChange={(event) => setYear(event.target.value)}><option>All years</option>{years.map((item) => <option key={item}>{item}</option>)}</select></label>
                <label>Research area<select value={category} onChange={(event) => setCategory(event.target.value)}><option>All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
                <label>Publication type<select value={type} onChange={(event) => setType(event.target.value)}><option>All types</option>{types.map((item) => <option key={item}>{item}</option>)}</select></label>
              </div>
            </div>
            <div className="results-head"><b>{filteredResearch.length} research outputs</b><button onClick={() => { setQuery(""); setDepartment("All departments"); setYear("All years"); setCategory("All categories"); setType("All types"); }}>Clear filters</button></div>
            {filteredResearch.length ? (
              <div className="results-list">
                {filteredResearch.map((item) => (
                  <article key={item.id} className="result-card" onClick={() => openResearch(item)}>
                    <div className="result-year"><b>{item.year}</b><span>{item.type}</span></div>
                    <div className="result-main"><div className="result-tags"><span>{item.category}</span><small>{item.department}</small></div><h2>{item.title}</h2><p>{item.summary}</p><div className="keyword-row">{item.keywords.slice(0, 4).map((keyword) => <span key={keyword}>{keyword}</span>)}</div><div className="result-author">{item.authors.join(" · ")}</div></div>
                    <button className="round-arrow" aria-label={`Open ${item.title}`}>→</button>
                  </article>
                ))}
              </div>
            ) : <div className="empty-state"><span>⌕</span><h2>No matching research found</h2><p>Try a broader keyword or clear one of the filters.</p><button onClick={() => { setQuery(""); setDepartment("All departments"); setYear("All years"); setCategory("All categories"); setType("All types"); }}>Reset search</button></div>}
          </section>
        )}

        {view === "research" && selectedResearch && (
          <section className="detail-page">
            <div className="detail-hero">
              <div className="page-shell">
                <button className="back-button" onClick={() => setSelectedResearch(null)}>← Back to research</button>
                <div className="detail-kicker"><span>{selectedResearch.category}</span><i />{selectedResearch.type}<i />{selectedResearch.year}</div>
                <h1>{selectedResearch.title}</h1>
                <p className="detail-authors">{selectedResearch.authors.join(" · ")} <span>— {selectedResearch.department}</span></p>
              </div>
            </div>
            <div className="page-shell detail-layout">
              <article className="detail-content">
                <section className="plain-summary"><div className="summary-label"><span>✦</span>Plain-language summary <small>AI-ready</small></div><p>{selectedResearch.summary}</p></section>
                <section><h2>Abstract</h2><p>{selectedResearch.abstract}</p></section>
                <section><h2>Research keywords</h2><div className="keyword-row large">{selectedResearch.keywords.map((item) => <span key={item}>{item}</span>)}</div></section>
                {allInnovations.filter((item) => item.linkedResearch === selectedResearch.id).map((item) => <button key={item.id} className="linked-innovation" onClick={() => openInnovation(item)}><span>◆</span><span><small>Linked IPTTO innovation</small><b>{item.title}</b><em>{item.patentStatus} · {item.prototypeStage}</em></span><i>→</i></button>)}
              </article>
              <aside className="detail-aside">
                <button className="primary-action" onClick={() => showToast("Document preview opened for the demo")}>↓ View publication</button>
                <button className="secondary-action" onClick={() => { navigator.clipboard?.writeText(`${selectedResearch.authors.join(", ")} (${selectedResearch.year}). ${selectedResearch.title}. ${selectedResearch.venue}.`); showToast("Citation copied to clipboard"); }}>▣ Copy citation</button>
                <div className="metadata-card">
                  <h3>Research details</h3>
                  <dl><div><dt>Publication venue</dt><dd>{selectedResearch.venue}</dd></div><div><dt>Faculty</dt><dd>{selectedResearch.faculty}</dd></div><div><dt>Funding</dt><dd>{selectedResearch.funding}</dd></div><div><dt>Collaboration</dt><dd>{selectedResearch.collaboration}</dd></div><div><dt>Repository ID</dt><dd>{selectedResearch.id.toUpperCase()}</dd></div></dl>
                </div>
              </aside>
            </div>
          </section>
        )}

        {view === "innovations" && !selectedInnovation && (
          <section className="page-shell">
            <div className="page-intro"><div className="eyebrow"><span /> IPTTO portfolio</div><h1>Ideas becoming impact</h1><p>Patents, prototypes and university technologies with the potential to transform industries and communities.</p></div>
            <div className="innovation-metrics">
              <div><small>Total disclosures</small><b>{allInnovations.length + 20}</b><span>↑ 5 this year</span></div>
              <div><small>Patent applications</small><b>14</b><span>6 granted</span></div>
              <div><small>Active prototypes</small><b>9</b><span>4 field-tested</span></div>
              <div><small>Industry partnerships</small><b>11</b><span>Across 6 sectors</span></div>
            </div>
            <div className="portfolio-grid">
              {allInnovations.map((item, index) => (
                <article key={item.id} className="portfolio-card" onClick={() => openInnovation(item)}>
                  <div className={`portfolio-top p-${index % 4}`}><span>{["ϟ", "AI", "♻", "≋"][index % 4]}</span><small>{item.department}</small></div>
                  <div className="portfolio-body"><span className="status-pill">{item.patentStatus}</span><h2>{item.title}</h2><p>{item.summary}</p><div className="stage-line"><span><small>Prototype</small><b>{item.prototypeStage}</b></span><span><small>Commercialization</small><b>{item.commercializationStage}</b></span></div><button>View innovation record <span>→</span></button></div>
                </article>
              ))}
            </div>
          </section>
        )}

        {view === "innovations" && selectedInnovation && (
          <section className="detail-page innovation-detail">
            <div className="detail-hero">
              <div className="page-shell"><button className="back-button" onClick={() => setSelectedInnovation(null)}>← Back to innovation portfolio</button><div className="detail-kicker"><span>IPTTO innovation</span><i />{selectedInnovation.department}</div><h1>{selectedInnovation.title}</h1><p className="detail-authors">{selectedInnovation.researchers.join(" · ")}</p></div>
            </div>
            <div className="page-shell detail-layout">
              <article className="detail-content">
                <section className="plain-summary innovation-summary"><div className="summary-label"><span>◆</span>Innovation overview</div><p>{selectedInnovation.summary}</p></section>
                <section><h2>Potential industry application</h2><p>{selectedInnovation.industryApplication}</p></section>
                <section><h2>Technology journey</h2><div className="journey"><div className="done"><span>1</span><b>Disclosure</b><small>Received</small></div><div className="done"><span>2</span><b>Assessment</b><small>{selectedInnovation.ipttoStatus}</small></div><div className="current"><span>3</span><b>Prototype</b><small>{selectedInnovation.prototypeStage}</small></div><div><span>4</span><b>Market</b><small>{selectedInnovation.commercializationStage}</small></div></div></section>
                <section><h2>Industry partners</h2><div className="partner-row">{selectedInnovation.partners.map((item) => <span key={item}>{item}</span>)}</div></section>
              </article>
              <aside className="detail-aside"><button className="primary-action" onClick={() => showToast("Interest registered with IPTTO")}>Register partnership interest</button><div className="metadata-card"><h3>IP & technology status</h3><dl><div><dt>Patent status</dt><dd>{selectedInnovation.patentStatus}</dd></div><div><dt>IPTTO status</dt><dd>{selectedInnovation.ipttoStatus}</dd></div><div><dt>Prototype stage</dt><dd>{selectedInnovation.prototypeStage}</dd></div><div><dt>Commercialization</dt><dd>{selectedInnovation.commercializationStage}</dd></div></dl></div><button className="linked-paper" onClick={() => { const work = allResearch.find((item) => item.id === selectedInnovation.linkedResearch); if (work) openResearch(work); }}><small>View linked research</small><b>{allResearch.find((item) => item.id === selectedInnovation.linkedResearch)?.title}</b><span>→</span></button></aside>
            </div>
          </section>
        )}

        {view === "people" && (
          <section className="page-shell">
            <div className="page-intro"><div className="eyebrow"><span /> Our researchers</div><h1>Meet the minds behind the work</h1><p>Connect with lecturers and researchers advancing knowledge across the university.</p></div>
            <div className="people-grid">
              {lecturers.map((person, index) => {
                const works = allResearch.filter((item) => item.authors.includes(person.name));
                return <article className="person-card" key={person.id}><div className={`person-head person-${index}`}><span>{person.initials}</span><small>{person.department}</small></div><div className="person-body"><h2>{person.name}</h2><p>{person.title}</p><div className="interest-list">{person.interests.map((item) => <span key={item}>{item}</span>)}</div><div className="person-stats"><span><b>{works.length + 8}</b><small>Outputs</small></span><span><b>{allInnovations.filter((item) => item.researchers.includes(person.name)).length}</b><small>Innovations</small></span></div><button onClick={() => { setQuery(person.name); navigate("research"); }}>View research profile <span>→</span></button></div></article>;
              })}
            </div>
          </section>
        )}

        {view === "dashboard" && (
          <section className="page-shell dashboard-page">
            <div className="page-intro split"><div><div className="eyebrow"><span /> Institutional impact</div><h1>Research intelligence</h1><p>A clear picture of the university&apos;s research output, strengths and innovation pipeline.</p></div><button className="outline-button" onClick={exportCsv}>↓ Download annual report</button></div>
            <div className="dashboard-kpis">
              <div><span className="kpi-icon">▤</span><small>Research outputs</small><b>{allResearch.length + 180}</b><em>↑ 18% year on year</em></div>
              <div><span className="kpi-icon">◆</span><small>Innovations disclosed</small><b>{allInnovations.length + 20}</b><em>↑ 5 this session</em></div>
              <div><span className="kpi-icon">◎</span><small>Patent activity</small><b>14</b><em>6 patents granted</em></div>
              <div><span className="kpi-icon">∞</span><small>Collaborations</small><b>31</b><em>11 industry partners</em></div>
            </div>
            <div className="dashboard-grid">
              <section className="chart-card wide"><div className="chart-title"><span><b>Research output over time</b><small>Published works by academic year</small></span><em>2019–2026</em></div><div className="bar-chart">{[42, 49, 58, 66, 82, 96, 118, 141].map((value, index) => <div key={index}><span style={{ height: `${value / 1.5}px` }}><i>{value}</i></span><small>{2019 + index}</small></div>)}</div></section>
              <section className="chart-card"><div className="chart-title"><span><b>Output by department</b><small>Current repository distribution</small></span></div><div className="horizontal-bars">{departments.map((item, index) => { const value = allResearch.filter((work) => work.department === item).length + [28, 25, 18, 22][index]; return <div key={item}><p><span>{item}</span><b>{value}</b></p><i><span style={{ width: `${value * 2.5}%` }} /></i></div>; })}</div></section>
              <section className="chart-card"><div className="chart-title"><span><b>Innovation pipeline</b><small>IPTTO portfolio by stage</small></span></div><div className="pipeline-chart"><div><i style={{ width: "88%" }} /><span><b>24</b>Disclosures</span></div><div><i style={{ width: "68%" }} /><span><b>18</b>Assessment</span></div><div><i style={{ width: "46%" }} /><span><b>9</b>Prototypes</span></div><div><i style={{ width: "30%" }} /><span><b>5</b>Commercial</span></div></div></section>
              <section className="chart-card wide"><div className="chart-title"><span><b>Leading research areas</b><small>Topics with the highest activity</small></span></div><div className="topic-cloud">{categories.map((item, index) => <span key={item} className={`topic-${index}`}><b>{allResearch.filter((work) => work.category === item).length + 12}</b>{item}</span>)}</div></section>
            </div>
          </section>
        )}

        {view === "workspace" && (
          <section className="workspace-page">
            <div className="workspace-sidebar">
              <AppLogo />
              <div className="role-card"><small>Demo role</small><select value={role} onChange={(event) => setRole(event.target.value)}><option>Lecturer</option><option>Department Admin</option><option>IPTTO Officer</option></select><p>Switch roles to demonstrate the full workflow.</p></div>
              <nav><button className="active"><span>⌂</span>Workspace</button><button onClick={() => navigate("research")}><span>▤</span>Public repository</button><button onClick={() => navigate("dashboard")}><span>▥</span>Impact dashboard</button></nav>
              <button className="exit-workspace" onClick={() => navigate("home")}>← Return to public site</button>
            </div>
            <div className="workspace-main">
              <div className="workspace-head"><div><small>{role} workspace</small><h1>{role === "Department Admin" ? "Review & publish" : role === "IPTTO Officer" ? "Disclose an innovation" : "Share your research"}</h1></div><div className="user-chip"><span>{role === "Lecturer" ? "ZB" : role === "IPTTO Officer" ? "IP" : "DA"}</span><b>{role}</b></div></div>
              {role === "Lecturer" && (
                <div className="workspace-columns">
                  <form className="submission-form" onSubmit={submitResearch}><div className="form-heading"><span>01</span><div><h2>New research submission</h2><p>Complete the essential details for departmental review.</p></div></div>
                    <label className="full">Research title<input name="title" required placeholder="Enter the complete title of your work" /></label>
                    <label className="full">Plain-language summary<textarea name="summary" required placeholder="Explain the problem, approach and potential impact in simple language…" /></label>
                    <label className="full">Abstract<textarea name="abstract" required placeholder="Paste the publication abstract…" /></label>
                    <label>Department<select name="department">{departments.map((item) => <option key={item}>{item}</option>)}</select></label>
                    <label>Publication year<input name="year" type="number" defaultValue={2026} min={1990} max={2030} /></label>
                    <label>Research area<select name="category">{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
                    <label>Publication type<select name="type">{types.map((item) => <option key={item}>{item}</option>)}</select></label>
                    <label>Journal or conference<input name="venue" placeholder="Publication venue" /></label>
                    <label>Funding source<input name="funding" placeholder="Grant or funder" /></label>
                    <label className="full">Keywords<input name="keywords" required placeholder="e.g. renewable energy, solar, microgrid" /></label>
                    <label className="full">Collaborators<input name="collaboration" placeholder="Institutions or industry partners" /></label>
                    <div className="form-actions"><span>Submissions are saved in this browser for the demo.</span><button type="submit">Submit for review <span>→</span></button></div>
                  </form>
                  <aside className="submission-guide"><span>✦</span><h3>Make your work discoverable</h3><p>Use a clear summary and specific keywords so students, funders and industry partners can find it.</p><ul><li>State the real-world problem</li><li>Explain the key finding</li><li>Describe the potential impact</li></ul></aside>
                </div>
              )}
              {role === "IPTTO Officer" && (
                <div className="workspace-columns">
                  <form className="submission-form" onSubmit={submitInnovation}><div className="form-heading"><span>IP</span><div><h2>New innovation disclosure</h2><p>Record a technology, prototype or commercialization opportunity.</p></div></div>
                    <label className="full">Innovation title<input name="title" required placeholder="Name the technology or invention" /></label>
                    <label className="full">Innovation summary<textarea name="summary" required placeholder="What is it, who does it help, and what makes it useful?" /></label>
                    <label>Linked research<select name="linkedResearch">{allResearch.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
                    <label>Department<select name="department">{departments.map((item) => <option key={item}>{item}</option>)}</select></label>
                    <label>Patent status<select name="patentStatus"><option>Prior-art review</option><option>Patent application filed</option><option>Provisional patent granted</option><option>Copyright registered</option></select></label>
                    <label>Prototype stage<select name="prototypeStage"><option>Concept</option><option>Proof of concept</option><option>Laboratory prototype</option><option>Field-tested prototype</option></select></label>
                    <label className="full">Industry application<input name="industryApplication" required placeholder="Where and how could this technology be used?" /></label>
                    <label>Commercialization stage<select name="commercializationStage"><option>Pre-commercial</option><option>Partner discovery</option><option>Industry validation</option><option>Pilot deployment</option></select></label>
                    <label>Industry partners<input name="partners" placeholder="Separate partners with commas" /></label>
                    <div className="form-actions"><span>Records require approval before public display.</span><button type="submit">Submit disclosure <span>→</span></button></div>
                  </form>
                  <aside className="submission-guide ip-guide"><span>◆</span><h3>Protect before publishing</h3><p>IPTTO can assess novelty, market potential and the right protection route before a record becomes public.</p><ul><li>Link the underlying research</li><li>Document prototype evidence</li><li>Identify potential partners</li></ul></aside>
                </div>
              )}
              {role === "Department Admin" && (
                <div className="review-workspace">
                  <div className="review-summary"><div><span>⌛</span><b>{pendingResearch.length + pendingInnovations.length}</b><small>Awaiting review</small></div><div><span>✓</span><b>{allResearch.length}</b><small>Published research</small></div><div><span>◆</span><b>{allInnovations.length}</b><small>Public innovations</small></div><button onClick={resetDemo}>Reset demo data</button></div>
                  <div className="queue-head"><div><h2>Approval queue</h2><p>Review submissions before they become publicly discoverable.</p></div><span>{pendingResearch.length + pendingInnovations.length} pending</span></div>
                  <div className="review-list">
                    {[...pendingResearch.map((item) => ({ kind: "Research" as const, item })), ...pendingInnovations.map((item) => ({ kind: "Innovation" as const, item }))].map((entry) => (
                      <article key={entry.item.id}><div className="review-type"><span>{entry.kind === "Research" ? "▤" : "◆"}</span><small>{entry.kind}</small></div><div className="review-info"><div><span className="pending-pill">Pending review</span><small>{entry.item.department}</small></div><h3>{entry.item.title}</h3><p>{entry.item.summary}</p><span>Submitted by {entry.kind === "Research" ? entry.item.authors.join(", ") : entry.item.researchers.join(", ")}</span></div><div className="review-actions"><button className="reject" onClick={() => { if (entry.kind === "Research") setPendingResearch((items) => items.filter((item) => item.id !== entry.item.id)); else setPendingInnovations((items) => items.filter((item) => item.id !== entry.item.id)); showToast("Submission rejected"); }}>Reject</button><button className="approve" onClick={() => entry.kind === "Research" ? approveResearch(entry.item) : approveInnovation(entry.item)}>Approve & publish</button></div></article>
                    ))}
                    {pendingResearch.length + pendingInnovations.length === 0 && <div className="empty-state small"><span>✓</span><h2>Queue cleared</h2><p>There are no submissions awaiting review.</p></div>}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {view !== "workspace" && (
        <footer>
          <div className="footer-top"><AppLogo /><p>Connecting university knowledge with the people and partners who can turn it into progress.</p><button onClick={() => navigate("workspace")}>Submit research <span>→</span></button></div>
          <div className="footer-bottom"><span>© 2026 Nexus University Research Repository</span><span>Powered by the Office of Research & IPTTO</span></div>
        </footer>
      )}
    </div>
  );
}
