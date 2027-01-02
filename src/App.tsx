import React, { useEffect, useRef, useState } from "react";
import "./styles.css";

const BASE_URL = "/tiana-schwarz-portfolio";
const assetPath = (path: string) => BASE_URL + path;

// Opt-in preview; the existing portrait stays the default on the public portfolio.
function Portrait() {
  const preview = new URLSearchParams(window.location.search).get("portrait") === "preview";
  return <div className="moon-frame">{preview ? <span className="portrait-preview-crop"><img src={assetPath("/images/ti-portrait-preview.jpg")} alt="Tiana Schwarz"/></span> : <img src={assetPath("/images/ti-portrait.webp")} alt="Tiana Schwarz"/>}</div>;
}


type BrandMark = {initials:string;file?:string;tone?:"app"|"black"|"dog"|"light"};

type Project = {
  number: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  details?: string[];
  stack: string[];
  images: string[];
  live?: string;
  github?: string;
  planned?: boolean;
  featured?: boolean;
  sortDate?: string;
  dateLabel?: string;
  field?: string;
  mark?: BrandMark;
  screenshot?: boolean;
  inspiration?: { label: string; url: string; context: string };
};

type Resume = {
  preview?: string;
  number: string;
  title: string;
  label: string;
  description: string;
  file: string;
};

type TimelineItem = {
  id: string;
  date: string;
  sortDate: string;
  earlier?: boolean;
  organization: string;
  title: string;
  location?: string;
  summary: string;
  details?: string[];
  links?: { label: string; url: string }[];
  tags: string[];
  type: "work" | "research" | "certification" | "education";
};

/* =========================================================
   PROJECTS
========================================================= */

const projects: Project[] = [
  {
    number: "01",
    featured: true, sortDate: "2025-10-19", dateLabel: "Oct 2025 · initial development", field: "Competition & operations", mark: {file:"scc-icon.png",initials:"SCC",tone:"black"},
    category: "COMPETITION OPERATIONS",
    title: "Battle of Brawn",
    subtitle: "Competition Operations System",
    description:
      "Competition operations platform developed for a 300+ competitor climbing event.",
    details: [
      "Implemented IFSC-style finals scoring, ranking, and tie-break logic, with projector-safe standings and a drift-resistant competition timer.",
      "Processed Google Forms/Sheets qualifier data with Python to validate entries, calculate category rankings, and publish results.",
      "Integrated CSV raffle workflows, PowerShell drawer reconciliation, and staff SOPs into a centralized React/TypeScript interface."
    ],
    stack: ["React", "TypeScript", "PowerShell", "Python", "GitHub Pages"],
    images: [
      assetPath("/images/brawn-preview1.png"),
      assetPath("/images/brawn-preview2.png"),
      assetPath("/images/brawn-preview3.png"),
      assetPath("/images/brawn-preview4.png"),
    ],
    live: "https://track001.github.io/Battle-of-Brawn-2025-Competition-System/",
    github:
      "https://github.com/track001/Battle-of-Brawn-2025-Competition-System",
  },
  {
    number: "02",
    sortDate: "2026-09-11", dateLabel: "Sep 2026 · repository created", field: "Software & web", mark: {initials:"BW"},
    category: "DIGITAL ARCHIVE",
    title: "Bubby's Wayback Machine",
    subtitle: "GameRant Article Archive",
    description:
      "Searchable archival application preserving 282 published GameRant articles.",
    details: [
      "Separated the React frontend from persistent HTML snapshots in Cloudflare R2 object storage to decouple presentation from archival data.",
      "Implemented URL normalization and deterministic original-URL-to-filename mapping for reliable retrieval of preserved articles.",
      "Built metadata search, filters, HTML downloads, and print-ready exports; configured cross-origin read access without embedding storage write credentials."
    ],
    stack: [
      "React",
      "JavaScript",
      "Cloudflare R2",
      "GitHub Pages",
      "HTML",
      "CSS",
    ],
    images: [
      assetPath("/images/bubby-wayback-preview1.png"),
      assetPath("/images/bubby-wayback-preview2.png"),
      assetPath("/images/bubby-wayback-preview3.png"),
      assetPath("/images/bubby-wayback-preview4.png"),
    ],
    live: "https://track001.github.io/Bubbys-Wayback-Machine/",
    github: "https://github.com/track001/Bubbys-Wayback-Machine",
  },
  {
    number: "03",
    sortDate: "2022-05-02", dateLabel: "May 2022 · research feature", field: "Embedded systems & research", mark: {initials:"AR"},
    category: "EMBEDDED SYSTEMS / SPACE RESEARCH",
    title: "A.R.E.S.",
    subtitle: "Off-Planet IMU Wearable Research",
    description:
      "Undergraduate embedded-systems research evaluating wearable inertial sensing for astronaut motion and off-planet loading.",
    details: [
      "Led a three-person research team developing an Arduino-based multi-IMU prototype to capture acceleration and angular velocity.",
      "Integrated I2C/SPI sensor communications and onboard microSD data logging; processed measurements in MATLAB for kinematic analysis.",
      "Co-authored and presented the research at the 2022 Colorado Space Grant Consortium symposium, earning Best Design."
    ],
    stack: [
      "Arduino",
      "C++",
      "MATLAB",
      "IMU Sensors",
      "I2C",
      "Embedded Systems",
    ],

    images: [
      assetPath("/images/ares-preview1.png"),
      assetPath("/images/csogc-present.jpeg"),
      assetPath("/images/ares-preview3.png"),
    ],
  },
 
{
  number: "04",
    sortDate: "2026-10-23", dateLabel: "Oct 2026 · repository created", field: "Systems & automation", mark: {initials:"TT",file:"smirky_dog.png",tone:"dog"},
  category: "SYSTEM MONITORING / AUTOMATION",
  title: "TRON Telemetry",
  subtitle: "Portable Windows Desktop Monitoring Dashboard",
  description:
     "Modular Windows telemetry dashboard with independently loadable Rainmeter skins.",
    details: [
      "Collected GPU engine utilization and memory data through native Windows performance counters and PowerShell; queried RAM hardware attributes through CIM/WMI.",
      "Visualized CPU, GPU, and RAM utilization histories, hardware specifications, and contextual metric explanations in interactive desktop panels.",
      "Packaged independent standard/compact configurations and local resources for distribution; documented counter availability and hardware compatibility limitations."
    ],
  stack: [
    "Rainmeter",
    "PowerShell",
    "Windows",
    "Performance Counters",
    "WMI/CIM",
  ],
  images: [
    assetPath("/images/thumbnail-tron.webp"),
    assetPath("/images/version7.png"),
    assetPath("/images/CPU-preview.png"),
    assetPath("/images/GPU-preview.png"),
    assetPath("/images/RAM-preview.png"),
    assetPath("/images/GPUinfo.png"),
  ],
  screenshot: true,
  github: "https://github.com/track001/TRON-Telemetry",
},

  {
    number: "05",
    featured: true, sortDate: "2026-10-23", dateLabel: "Oct 2026 · repository created", field: "Software & web", mark: {file:"ti-times-touch-icon.png",initials:"Ti",tone:"app"},
    category: "FULL-STACK WEB APPLICATION · PASSION PROJECT",
    title: "The Ti Times",
    subtitle: "Digital Newspapers · News, Learning, & Productivity",
    inspiration: { label: "Karen X. Cheng’s The Morning Newspaper", url: "https://newspaper.karenx.com/", context: "a personalized Grok bot" },
    description:
      "I used to read several newsletters a day, moving between tabs to keep up with the world, learn something new, and stay organized. I wanted a free-to-use space for news, productivity, and learning that I could open whenever I needed it. What began as my own daily briefing grew into a passion project for other readers, with editions built around their interests, routines, and personal touches. I continue to refine security and features, with weekly user testing.",
    details: [
      "Personalized daily briefings: scheduled Python collectors aggregate RSS and public APIs, rank and deduplicate stories, and publish dated editions twice daily. Readers can explore source links, context, and critical-thinking prompts.",
      "My Desk: a signed-in workspace for saved reading, planning, career tools, travel itineraries, and optional Google Calendar and Tasks connections.",
      "Interactive learning and productivity: cybersecurity and networking labs, engineering visualizations, a piano learning studio, browser-based file utilities, and searchable reference tools.",
      "Individual editions: expanded the project into The Solafliy Times, with its own engineering, chess, speedcubing, and automotive interests, visual theme, and personalized interactions.",
      "Security and reliability: implemented Google OAuth through Supabase Auth, PostgreSQL row-level access policies, and separation of public content from private records. GitHub Actions automate responsive tests, dependency audits, and source and build scans.",
      "Ongoing product development: refine the experience through reader feedback, continued security and feature work, weekly user testing, and a tracked development and support log."
    ],
    stack: ["React", "Vite", "Python", "REST APIs", "Supabase", "PostgreSQL", "Google OAuth", "GitHub Actions"],
    images: [
      assetPath("/images/thumbnail-ti-times.webp"),
      assetPath("/images/thumbnail-ti-times-2.webp"),
      assetPath("/images/thumbnail-ti-times-3.webp"),
      assetPath("/images/thumbnail-ti-times-4.webp"),
      assetPath("/images/thumbnail-ti-times-5.webp"),
    ],
    screenshot: true,
    live: "https://track001.github.io/The-Ti-Times/",
    github: "https://github.com/track001/The-Ti-Times",
  },
  {
    number: "06",
    featured: true, sortDate: "2026-12-15", dateLabel: "Dec 2026 · repository created", field: "Software & web", mark: {file:"solafliy-touch-icon.png",initials:"ST",tone:"app"},
    category: "FULL-STACK WEB APPLICATION",
    title: "The Solafliy Times",
    subtitle: "Personalized Engineering & Learning Newspaper",
    description:
      "A companion edition of my Digital Newspapers passion project, designed around another reader’s engineering, research, career, and personal interests. The shared platform supports distinct content, visual themes, and thoughtful personal touches.",
    details: [
      "Implemented a twice-daily Python/RSS/API collection pipeline with categorized research digests, source provenance, and ranked engineering job leads.",
      "Built interactive DSP learning visualizations, speedcubing algorithm tools, and browser-based games using React and JavaScript.",
      "Integrated a Supabase/PostgreSQL account workspace with Google OAuth, row-level ownership policies, saved reading, learning progress, and an account-backed game leaderboard."
    ],
    stack: ["React", "Vite", "Python", "REST APIs", "Supabase", "PostgreSQL", "Google OAuth", "GitHub Actions"],
    images: [
      assetPath("/images/thumbnail-solafliy-times.webp"),
      assetPath("/images/thumbnail-solafliy-times-1.webp"),
      assetPath("/images/thumbnail-solafliy-times-2.webp"),
      assetPath("/images/thumbnail-solafliy-times-3.webp"),
      assetPath("/images/thumbnail-solafliy-times-4.webp"),
    ],
    screenshot: true,
    live: "https://track001.github.io/The-Solafliy-Times/",
    github: "https://github.com/track001/The-Solafliy-Times",
  },
  {
    number: "07",
    sortDate: "2026-09-16", dateLabel: "Sep 2026 · repository created", field: "Software & web", mark: {file:"portfolio-icon.svg",initials:"TS",tone:"black"},
    category: "FRONTEND DEVELOPMENT",
    title: "Technical Portfolio",
    subtitle: "Personal Portfolio Website",
    description:
      "Responsive technical portfolio with a compact, recruiter-oriented information architecture.",
    details: [
      "Implemented hash-based navigation, reusable React components, typed project records, and searchable project and credential views.",
      "Reduced information density through expandable experience records, lazy-loaded thumbnail galleries, and on-demand résumé previews.",
      "Deployed version-controlled React/TypeScript builds through GitHub Actions and GitHub Pages, with responsive CSS and keyboard-accessible gallery controls."
    ],
    stack: ["React", "TypeScript", "CSS", "GitHub Actions", "GitHub Pages"],
    images: [assetPath("/images/thumbnail-portfolio-redesign.webp")],
    screenshot: true,
    live: "https://track001.github.io/tiana-schwarz-portfolio/",
    github: "https://github.com/track001/tiana-schwarz-portfolio",
  },
  {
    number: "08",
    field: "Embedded systems & research", mark: {initials:"XI"},
    category: "EMBEDDED SYSTEMS / OPERATING SYSTEMS",
    title: "XTE-Ink OS",
    subtitle: "Custom e-reader operating system",
    description: "",
    stack: [],
    images: [],
    planned: true,
  },
  {
    number: "09",
    category: "STAFF OPERATIONS / SOFTWARE ENGINEERING",
    title: "SCC SOP Hub",
    subtitle: "Springs Climbing Center · Operations & staff resources",
    featured: true,
    sortDate: "2025-10-19",
    dateLabel: "Oct 2025 · initial development",
    field: "Competition & operations",
    mark: {file:"scc-icon.png",initials:"SCC",tone:"black"},
    description: "A centralized operations and training hub for Springs Climbing Center, developed alongside the Battle of Brawn competition tools.",
    details: [
      "Organizes onboarding, staff references, operational procedures, and resource search into a single browser-based interface.",
      "Integrates front-desk reconciliation, competition tools, and troubleshooting resources to reduce repetitive manual workflows.",
      "Built as part of the shared SCC Operations & Competition platform, with ongoing improvements informed by staff workflows."
    ],
    stack: ["React", "TypeScript", "PowerShell", "Python", "GitHub Pages"],
    images: [],
    live: "https://track001.github.io/Battle-of-Brawn-2025-Competition-System/#home",
    github: "https://github.com/track001/Battle-of-Brawn-2025-Competition-System",
  },
];


const resumes: Resume[] = [
  {
    number: "01",
    title: "Technical",
    label: "CYBER / ENGINEERING",
    description:
      "Cybersecurity, mission analysis, cyber test and evaluation, software, automation, and technical documentation.",
    file: assetPath("/resumes/Tiana-Schwarz-Technical-Resume.pdf?v=20d8f13a"),
    preview: assetPath("/resumes/Tiana-Schwarz-Technical-Resume-20d8f13a.webp"),
  },
  {
    number: "02",
    title: "Routesetting",
    label: "CLIMBING / COMPETITION",
    description:
      "Routesetting, coaching, competition operations, climbing leadership, certifications, and community work.",
    file: assetPath("/resumes/Tiana-Schwarz-Routesetting-Resume.pdf"),
  },
];

/* =========================================================
   TIMELINE
========================================================= */

const timeline: TimelineItem[] = [
  {
    id: "pts",
    sortDate: "9999-12-31",
    date: "Aug 2026 – Present",
    organization: "PACIFIC TECHNOLOGIES & SOLUTIONS / GOLDBELT",
    title: "MRT-C Mission Analyst",
    location: "Colorado Springs, CO",
    summary:
      "Conduct Mission Relevant Terrain–Cyber (MRT-C) analysis supporting U.S. Space Force mission assurance and operational cyber risk decisions.",
    details: [
      "Map mission threads, system and network dependencies, and mission-relevant cyber terrain to establish how cyber degradation could affect mission execution.",
      "Assess vulnerabilities, cybersecurity deficiencies, and defensive capabilities to support identification of Key Terrain–Cyber and mission-focused risk decisions.",
      "Develop technical findings for Operational Risk Assessments (ORAs), Asset Defense Plans (ADPs), and mission data products; translate system-level findings into actionable context for mission owners and cybersecurity stakeholders.",
      "Conduct cross-team quality assurance reviews to improve technical accuracy, consistency, and clarity of mission deliverables.",
    ],
    tags: [
      "TS/SCI Clearance",
      "MRT-C",
      "Mission Thread Analysis",
      "Cyber Risk Assessment",
      "ORA / ADP",
      "MADSS",
      "Quality Assurance",
    ],
    type: "work",
  },
  {
    id: "brawn-2026",
    sortDate: "2026-11-07",
    date: "Oct–Nov 2026; Sep–Oct 2025",
    organization: "SPRINGS CLIMBING CENTER · BATTLE OF BRAWN",
    title: "Competition Operations & Scoring Manager",
    location: "Colorado Springs, CO",
    summary: "Managed competition preparation and scoring operations for the 2025 and 2026 Battle of Brawn events, coordinating technical workflows for qualifier rankings, finals scoring, and results publication.",
    details: [
      "Coordinated qualifier data collection, entry validation, category rankings, and advancement to finals.",
      "Managed finals scoring controls, timing, projected standings, and results communication with event staff.",
      "Develop and maintain the React/TypeScript competition operations hub from 2025 to present, with Python data processing, PowerShell automation, and version-controlled GitHub Pages deployment."
    ],
    tags: ["Competition Operations", "Scoring Systems", "Data Validation", "React", "TypeScript", "Python", "PowerShell"],
    links: [
      { label: "Official Battle of Brawn event & results", url: "https://springsclimbingcenter.com/battleofbrawn" },
      { label: "Competition operations platform", url: "https://track001.github.io/Battle-of-Brawn-2025-Competition-System/" }
    ],
    type: "work",
  },
  {
    id: "l1",
    sortDate: "2026-07-12",
    date: "Jul 2026",
    organization: "USA CLIMBING",
    title: "Level 1 Routesetter",
    summary: "Earned USA Climbing Level 1 Routesetter certification.",
    tags: ["Competition Routesetting", "Certification"],
    type: "certification",
  },
  {
    id: "awmi",
    sortDate: "2026-07-22",
    date: "Jun 2026 – Jul 2026",
    organization: "ANDREW WOMMACK MINISTRIES / CHARIS BIBLE COLLEGE",
    title: "Intranet Support Technician",
    location: "Woodland Park, CO",
    summary: "Supported enterprise intranet and Microsoft 365 systems, troubleshooting SharePoint and Teams issues and resolving employee service requests.",
    details: [
      "Troubleshot SharePoint pages, permissions, and intranet content; managed support tickets and communicated resolutions to requesters.",
      "Supported Microsoft 365 collaboration systems, site administration, and documentation."
    ],
    tags: ["SharePoint", "Microsoft 365", "Teams", "ConnectWise", "Technical Support"],
    type: "work",
  },
  {
    id: "nlogic",
    sortDate: "2025-10-17",
    date: "Jan 2024 – Oct 2025",
    organization: "NLOGIC / KBR",
    title: "Sustainment Cyber Test Engineer",
    location: "Colorado Springs, CO",
    summary:
      "Planned and executed sustainment cybersecurity test and evaluation (T&E) for DoD military satellite communications (MILSATCOM) systems.",
    details: [
      "Evaluated security controls, system configurations, DISA STIG requirements, and vulnerability assessment evidence using ACAS and DISA tooling in support of RMF objectives.",
      "Authored detailed test procedures (DTPs), SOPs, test reports, and compliance documentation to establish requirements traceability and communicate findings to engineering and government stakeholders.",
      "Automated compliance data collection and reporting with PowerShell and DISA tooling to improve repeatability and traceability while reducing manual analysis.",
    ],
    tags: [
      "SECRET Clearance",
      "PowerShell",
      "Cyber T&E",
      "RMF",
      "DISA STIGs",
      "ACAS",
      "Requirements Traceability",
    ],
    type: "work",
  },
  {
    id: "security-plus",
    sortDate: "2024-05-29",
    date: "May 2024",
    organization: "COMPTIA",
    title: "Security+",
    summary: "Earned CompTIA Security+ certification.",
    tags: ["DoD IAT Level 2"],
    type: "certification",
  },
  {
    id: "orchard",
    sortDate: "2024-01-05",
    date: "May 2023 – Jan 2024",
    organization: "ORCHARD ALLIANCE",
    title: "Systems Migration Intern",
    location: "Colorado Springs, CO",
    summary: "Supported migration of legacy financial systems to cloud infrastructure, bridging technical implementation and business requirements.",
    details: [
      "Performed data mapping with SQL and Python and coordinated migration activities across development and business teams.",
      "Authored process flows, user stories, technical documentation, and user acceptance testing (UAT) procedures to translate business requirements into testable system requirements.",
    ],
    tags: ["SQL", "Python", "Data Mapping", "Cloud Migration", "UAT", "Requirements Traceability"],
    type: "work",
  },
  {
    id: "pharmacy",
    sortDate: "2023-12-31",
    earlier: true,
    date: "Dec 2020 – Dec 2023",
    organization: "CENTURA HEALTH / PENROSE HOSPITAL",
    title: "Certified Inpatient Pharmacy Technician",
    location: "Colorado Springs, CO",
    summary: "Collected medication histories, identified prescription and dosing discrepancies, and coordinated medication reconciliation with clinical staff and outside pharmacies.",
    tags: ["Medication Reconciliation", "Epic", "Patient Safety"],
    type: "work",
  },
  {
    id: "patient-access",
    sortDate: "2022-12-31",
    earlier: true,
    date: "Jan 2022 – Dec 2022",
    organization: "CENTURA HEALTH",
    title: "Patient Access Representative, Emergency Department",
    location: "Colorado Springs, CO",
    summary: "Supported emergency department registration, patient record accuracy, and clinical communication workflows.",
    tags: ["Healthcare Operations", "Clinical Systems"],
    type: "work",
  },
  {
    id: "ares",
    sortDate: "2022-01-01",
    earlier: true,
    date: "2022",
    organization: "UCCS · COLORADO SPACE GRANT CONSORTIUM",
    title: "Undergraduate Research Group Lead, A.R.E.S.",
    location: "Colorado Springs, CO",
    summary: "Led a three-person team developing a wearable multi-IMU prototype for astronaut movement analysis; presented at the Colorado Space Grant Consortium symposium and earned Best Design.",
    details: [
      "Integrated Arduino-based inertial sensors, I2C/SPI interfaces, and onboard microSD data logging.",
      "Used MATLAB-based kinematic modeling to analyze acceleration, angular velocity, and off-planet loading."
    ],
    tags: ["Arduino", "C++", "MATLAB", "Embedded Systems", "Research"],
    type: "research",
  },
  {
    id: "retail-pharmacy",
    sortDate: "2020-10-31",
    earlier: true,
    date: "Jan 2019 – Oct 2020",
    organization: "CVS PHARMACY",
    title: "Retail Pharmacy Technician",
    location: "Castle Rock, CO",
    summary: "Supported prescription processing, insurance claims, and medication access using pharmacy information systems.",
    tags: ["Pharmacy Operations", "RxConnect"],
    type: "work",
  },
  {
    id: "uccs-oit",
    sortDate: "2020-06-30",
    earlier: true,
    date: "Aug 2019 – Jun 2020",
    organization: "UCCS · OFFICE OF INFORMATION TECHNOLOGY",
    title: "Web Services Technician",
    location: "Colorado Springs, CO",
    summary: "Maintained university web content, resolved web support requests, and tracked technical issues using Drupal and Cherwell ITSM.",
    tags: ["Drupal", "Cherwell ITSM", "Web Support"],
    type: "work",
  },
  {
    id: "uccs",
    sortDate: "2023-12-01",
    date: "Dec 2023",
    organization: "UNIVERSITY OF COLORADO COLORADO SPRINGS",
    title: "B.S. Computer Science",
    location: "Colorado Springs, CO",
    summary: "Graduated Cum Laude with a B.S. in Computer Science from UCCS.",
    tags: ["Computer Science", "Cum Laude"],
    type: "education",
  },
];


/* =========================================================
   CREDENTIALS, RECOGNITION, AND COMMUNITY
========================================================= */

type Credential = {
  title: string;
  issuer: string;
  date: string;
  validity?: string;
  detail: string;
  sortDate?: string;
  images?: string[];
};

const credentials: Credential[] = [
  { title: "CompTIA Security+ (SY0-601)", issuer: "CompTIA", date: "May 29, 2024", validity: "Valid through May 29, 2027", detail: "Tiana Schwarz earned the CompTIA Security+ (SY0-601) certification, validating foundational knowledge of threats, vulnerabilities, security architecture, security operations, and risk management. She is currently working through CompTIA CertMaster continuing education renewal materials to renew the certification before its May 29, 2027 expiration; renewal is in progress, not yet completed.", sortDate: "2024-05-29" },
  { title: "Level 2 Youth Coach", issuer: "USA Climbing", date: "November 2023", validity: "Membership through August 14, 2027", detail: "USA Climbing Level 2 Youth Coach with experience developing youth athletes, guiding structured practices, supporting competition preparation, and fostering a positive team environment.", sortDate: "2023-11-01" },
  { title: "Level 1 Routesetter", issuer: "USA Climbing", date: "July 12, 2026", validity: "Routesetter membership through July 9, 2027", detail: "With support from the Amy Stone Project, Tiana Schwarz completed USA Climbing Level 1 Routesetter training at First Ascent Block 37 in Chicago, Illinois, developing skills in movement design, route development, setting practices, and competition routesetting.", sortDate: "2026-07-12", images: ["l1-part1.jpg", "l1-part2.jpg", "l1-part3.jpg"] },
  { title: "Para Routesetting", issuer: "USA Climbing", date: "April 17, 2026", detail: "Tiana Schwarz completed a three-day USA Climbing Para Routesetting course focused on making climbing accessible to athletes with a wide range of physical, visual, and neurological impairments. Para routesetting adapts movement, hold selection, reach, body positioning, route progression, and safety considerations to different functional abilities without removing meaningful challenge. Having experienced multiple serious knee injuries and three knee surgeries involving ACL, PCL, and meniscus repairs during her climbing career, this work is especially personal to her: inclusive setting can help more people find a path into climbing and continue participating after major physical setbacks.", sortDate: "2026-04-17", images: ["parasetting-1.jpg", "parasetting-2.jpg"] },
  { title: "CPR / AED / First Aid", issuer: "National CPR Foundation", date: "August 13, 2026", validity: "Renewal August 13, 2028", detail: "Tiana Schwarz completed CPR, AED, and First Aid training covering emergency response, lifesaving techniques, and basic first aid procedures.", sortDate: "2026-08-13" },
  { title: "Cyber Security Analyst Virtual Experience", issuer: "Telstra / Forage", date: "July 10, 2023", detail: "Tiana Schwarz completed the Telstra Cyber Security Analyst program, gaining hands-on experience in malware attack response, firewall rule creation, Python-based mitigation, and incident post-mortem documentation.", sortDate: "2023-07-10" },
  { title: "SketchUp Fundamentals", issuer: "SketchUp", date: "Date not specified", detail: "Tiana Schwarz earned the SketchUp Fundamentals (Desktop) certification, validating skills in precision modeling, texturing, and scene creation using the desktop version of SketchUp. The certification confirms her ability to navigate the full toolset and produce cross-platform visualizations." },
];

type RecognitionCategory = "Writing & Media" | "Academic Honors" | "Climbing & Athletics";
type Recognition = {
  articleThumbnail?: string;
  archiveUrl?: string;
  dateLabel: string;
  images?: string[];
  title: string;
  source: string;
  category: RecognitionCategory;
  description: string;
  url?: string;
  sortDate?: string;
};

const recognition: Recognition[] = [
  { title: "B.S. Computer Science · Cum Laude", dateLabel: "December 2023", source: "UCCS · College of Engineering and Applied Science", category: "Academic Honors", sortDate: "2023-12-15", description: "Tiana Schwarz earned her B.S. in Computer Science from UCCS in December 2023, graduating Cum Laude through the College of Engineering and Applied Science. She earned a perfect 4.0 GPA in her final semester and received the 2022–2023 Colorado Space Grant Consortium Institutional Scholarship." },
  { title: "Dean's List · Eight Semesters", dateLabel: "2018–2023", source: "UCCS · College of Engineering and Applied Science", category: "Academic Honors", sortDate: "2023-12-15", description: "Recognized across eight academic semesters: Fall 2018, Spring 2019, Spring 2021, Summer 2021, Fall 2021, Spring 2023, Summer 2023, and Fall 2023. UCCS published academic honors announcements for multiple semesters, including President’s List recognition for the 4.0 GPA earned in Fall 2023. The eight-semester distinction reflects the academic honors recorded on her LinkedIn profile." },
  { title: "Track & Field Awards · SkyView Academy", dateLabel: "2015–2018", source: "CHSAA · SkyView Academy", category: "Climbing & Athletics", sortDate: "2018-05-01", description: "Earned the 2015 Heart of the Hawk Award and Varsity MVP recognition. At the 2015 Colorado state meet, placed sixth in the 400m, 16th in the 800m, seventh with the 4×800m relay, and 12th with the 4×400m relay. Competed for Colorado at the Great Southwest Invitational in the 800m. Returned to state competition in the 4×800m relay in 2016 (14th) and anchored the 2017 4×400m relay team to 11th place.", url: "https://co.milesplit.com/athletes/4986072/stats" },
  { title: "AMTA Mock Trial · Outstanding Witness", dateLabel: "February 2022", source: "American Mock Trial Association", category: "Academic Honors", sortDate: "2022-02-01", description: "Recognized as an Outstanding Witness through AMTA’s ballot process in February 2022. AMTA-certified judges scored her 8/10 for Direct Examination and 9/10 for Cross Examination. The role required memorization, familiarity with courtroom proceedings and terminology, and effective communication with attorney roles." },
  { title: "Between Chalk and Code: Lessons from Climbing and Cyber", dateLabel: "Published June 30, 2026", source: "Reinvented Magazine · ellianysplese", category: "Writing & Media", sortDate: "2026-06-30", description: "Tiana Schwarz authored an article exploring how climbing has shaped her approach to cybersecurity, problem-solving, perseverance, and learning through difficult challenges.", url: "https://www.reinventedmagazine.com/post/between-chalk-and-code-lessons-from-climbing-and-cyber", images: ["betweenchalkandcode.png"], articleThumbnail: "betweenchalkandcode.png", archiveUrl: "https://ti-article-archive.schwarztiana.workers.dev/" },
  { title: "Climbing Club Gains Popularity in Its First Semester", dateLabel: "Published September 7, 2022", source: "The Scribe · Paul Czarnecki", category: "Climbing & Athletics", description: "Tiana Schwarz founded and served as president of this iteration of the UCCS Climbing Club, partnering with the on-campus SOLE recreation center and Springs Climbing Center to make climbing more accessible to college students. The club welcomed both recreational and competitive climbers while representing UCCS in USA Climbing Collegiate competitions.", url: "https://scribe.uccs.edu/climbing-club-gains-popularity-in-its-first-semester/" , sortDate: "2022-09-07" },
  { title: "Springs Climbing Center Continues to Push Students to Greater Heights", dateLabel: "Published November 27, 2020", source: "The Scribe · Taylor B", category: "Climbing & Athletics", description: "Tiana Schwarz was featured in The Scribe, the University of Colorado Colorado Springs student newspaper, in its coverage of Springs Climbing Center and the local student climbing community.", url: "https://scribe.uccs.edu/springs-climbing-center-continues-to-push-students-to-greater-heights/" , sortDate: "2020-11-27" },
  { title: "The Impact Driver Podcast · Upcoming Guest", dateLabel: "Upcoming · not yet published", source: "The Impact Driver · Climbing Business Journal", category: "Writing & Media", description: "Tiana Schwarz has been invited to appear on The Impact Driver Podcast, a Climbing Business Journal podcast focused on routesetting and the people, ideas, and challenges shaping the routesetting industry. The planned conversation will draw on her experience as a routesetter and climbing coach. Once released, the episode is expected to be available in audio on Apple Podcasts, Spotify, and Podbean, with a video version on YouTube and a written transcript. Recording and publication details are pending." },
  { title: "UCCS A.R.E.S. Project Wins Space Grant Prize", dateLabel: "Published May 2, 2022", source: "The Scribe · SCRIBEADMIN", category: "Academic Honors", description: "Tiana Schwarz and the UCCS A.R.E.S. Project team presented their research on wearable inertial measurement units (IMUs) at the Colorado Space Grant Consortium and received an award for their work. The project investigated how wearable sensors could measure movement and help study physical conditions during space operations.", url: "https://scribe.uccs.edu/uccs-ares-project-wins-prize-from-colorado-space-grant-consortium/" , sortDate: "2022-05-02" },
  { title: "Alumni Spotlight: Class of 2018", dateLabel: "Published November 4, 2025", source: "SkyView Academy", category: "Academic Honors", description: "SkyView Academy featured alumna Tiana Schwarz (Class of 2018), highlighting her academic journey, professional work in cybersecurity, and continued involvement in climbing and community activities.", url: "https://www.skyviewacademy.org/p/~board/alumni/post/alumni-spotlight-tiana-schwarz-class-of-2018", sortDate: "2025-11-04" },
  { title: "2022–2023 Colorado Space Grant Consortium Institutional Scholarship", dateLabel: "2022–2023 academic year", source: "Colorado Space Grant Consortium", category: "Academic Honors", sortDate: "2022-08-01", description: "Tiana Schwarz was selected for the 2022–2023 Colorado Space Grant Consortium Institutional Scholarship, part of NASA's National Space Grant College and Fellowship Program supporting future scientists, engineers, and leaders." },
  { title: "Fall 2023 President's List", dateLabel: "Published January 22, 2024", sortDate: "2024-01-22", source: "UCCS Communique", category: "Academic Honors", description: "Tiana Schwarz was recognized on the Fall 2023 President's List at the University of Colorado Colorado Springs for achieving a 4.0 semester GPA in the College of Engineering and Applied Science.", url: "https://communique.uccs.edu/?p=153687" },
  { title: "Fall 2021 President's and Dean's Lists", dateLabel: "Published January 26, 2022", sortDate: "2022-01-26", source: "UCCS Communique", category: "Academic Honors", description: "UCCS published academic honors for the Fall 2021 semester. This article is one of several university announcements documenting Tiana Schwarz’s Dean’s List and President’s List recognitions throughout her Computer Science studies.", url: "https://communique.uccs.edu/?p=137114" },
  { title: "Fall 2019 President's and Dean's Lists", dateLabel: "Published January 13, 2020", sortDate: "2020-01-13", source: "UCCS Communique", category: "Academic Honors", description: "UCCS published academic honors for the Fall 2019 semester, part of the broader record of Dean’s List and President’s List distinctions Tiana Schwarz earned during her undergraduate studies.", url: "https://communique.uccs.edu/?p=118157" },
  { title: "Crux: 9 Photos That Capture the Power and Struggle of a Climb's Hardest Move", dateLabel: "Published August 31, 2026", source: "Climbing Magazine · Chris Thai", category: "Climbing & Athletics", sortDate: "2026-08-31", description: "Tiana Schwarz was featured in Climbing Magazine's Crux photo contest as an honorable mention in Chris Thai's photograph, Flo Storm Crux. The image captures Schwarz preparing for the dynamic crux of Flo Storm (V8) in Heaven's Gate near Eleven Mile Canyon, Colorado, where the defining move requires throwing to the next hold and cutting feet.", url: "https://www.climbing.com/culture-climbing/crux-winning-photo-summer-2026-contest/" },
  { title: "USA Climbing Competition Results & Rankings", dateLabel: "Competition records · 2024", source: "USAC Database · Athlete profile", category: "Climbing & Athletics", description: "USA Climbing collegiate competition record, including first-place finishes in the 2024 Collegiate National Boulder qualifier and final (Women's Intermediate), first place at the 2024 Collegiate divisional Boulder competition, and additional collegiate qualifying results. Athlete ID: 29690465. The linked database provides event-by-event rankings, including Boulder and Lead/Top Rope tabs.", url: "https://usac.climb8a.com/climber/29690465", sortDate: "2024-05-24" },
  { title: "2024 Collegiate National Championships", dateLabel: "Published May 28, 2024", source: "USA Climbing", category: "Climbing & Athletics", description: "At her first Collegiate Nationals, delayed by multiple knee surgeries, Tiana Schwarz placed first in both qualifiers and finals for Bouldering and Sport Climbing in the Intermediate category at the 2024 USA Climbing Collegiate National Championships. As the inaugural year for the Intermediate division, her performance marked a meaningful return to competitive climbing.", url: "https://usaclimbing.org/news/2024-collegiate-national-championships-conclude-in-arizona/", sortDate: "2024-05-28", images: ["2024-championships.jpg"] },
  { title: "Eagle Valley Shines at Weekend of Mixed Climbing Events", dateLabel: "Published December 7, 2023", source: "Vail Daily · Veronica Kuffel", category: "Climbing & Athletics", description: "Tiana Schwarz of the University of Colorado Colorado Springs won the women’s lead/top-rope category at a weekend of mixed climbing events hosted by Eagle Climbing & Fitness.", url: "https://www.vaildaily.com/news/eagle-climbing-and-fitness-hosts-weekend-of-mixed-climbing-events-eagle-valley-middle-school-climber-tops-individual-leaderboard/" , sortDate: "2023-12-07" },
  { title: "SkyView Academy High School Track & Field Records", dateLabel: "Records as of August 2026", sortDate: "2026-08-01", source: "Athletic.net", category: "Climbing & Athletics", description: "Tiana Schwarz is the current SkyView Academy record holder in the 400m, 800m, 4×400m relay, 4×800m relay, and SMR 800m relay, and ranks third all-time in the 200m, with primary focus on the 400m and 800m. Last updated August 2026.", url: "https://www.athletic.net/team/42708/track-and-field-outdoor/2026/team-records/f" },
  { title: "Great Southwest Classic Colorado Entry List", dateLabel: "Published May 27, 2015", source: "MileSplit Colorado · Alan Versaw", category: "Climbing & Athletics", description: "Tiana Schwarz was selected to represent Colorado at the prestigious Great Southwest Track & Field Classic, an invite-only meet at the University of New Mexico that draws top high school athletes from across the nation. Competing in the 800m, she ran a 2:26.03 against elite competition in this nationally recognized multi-day event.", url: "https://co.milesplit.com/articles/155390/updated-great-southwest-entry-list-for-colorado" , sortDate: "2015-05-27" },
  { title: "Colorado Class 3A Volleyball Statistical Leaders", dateLabel: "Published August 16, 2017", sortDate: "2017-08-16", source: "Colorado Preps", category: "Climbing & Athletics", description: "At the Class 3A volleyball level in Colorado, Tiana Schwarz ranked seventh in digs with 368 total, as listed in Colorado Preps’ August 2017 statistical-leader article.", url: "https://coloradopreps.com/class-3a-volleyball-statistical-leaders/" },
  { title: "Volleyball Players to Watch: SkyView Academy", dateLabel: "Publication date not verified", source: "Colorado Community Media", category: "Climbing & Athletics", description: "Colorado Community Media featured Tiana Schwarz in coverage of SkyView Academy volleyball and the team's competitive development.", url: "https://www.coloradocommunitymedia.com/stories/volleyball-squads-work-in-ways-like-football-teams,253643/" },
  { title: "Colorado 3A Girls Track and Field State Meet Results 2015", dateLabel: "Published May 16, 2015", source: "The Denver Post", category: "Climbing & Athletics", description: "Tiana Schwarz placed sixth in the 400m dash with a time of 1:00.04. In the 800m, despite suffering a fall mid-race that required immediate stitches, she pushed through to finish 16th, clocking a 64-second opening lap. She also anchored SkyView Academy's 4×800m relay team to a seventh-place finish, earning valuable points for the school.", url: "https://www.denverpost.com/2015/05/16/colorado-3a-girls-track-and-field-state-meet-results-2015/", sortDate: "2015-05-16" },
  { title: "Top Small-School Track Performances", dateLabel: "Published April 13, 2015", source: "MileSplit Colorado · Alan Versaw", category: "Climbing & Athletics", description: "Coverage of Colorado small-school track and field performances during the 2015 season.", url: "https://co.milesplit.com/articles/151240/top-small-school-performances-of-the-past-week" , sortDate: "2015-04-13" },
  { title: "2016 Colorado State Track Championships", dateLabel: "Event May 19–21, 2016", sortDate: "2016-05-21", source: "MileSplit Colorado", category: "Climbing & Athletics", description: "Tiana Schwarz competed in the 2016 Colorado State Track and Field Championships as part of SkyView Academy's 4×800m relay team, which finished 14th in 10:43.30.", url: "https://co.milesplit.com/meets/220074-colorado-state-track-and-field-championships-2016/results/453815/raw" },
];

type CommunityItem = {
  images?: string[];
  links?: { label: string; url: string }[];
  title: string;
  category: string;
  dateLabel: string;
  organization?: string;
  description: string;
  sortDate?: string;
  url?: string;
  linkLabel?: string;
};

const communityItems: CommunityItem[] = [
  { title: "UCCS Scholarship Essay Review", category: "EDUCATION · VOLUNTEERING", dateLabel: "Date not specified", organization: "UCCS Alumni Volunteer Opportunities", description: "Volunteered to review scholarship application essays, supporting the evaluation of student submissions and access to educational opportunities.", url: "https://alumni.uccs.edu/get-involved/volunteer-opportunities", linkLabel: "UCCS volunteer opportunities ↗" },
  { title: "Outside Days 2026", url: "https://www.outsideonline.com/culture/books-media/outside-festival-outside-days", linkLabel: "2026 event announcement", category: "ADAPTIVE RECREATION", dateLabel: "May 30, 2026", sortDate: "2026-05-30", organization: "Adaptive Adventures · Westminster, Colorado", description: "Assisted adaptive athletes and para climbers at the climbing wall and information booth. Supported inclusive recreation and learned more about equipment considerations and accessibility barriers." },
  { title: "Pikes Peak Regional Science & Engineering Fair", url: "https://csef.natsci.colostate.edu/regional-science-fairs/", linkLabel: "Regional science fair website", category: "STEM OUTREACH", dateLabel: "February 2022", sortDate: "2022-02-01", organization: "Volunteer Judge · Colorado", description: "Reviewed more than 40 STEM projects by students in grades 6–12 from four Colorado counties, evaluated presentations, and offered feedback to encourage future scientists and engineers." },
  { title: "CU Medical Foot Clinic", url: "https://springsrescuemission.org/volunteer", linkLabel: "Springs Rescue Mission volunteer opportunities", category: "HEALTHCARE ACCESS", dateLabel: "February–June 2022", sortDate: "2022-06-01", organization: "Springs Rescue Mission · Colorado Springs", description: "Supported podiatric care for adults experiencing homelessness alongside medical professionals, including foot-health screening, patient education, and follow-up referrals." },
  { title: "Diversity & Inclusion Council", url: "https://www.commonspirit.org/", linkLabel: "CommonSpirit Health website", category: "HEALTH EQUITY", dateLabel: "February 2022–June 2023", sortDate: "2023-06-01", organization: "CommonSpirit Health / Centura Health", description: "Served on the Health Disparities Committee, contributing to discussions and initiatives focused on health equity and inclusive practices for staff and patients." },
  { title: "Assisted Living Community Project", category: "COMMUNITY DEVELOPMENT", dateLabel: "January–May 2018", sortDate: "2018-05-01", organization: "Big Idea Project · La Veta, Colorado · The World Journal (published March 29, 2018) · Courtesy Beckie Ferrell", url: "https://worldjournalnewspaper.com/la-veta-village-gifted-again-with-youth/", linkLabel: "Read World Journal feature ↗", description: "Participated in SkyView Academy’s Big Idea Project at La Veta Village, helping interview four senior residents about their lives, restore a garden, and clean and remove demolition debris to prepare the community space for future events. The team documented residents’ stories through video and a book, and its service was featured in The World Journal on March 29, 2018." },
  { title: "Alumni Ambassador", url: "https://coloradosbr.org/", linkLabel: "Colorado Space Business Roundtable", category: "AEROSPACE MENTORSHIP", dateLabel: "August 2024–Present", sortDate: "2026-10-27", organization: "Colorado Space Business Roundtable (CSBR) · Alumni Ambassador", description: "Support aerospace and technology networking, mentorship, career guidance, and outreach for students and early-career professionals." },
  { title: "Volunteering in Colorado Springs", category: "COMMUNITY RESOURCE", dateLabel: "Ongoing", sortDate: "2026-10-27", description: "I maintain a GitHub collection of local volunteer opportunities and organizations focused on homelessness, healthcare access, food insecurity, and older adults.", url: "https://github.com/track001/VolunteeringinCOS", linkLabel: "Explore volunteering resources ↗" },
  { title: "Women's Climb Night · Fall Edition", url: "https://springsclimbingcenter.com/", linkLabel: "Springs Climbing Center website", category: "CLIMBING COMMUNITY", dateLabel: "September 26, 2026", sortDate: "2026-09-26", organization: "Springs Climbing Center · Colorado Springs", description: "Co-hosted a reserved-gym women's climbing event focused on connection, mentorship, and community. Across both editions, more than 60 women participated.", images: ["2womenclimbnight-part1.jpg", "2womenclimbnight-part2.jpg", "2womenclimbnight-part3.jpg", "2womenclimbnight-part4.jpg"], links: [{ label: "Fall Edition · Photo album ↗", url: "https://photos.app.goo.gl/rgmw6X1LwNFdekPc9" }] },
  { title: "Women's Climb Night · Galentine's Edition", url: "https://springsclimbingcenter.com/", linkLabel: "Springs Climbing Center website", category: "CLIMBING COMMUNITY", dateLabel: "February 13, 2026", sortDate: "2026-02-13", organization: "Springs Climbing Center · Colorado Springs", description: "Co-hosted a Galentine's climbing night, creating a welcoming, reserved-gym space for women to climb together and build community.", images: ["1womenclimbnight-part1.jpg", "1womenclimbnight-part2.jpg", "1womenclimbnight-part3.jpg", "1womenclimbnight-part4.jpg"], links: [{ label: "Galentine's Edition · Photo album ↗", url: "https://photos.app.goo.gl/5CsNSrwEaoYZDmaWA" }] },
  { title: "Community Food Pantry Support", url: "https://careandshare.org/get-involved/volunteer/", linkLabel: "Local food pantry volunteer resources", category: "FOOD ACCESS", dateLabel: "Date not specified", organization: "Colorado Springs, Colorado", description: "Supported food pantry efforts serving underserved communities and improving access to essential food resources." },
];

type Timeframe = "All Time" | "Last 12 Months";
const dateValue = (value?: string) => value ? new Date(`${value}T12:00:00`).getTime() : -1;
const recentOnly = <T extends { sortDate?: string }>(items: T[], timeframe: Timeframe): T[] => {
  if (timeframe === "All Time") return items;
  const cutoff = new Date();
  cutoff.setFullYear(cutoff.getFullYear() - 1);
  return items.filter(item => item.sortDate && dateValue(item.sortDate) >= cutoff.getTime());
};
const newestFirst = <T extends { sortDate?: string }>(items: T[]): T[] =>
  [...items].sort((a, b) => dateValue(b.sortDate) - dateValue(a.sortDate));

const partnerLogos = [
  { name: "The Denver Post", file: "denverpost.png", context: "State track championship coverage", url: "https://www.denverpost.com/2015/05/16/colorado-3a-girls-track-and-field-state-meet-results-2015/" },
  { name: "USA Climbing", file: "usaclimbing-logo.png", context: "Collegiate national championships, coaching, and routesetting", url: "https://usaclimbing.org/news/2024-collegiate-national-championships-conclude-in-arizona/" },
  { name: "Colorado Space Business Roundtable", file: "csbr.png", context: "Alumni ambassador", url: "https://coloradosbr.org/" },
  { name: "The Scribe", file: "the-scribe.png", context: "UCCS student newspaper · A.R.E.S. research feature", url: "https://scribe.uccs.edu/uccs-ares-project-wins-prize-from-colorado-space-grant-consortium/" },
  { name: "Escape Climbing", file: "escape-climbing.png", context: "Escape Athlete · Athlete support", url: "https://www.instagram.com/p/DPmgpBWktGs/?psln=MWJ5aDg1aXVrM2dxYQ==" },
  { name: "Climbing Business Journal", file: "climbingbusinessjournal.png", context: "Upcoming Impact Driver routesetting podcast · Pending" },
  { name: "Climbing Magazine", file: "climbing-magazine.png", context: "Featured climber · Chris Thai photo honorable mention", url: "https://www.climbing.com/culture-climbing/crux-winning-photo-summer-2026-contest/" },
  { name: "The Impact Driver Podcast", file: "impactdriver.png", context: "Invited guest · Routesetting podcast · Episode pending" },
  { name: "Colorado Space Grant Consortium (COSGC)", file: "csgc.jpeg", context: "Scholarship recipient · A.R.E.S. research presenter", url: "https://scribe.uccs.edu/uccs-ares-project-wins-prize-from-colorado-space-grant-consortium/" },
];

type CompetitionResult = { date: string; name: string; location: string; qualifiers: string; finals: string; note?: string; url?: string };
const climbingCompetitions: CompetitionResult[] = [
  { date: "October 6, 2026", name: "Board Battles · Qualifiers", location: "The Spot Denver · Denver, CO", qualifiers: "Results not provided", finals: "Scheduled for early 2027", note: "Qualifier event held October 6, 2026; finals expected in early 2027" },
  { date: "August 29, 2026", name: "BFL 6", location: "Longmont Climbing Collective · Longmont, CO", qualifiers: "1st", finals: "6th", note: "", url: "https://www.youtube.com/watch?v=nO47bFLzbH0" },
  { date: "August 7, 2026", name: "Campus Comp", location: "The Campus Boulder · Boulder, CO", qualifiers: "3rd overall", finals: "No separate finals", note: "Overall result determined by qualifiers" },
  { date: "May 9, 2026", name: "Heart & Soul", location: "Denver Bouldering Club · Denver, CO", qualifiers: "Outside top 6", finals: "Did not qualify", note: "Only the top six advanced; remaining qualifying results were not published" },
  { date: "January 31, 2026", name: "New Year's Resolution (NYR) Competition", location: "Black Rock Bouldering Gym · Phoenix, AZ", qualifiers: "4th", finals: "Not recorded", note: "" },
  { date: "December 6, 2025", name: "Pure Pressure", location: "Pure Bouldering · Colorado Springs, CO", qualifiers: "1st", finals: "1st" },
  { date: "November 7, 2025", name: "Seattle BoulderFest", location: "Seattle Bouldering Project · Seattle, WA", qualifiers: "8th", finals: "Did not qualify", note: "Top six advanced to finals" },
  { date: "September 28, 2025", name: "CityROCK Rock and Rock", location: "CityROCK · Colorado Springs, CO", qualifiers: "6th", finals: "5th" },
  { date: "September 25, 2025", name: "Minneapolis BoulderFest", location: "Minneapolis, MN · gym TBD", qualifiers: "4th", finals: "5th" },
  { date: "September 13, 2025", name: "Heart of Stone", location: "Loveland Climbing Collective · Loveland, CO", qualifiers: "8th", finals: "Did not qualify" },
  { date: "August 2, 2025", name: "Hotter Than Chicken (HTC)", location: "Climb Kraft · Nashville, TN", qualifiers: "2nd", finals: "3rd" },
  { date: "May 17, 2025", name: "SCC Community Comp", location: "Springs Climbing Center · Colorado Springs, CO", qualifiers: "Not available", finals: "3rd overall", note: "Overall placement recorded; qualifier placement not provided" },
  { date: "May 3, 2025", name: "Clash for the Cash", location: "The Crag TN · Franklin, TN", qualifiers: "Not available", finals: "Did not compete", note: "Qualified for finals but did not attend due to graduation" },
  { date: "October 26, 2024", name: "Bouldergeist", location: "Canyons · Texas", qualifiers: "2nd", finals: "1st" },
  { date: "May 28, 2024", name: "USA Climbing Collegiate Nationals · Boulder · Women's Intermediate", location: "Arizona · USA Climbing", qualifiers: "1st", finals: "1st", url: "https://usac.climb8a.com/climber/29690465" },
  { date: "May 28, 2024", name: "USA Climbing Collegiate Nationals · Lead / Top Rope · Women's Intermediate", location: "Arizona · USA Climbing", qualifiers: "1st", finals: "1st", url: "https://usac.climb8a.com/climber/29690465" },
  { date: "April 19, 2024", name: "SCC Community Dyno Competition", location: "Springs Climbing Center · Colorado Springs, CO", qualifiers: "Not available", finals: "3rd overall" },
  { date: "2024 · date TBD", name: "BIPOC", location: "Gym / location TBD", qualifiers: "1st", finals: "1st" },
  { date: "2024 · date TBD", name: "USA Climbing Collegiate Divisional · Boulder", location: "Gym / location TBD", qualifiers: "Not available", finals: "1st", url: "https://usac.climb8a.com/climber/29690465" },
  { date: "2024 · date TBD", name: "USA Climbing Collegiate Divisional · Lead / Top Rope", location: "Gym / location TBD", qualifiers: "Not available", finals: "Not available", url: "https://usac.climb8a.com/climber/29690465" },
  { date: "September 3, 2023", name: "BFL 4", location: "BFL Gym · Denver, CO", qualifiers: "Not available", finals: "Not available", url: "https://bflclimbing.com/?venue=bfl3" },
  { date: "2023 · date TBD", name: "BIPOC", location: "Gym / location TBD", qualifiers: "1st", finals: "1st" },
];

const competitionDateOrder = (date: string): number => {
  const exact = Date.parse(date);
  if (Number.isFinite(exact)) return exact;
  const year = date.match(/\b20\d{2}\b/);
  return year ? new Date(Number(year[0]), 0, 1).getTime() : 0;
};
const competitionsNewestFirst = [...climbingCompetitions].sort((a, b) => competitionDateOrder(b.date) - competitionDateOrder(a.date));



type Page = "overview" | "projects" | "experience" | "resumes" | "credentials" | "recognition" | "community" | "climbing" | "about";
const navigation: {id: Page; label: string}[] = [
  {id:"overview",label:"Overview"},
  {id:"projects",label:"Projects"},
  {id:"experience",label:"Experience"},
  {id:"resumes",label:"Résumés"},
  {id:"credentials",label:"Credentials"},
  {id:"recognition",label:"Recognition"},
  {id:"community",label:"Community"},
  {id:"climbing",label:"Climbing"},
  {id:"about",label:"About"}
];
const aliases: Record<string, Page> = {articles: "recognition", top:"overview",work:"projects",certifications:"credentials",associations:"community","featured-organizations":"recognition","climbing-competitions":"climbing"};
function getPage(): Page {
  const slug = window.location.hash.slice(1).toLowerCase();
  return aliases[slug] || navigation.find(n => n.id === slug)?.id || "overview";
}

type Gallery = { title: string; images: string[]; project?: Project };
const imagePaths = (files?: string[]) => (files || []).map(file => assetPath("/images/" + file));
const briefRoles = [
  {title:"MRT-C Mission Analyst",org:"Pacific Technologies & Solutions",dates:"Aug 2026 – Present",summary:"Mission thread and cyber terrain analysis, system dependency mapping, and operational cyber risk assessment (ORA/ADP)."},
  {title:"Competition Operations & Scoring Manager",org:"Springs Climbing Center · Battle of Brawn",dates:"Oct–Nov 2026; Sep–Oct 2025",summary:"Pre-event scoring preparation, qualifier and finals scoring, ranking validation, event timing, and results publication."},
  {title:"Sustainment Cyber Test Engineer",org:"nLogic / KBR",dates:"Jan 2024 – Oct 2025",summary:"MILSATCOM cyber T&E, RMF and DISA STIG compliance, vulnerability assessment, and PowerShell automation."}
];

function ExternalLink({href, children, className = ""}: {href: string; children: React.ReactNode; className?: string}) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
function PageHeading({title,detail}: {title:string;detail?:string}) {
  return <header className="page-heading"><h1>{title}</h1>{detail && <p>{detail}</p>}</header>;
}
function SectionTitle({title,link,href}: {title:string;link?:string;href?:string}) {
  return <div className="section-heading"><h2>{title}</h2>{link && href && <a href={href}>{link}</a>}</div>;
}
function Tags({items}: {items:string[]}) {
  return <div className="tags">{items.map(item=><span key={item}>{item}</span>)}</div>;
}
function ContactLinks() {
  return <div className="contact-links">
    <ExternalLink href="https://www.linkedin.com/in/tschwarz001/">LinkedIn</ExternalLink>
    <ExternalLink href="https://github.com/track001">GitHub</ExternalLink>
    <a href="mailto:schwarztiana@gmail.com" aria-label="Email Tiana at schwarztiana@gmail.com">Email</a>
    <a href="tel:+17207175523" aria-label="Call Tiana at (720) 717-5523">Phone</a>
  </div>;
}
function PhotoButton({title,images,onOpen}: {title:string;images?:string[];onOpen:(g:Gallery)=>void}) {
  if(!images?.length) return null;
  return <button className="text-button photo-button" type="button" onClick={()=>onOpen({title,images:imagePaths(images)})}>View photos ({images.length})</button>;
}
function GalleryDialog({gallery,onClose}: {gallery:Gallery;onClose:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null);
  const [index,setIndex]=useState(0);
  useEffect(()=>{
    const dialog=ref.current as (HTMLDialogElement & {open:boolean;showModal:()=>void;close:()=>void}) | null;
    const previous=document.activeElement as HTMLElement | null;
    if(dialog && !dialog.open) dialog.showModal();
    return ()=>{if(dialog?.open)dialog.close(); previous?.focus({preventScroll:true});};
  },[]);
  const count=gallery.images.length;
  const step=(delta:number)=>setIndex(i=>(i+delta+count)%count);
  const p=gallery.project;
  return <dialog ref={ref} className="gallery-dialog" aria-labelledby="gallery-title" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}} onKeyDown={e=>{if(count>1 && e.key==="ArrowLeft"){e.preventDefault();step(-1)} if(count>1 && e.key==="ArrowRight"){e.preventDefault();step(1)}}}>
    <div className="dialog-inner">
      <header className="dialog-heading"><div><div className="eyebrow">{p ? p.category : "Photo gallery"}</div><h2 id="gallery-title">{gallery.title}</h2>{p && <p>{p.subtitle}</p>}</div><button className="close-button" type="button" aria-label="Close details" onClick={onClose}>×</button></header>
      {p && <div className="dialog-details">{p.description && <p>{p.description}</p>}{p.inspiration && <p>Originally inspired by <ExternalLink href={p.inspiration.url}><u>{p.inspiration.label}</u></ExternalLink>, {p.inspiration.context}.</p>}{p.details?.length ? <ul className="project-details-list">{p.details.map(detail=><li key={detail}>{detail}</li>)}</ul> : null}{p.planned && <p>Planned project.</p>}{p.stack.length>0 && <Tags items={p.stack}/>}<div className="actions">{p.live && <ExternalLink className="button primary" href={p.live}>Open project</ExternalLink>}{p.github && <ExternalLink className="button" href={p.github}>Source code</ExternalLink>}</div></div>}
      {count>0 && <div className="gallery">
        <div className="gallery-image"><img src={gallery.images[index]} alt={gallery.title+" preview "+(index+1)+" of "+count}/></div>
        <div className="gallery-controls">
          {count>1 && <button type="button" className="button arrow" onClick={()=>step(-1)} aria-label="Previous image">Previous</button>}
          <span aria-live="polite"> {index+1} / {count} </span>
          {count>1 && <button type="button" className="button arrow" onClick={()=>step(1)} aria-label="Next image">Next</button>}
          <ExternalLink className="text-button full-image" href={gallery.images[index]}>Full image</ExternalLink>
        </div>
        {count>1 && <div className="thumbnail-strip" aria-label="Choose an image">{gallery.images.map((src,i)=><button type="button" className={i===index?"selected":""} key={src} aria-label={"View image "+(i+1)} aria-pressed={i===index} onClick={()=>setIndex(i)}><img loading="lazy" src={src} alt=""/></button>)}</div>}
      </div>}
    </div>
  </dialog>
}
function LogoMark({mark, className=""}: {mark:BrandMark;className?:string}) {
  const [failed,setFailed]=useState(false);
  return <span className={"brand-mark "+className+(mark.file&&!failed?" has-logo"+(mark.tone?" mark-"+mark.tone:""):" monogram")} aria-hidden="true">{mark.file&&!failed ? <img src={assetPath("/images/"+mark.file)} alt="" loading="lazy" onError={()=>setFailed(true)}/> : mark.initials}</span>;
}
function ProjectCard({project,onOpen,compact=false}: {project:Project;onOpen:(g:Gallery)=>void;compact?:boolean}) {
  const show=()=>onOpen({title:project.title,images:project.images,project});
  return <article className={"project-card"+(compact?" compact":"")+(project.planned?" planned":"")+(project.featured?" is-featured":"")}>
    <button type="button" className="project-main" onClick={show} aria-label={"View "+project.title+" details"}>
      {project.images.length>0 ? <div className="project-thumb"><img src={project.images[0]} alt="" loading="lazy"/></div> : <div className="project-thumb placeholder" aria-hidden="true"><LogoMark mark={project.mark||{initials:"PR"}} className="large-mark"/></div>}
      <div className="project-copy"><div className="project-overline"><span className="project-category">{project.planned?"Planned":project.category}</span>{project.featured && <span className="featured-label">Featured</span>}</div><div className="project-title-line">{!!project.images.length && project.mark && <LogoMark mark={project.mark}/>}<h3>{project.title}</h3></div><p>{project.subtitle}</p>{!compact && <><span className="project-tech">{project.stack.slice(0,3).join(" · ")}</span><span className="project-date">{project.dateLabel||"Date not specified"}</span></>}</div>
    </button>
    {!compact && (project.live || project.github || !project.planned) && <div className="project-actions">{project.live && <ExternalLink href={project.live}>Live site</ExternalLink>}{project.github && <ExternalLink href={project.github}>GitHub</ExternalLink>}<button className="text-button" type="button" onClick={show}>{project.images.length? "Details & previews ("+project.images.length+")":"Details"}</button></div>}
  </article>
}
function MonetNote() {
  return <p className="monet-note">The background is <ExternalLink href="https://publications.artic.edu/node/135551"><em>The Artist’s House at Argenteuil</em> (1873)</ExternalLink> by Claude Monet, one of my favorite artists. He painted around 180 canvases during his nearly seven years in Argenteuil.</p>;
}
function FeaturedNewspaper({onOpen}: {onOpen:(g:Gallery)=>void}) {
  const paper=projects[4];
  const openDetails=()=>onOpen({title:paper.title,images:paper.images,project:paper});
  return <section className="surface passion-feature" aria-labelledby="passion-project-title">
    <div className="passion-copy">
      <div className="eyebrow">Featured passion project · Digital newspapers</div>
      <h2 id="passion-project-title">The Ti Times</h2>
      <p>{paper.description}</p>
      {paper.inspiration && <p>Originally inspired by <ExternalLink href={paper.inspiration.url}><u>{paper.inspiration.label}</u></ExternalLink>, {paper.inspiration.context}.</p>}
      <ul className="passion-highlights">
        <li><strong>Daily briefing</strong> Curated news, research, career alerts, and source context.</li>
        <li><strong>My Desk</strong> Personal planning, travel, saved reading, and optional Google integrations.</li>
        <li><strong>Learning & tools</strong> Interactive labs, practical utilities, and reader-specific experiences.</li>
      </ul>
      <div className="actions">
        <ExternalLink className="button primary" href={paper.live!}>Read The Ti Times</ExternalLink>
        <button className="button" type="button" onClick={openDetails}>Project details</button>
        <ExternalLink className="text-button" href={projects[5].live!}>Companion edition</ExternalLink>
      </div>
    </div>
    <button className="passion-preview" type="button" aria-label="View The Ti Times screenshots and project details" onClick={openDetails}>
      <img src={paper.images[0]} alt="Preview of The Ti Times digital newspaper" loading="lazy"/>
      <span>View project screenshots</span>
    </button>
  </section>;
}
function Overview({onOpen}: {onOpen:(g:Gallery)=>void}) {
  const featured = projects.filter(p=>p.featured && p.title!=="The Ti Times");
  return <>
    <section className="hero-panel">
      <div className="hero-copy">
        <div className="eyebrow">Computer science · Cyber · Climbing</div>
        <h1>Tiana Schwarz</h1>
        <p className="hero-role">MRT-C Mission Analyst <span>·</span> Sustainment Cyber Test Engineer</p>
        <p className="hero-intro">Computer science graduate with a background in cyber mission analysis, cybersecurity test and evaluation, software, automation, and technical documentation.</p>
        <p className="hero-location">Colorado Springs, CO</p>
        <div className="hero-actions"><ExternalLink className="button primary" href={resumes[0].file}>Technical résumé</ExternalLink><a className="button secondary" href="#projects">Projects</a><a href="#resumes" className="text-button">All résumés</a></div>
      </div>
      <div className="portrait"><Portrait/></div>
    </section>
    <div className="credential-band">
      <a href="#credentials"><span className="small-dot"></span>CompTIA Security+</a><a href="#credentials">DoD IAT Level II</a><a href="#experience">B.S. Computer Science, Cum Laude</a><a href="#credentials">Active TS/SCI Clearance</a>
    </div>
    <FeaturedNewspaper onOpen={onOpen}/>
    <div className="overview-grid">
      <section className="surface overview-career">
        <SectionTitle title="Experience" link="Full experience" href="#experience"/>
        {briefRoles.map(role=><div key={role.title} className="role-row"><div className="role-marker" aria-hidden="true"></div><div><h3>{role.title}</h3><p className="muted">{role.org} <span>·</span> {role.dates}</p><p>{role.summary}</p></div></div>)}
      </section>
      <section className="surface overview-other">
        <SectionTitle title="Beyond the desk" link="About" href="#about"/>
        <p>I routeset, coach climbers, and build systems for the people and communities I care about.</p>
        <MonetNote/>
        <div className="quick-links"><a href="#credentials"><strong>USA Climbing</strong><span>Level 1 Routesetter · Level 2 Coach</span></a><a href="#climbing"><strong>Competitive climbing</strong><span>Results and photo highlights</span></a><a href="#community"><strong>Community & service</strong><span>Mentorship and inclusive recreation</span></a></div>
      </section>
    </div>
    <section className="featured-section"><SectionTitle title="Other selected projects" link="All projects" href="#projects"/><div className="featured-grid">{featured.map(p=><ProjectCard key={p.title} project={p} onOpen={onOpen} compact/>)}</div></section>
  </>;
}
type CatalogSort = "featured"|"newest"|"oldest"|"az"|"za"|"category";
type CatalogState = {query:string;category:string;date:string;sort:CatalogSort;kind:string};
type CatalogEntry<T> = {item:T;title:string;category:string;date?:string;kind?:string;featured?:boolean;keywords:string[]};
const catalogDefaults = (featured=false):CatalogState=>({query:"",category:"All",date:"All time",sort:featured?"featured":"newest",kind:"All"});
const catalogDateMatches = (date:string|undefined,filter:string) => {
  if(filter==="All time")return true;
  if(filter==="Date not specified")return !date;
  if(filter==="Last 12 months") { const cutoff=new Date();cutoff.setFullYear(cutoff.getFullYear()-1);return !!date && dateValue(date)>=cutoff.getTime(); }
  return date?.startsWith(filter)===true;
};
function catalogResults<T>(items:CatalogEntry<T>[],state:CatalogState) {
  const words=state.query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const nameSort=(a:CatalogEntry<T>,b:CatalogEntry<T>)=>a.title.localeCompare(b.title,"en",{sensitivity:"base"});
  return items.filter(e=>(state.category==="All"||e.category===state.category) && (state.kind==="All"||e.kind===state.kind) && catalogDateMatches(e.date,state.date) && words.every(word=>[e.title,e.category,e.kind,e.date,...e.keywords].filter(Boolean).join(" ").toLocaleLowerCase().includes(word))).sort((a,b)=>{
    if(state.sort==="az")return nameSort(a,b);
    if(state.sort==="za")return nameSort(b,a);
    if(state.sort==="category")return a.category.localeCompare(b.category)||nameSort(a,b);
    if(state.sort==="featured"){
      if(!!a.featured!==!!b.featured)return a.featured?-1:1;
      const priority=["The Ti Times","The Solafliy Times","SCC SOP Hub","Battle of Brawn"];
      if(a.featured&&b.featured)return (priority.indexOf(a.title)===-1?99:priority.indexOf(a.title))-(priority.indexOf(b.title)===-1?99:priority.indexOf(b.title))||nameSort(a,b);
    }
    if(!a.date||!b.date)return a.date?-1:b.date?1:nameSort(a,b);
    return (state.sort==="oldest"?a.date.localeCompare(b.date):b.date.localeCompare(a.date))||nameSort(a,b);
  });
}
function CatalogFilters<T>({entries,state,setState,label,categoryLabel="Category",kindLabel,featured=false,count}: {entries:CatalogEntry<T>[];state:CatalogState;setState:(s:CatalogState)=>void;label:string;categoryLabel?:string;kindLabel?:string;featured?:boolean;count:number}) {
  const options=(values:(string|undefined)[])=>Array.from(new Set(values.filter((v):v is string=>!!v))).sort((a,b)=>a.localeCompare(b));
  const years=options(entries.map(e=>e.date?.slice(0,4))).reverse();
  const update=<K extends keyof CatalogState>(key:K,value:CatalogState[K])=>setState({...state,[key]:value});
  const kinds=options(entries.map(e=>e.kind));
  const defaults=catalogDefaults(featured);
  const dirty=(Object.keys(defaults) as (keyof CatalogState)[]).some(k=>state[k]!==defaults[k]);
  return <section className="catalog-filters surface" aria-label={label+" filters"}>
    <div className="catalog-filter-grid">
      <label className="catalog-search"><span>Search {label.toLowerCase()}</span><input type="search" value={state.query} onChange={e=>update("query",e.target.value)} placeholder="Search names, keywords, or details"/></label>
      <label><span>{categoryLabel}</span><select aria-label={categoryLabel} value={state.category} onChange={e=>update("category",e.target.value)}><option value="All">All categories</option>{options(entries.map(e=>e.category)).map(v=><option key={v}>{v}</option>)}</select></label>
      {kindLabel && <label><span>{kindLabel}</span><select aria-label={kindLabel} value={state.kind} onChange={e=>update("kind",e.target.value)}><option value="All">{kindLabel==="Issuer"?"All issuers":"All types"}</option>{kinds.map(v=><option key={v}>{v}</option>)}</select></label>}
      <label><span>Date</span><select aria-label="Date" value={state.date} onChange={e=>update("date",e.target.value)}><option>All time</option><option>Last 12 months</option>{years.map(y=><option key={y}>{y}</option>)}{entries.some(e=>!e.date)&&<option>Date not specified</option>}</select></label>
      <label><span>Sort by</span><select aria-label="Sort by" value={state.sort} onChange={e=>update("sort",e.target.value as CatalogSort)}>{featured&&<option value="featured">Featured first</option>}<option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option><option value="category">Category A–Z</option></select></label>
    </div>
    <div className="catalog-filter-footer"><span role="status">{count} of {entries.length} {label.toLowerCase()}</span>{dirty && <button type="button" className="text-button" onClick={()=>setState(catalogDefaults(featured))}>Clear filters</button>}</div>
  </section>;
}
function ProjectsPage({onOpen}: {onOpen:(g:Gallery)=>void}) {
  const [state,setState]=useState(()=>catalogDefaults(true));
  const entries=projects.map(p=>({item:p,title:p.title,category:p.field||p.category,date:p.sortDate,kind:p.featured?"Featured":p.planned?"Planned":"Other projects",featured:p.featured,keywords:[p.category,p.subtitle,p.description,p.dateLabel||"",...(p.details||[]),...p.stack]}));
  const filtered=catalogResults(entries,state);
  return <><PageHeading title="Projects" detail="Software, research, competition systems, archives, and personal experiments."/><CatalogFilters entries={entries} state={state} setState={setState} label="Projects" categoryLabel="Job category" kindLabel="Project type" featured count={filtered.length}/><div className="project-grid">{filtered.map(({item:p})=><ProjectCard key={p.title} project={p} onOpen={onOpen}/>)}</div>{filtered.length===0 && <p className="empty">No matching projects. Try clearing the filters.</p>}</>;
}
function TimelineEntry({item,compact=false}: {item:TimelineItem;compact?:boolean}) {
  return <article className={"timeline-entry surface"+(compact?" timeline-compact":"")} key={item.id}>
    <div className="timeline-date">{item.date}<span>{item.type==="work"?"Professional":item.type==="research"?"Research":item.type}</span></div>
    <div>
      <p className="eyebrow">{item.organization}</p><h2>{item.title}</h2>
      {item.location && <span className="muted">{item.location}</span>}
      <p>{item.summary}</p>
      {!compact && <Tags items={item.tags}/>}
      {item.links?.length ? <div className="actions timeline-links">{item.links.map(link=><ExternalLink key={link.url} className="text-button" href={link.url}>{link.label}</ExternalLink>)}</div>:null}
      {item.details?.length ? <details className="inline-details"><summary>Responsibilities</summary><ul>{item.details.map(detail=><li key={detail}>{detail}</li>)}</ul></details>:null}
    </div></article>;
}
function ExperiencePage() {
  const sorted=[...timeline].sort((a,b)=>b.sortDate.localeCompare(a.sortDate));
  const recent=sorted.filter(item=>item.type==="work"&&!item.earlier);
  const earlier=sorted.filter(item=>item.earlier);
  const milestones=sorted.filter(item=>item.type==="certification"||item.type==="education");
  return <><PageHeading title="Experience" detail="Professional and research experience, ordered by most recent activity."/>
    <div className="actions page-actions"><ExternalLink className="button primary" href={resumes[0].file}>Technical résumé</ExternalLink><a className="button" href="#resumes">All résumés</a></div>
    <div className="timeline-list">{recent.map(item=><TimelineEntry key={item.id} item={item}/>)}</div>
    <details className="surface collection experience-collection"><summary>Earlier experience &amp; research <span>({earlier.length})</span></summary>
      <div className="timeline-list">{earlier.map(item=><TimelineEntry key={item.id} item={item} compact/>)}</div>
    </details>
    <details className="surface collection experience-collection"><summary>Education &amp; certifications <span>({milestones.length})</span></summary>
      <div className="timeline-list">{milestones.map(item=><TimelineEntry key={item.id} item={item} compact/>)}</div>
      <a className="text-button" href="#credentials">All credentials</a>
    </details>
  </>;
}
function ResumesPage() {
  return <><PageHeading title="Résumés" detail="Technical engineering and climbing-focused versions."/><div className="resume-grid">{resumes.map(r=><article className="surface resume-card" key={r.title}><span className="eyebrow">{r.label}</span><h2>{r.title} résumé</h2><p>{r.description}</p><div className="actions"><ExternalLink className="button primary" href={r.file}>View PDF</ExternalLink><a className="button" href={r.file} download>Download</a></div><ResumePreview preview={r.preview} file={r.file} title={r.title}/></article>)}</div></>;
}
function ResumePreview({file,title,preview}: Pick<Resume, "file" | "title" | "preview">) {
  const [open,O]=useState(false);
  return <details className="inline-details" onToggle={e=>O(e.currentTarget.hasAttribute("open"))}><summary>Preview résumé</summary>{open && (preview ?
    <ExternalLink href={file}><img className="pdf-preview" src={preview} width={1461} height={1890} alt={title+" résumé preview. Open full PDF"}/></ExternalLink> :
    <iframe className="pdf-preview" src={file+"#toolbar=0&navpanes=0&view=FitH"} title={title+" résumé PDF preview"} loading="lazy"/>)}</details>;
}
function RecordRow({title,meta,dateLabel,body,children,mark,thumbnail}: {title:string;meta:string;dateLabel?:string;body:string;children?:React.ReactNode;mark?:BrandMark;thumbnail?:{file:string;url:string;archiveUrl?:string}}) {
  const row = <details className="record-row"><summary className={dateLabel?"dated-summary":undefined}><div className="record-heading">{mark&&!thumbnail&&<LogoMark mark={mark}/>}<div className="record-heading-text"><h2>{title}</h2><p>{meta}</p></div></div>{dateLabel && <span className="record-date">{dateLabel}</span>}<span className="record-plus" aria-hidden="true">+</span></summary><div className="record-detail"><p>{body}</p>{children}</div></details>;
  return thumbnail ? <article className="article-record"><a className="article-thumbnail" href={thumbnail.url} target="_blank" rel="noopener noreferrer" aria-label={`Read ${title} on the publisher’s website (opens in a new tab)`}><img src={assetPath("/images/"+thumbnail.file)} alt={`${title} article preview`} loading="lazy"/><span>{thumbnail.archiveUrl?"Read Original Article":"Read Article"} <span aria-hidden="true">↗</span></span></a><div className="article-record-content">{row}{thumbnail.archiveUrl&&<div className="article-archive-actions"><ExternalLink className="article-archive-link" href={thumbnail.archiveUrl}>Archived copy <span aria-hidden="true">↗</span></ExternalLink><span className="article-archive-hint">Print or download</span></div>}</div></article> : row;
}
function Filters({search,setSearch,time,setTime,category,setCategory,categories}: {search:string;setSearch:(s:string)=>void;time:Timeframe;setTime:(t:Timeframe)=>void;category?:string;setCategory?:(s:string)=>void;categories?:string[]}) {
  return <div className="toolbar"><label className="search"><span>Search entries</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search entries"/></label>{categories && <label className="select-field"><span>Category</span><select value={category} onChange={e=>setCategory?.(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>}<label className="select-field"><span>Timeframe</span><select value={time} onChange={e=>setTime(e.target.value as Timeframe)}><option>All Time</option><option>Last 12 Months</option></select></label></div>;
}
const matches = (query:string, ...fields:(string|undefined)[]) => fields.join(" ").toLowerCase().includes(query.trim().toLowerCase());
function credentialCategory(c:Credential) {
  if(c.issuer==="CompTIA"||c.issuer==="Telstra / Forage")return "Cybersecurity";
  if(c.title.includes("Routesetting")||c.title.includes("Routesetter"))return "Routesetting";
  if(c.issuer==="USA Climbing")return "Coaching";
  if(c.issuer==="National CPR Foundation")return "Health & safety";
  return "Design & technical tools";
}
// CompTIA and SketchUp marks are sourced from https://github.com/simple-icons/simple-icons.
function organizationMark(source:string):BrandMark {
  const marks:[string,BrandMark][]=[
    ["USA Climbing",{initials:"USAC",file:"usaclimbing-logo.png"}],["USAC Database",{initials:"USAC",file:"usaclimbing-logo.png"}],
    ["The Impact Driver",{initials:"ID",file:"impactdriver.png"}],["Climbing Business Journal",{initials:"CBJ",file:"climbingbusinessjournal.png"}],
    ["The Scribe",{initials:"SC",file:"the-scribe.png"}],["The Denver Post",{initials:"DP",file:"denverpost.png"}],
    ["Climbing Magazine",{initials:"CM",file:"climbing-magazine.png"}],["Colorado Space Grant Consortium",{initials:"CSG",file:"csgc.jpeg"}],
    ["CompTIA",{initials:"CT",file:"comptia-icon.svg"}],["National CPR Foundation",{initials:"CPR"}],["Telstra / Forage",{initials:"TF"}],["SketchUp",{initials:"SU",file:"sketchup-icon.svg"}],
    ["UCCS",{initials:"UCCS",file:"uccs-logo.webp",tone:"app"}],["CHSAA",{initials:"CHS"}],["American Mock Trial Association",{initials:"AMTA",file:"amta-logo.webp",tone:"black"}],
    ["Reinvented Magazine",{initials:"RM"}],["SkyView Academy",{initials:"SA",file:"skyview-logo.webp",tone:"light"}],["Vail Daily",{initials:"VD"}],["Athletic.net",{initials:"AN"}],
    ["MileSplit Colorado",{initials:"MS"}],["Colorado Preps",{initials:"CP"}],["Colorado Community Media",{initials:"CCM"}]
  ];
  return marks.find(([key])=>source.startsWith(key))?.[1]||{initials:source.split(/\s+/).slice(0,3).map(w=>w[0]).join("").toUpperCase()};
}
function CredentialsPage({onOpen}: {onOpen:(g:Gallery)=>void}) {
  const [state,setState]=useState(()=>catalogDefaults());
  const entries=credentials.map(c=>({item:c,title:c.title,category:credentialCategory(c),date:c.sortDate,kind:c.issuer,keywords:[c.issuer,c.detail,c.date,c.validity||""]}));
  const items=catalogResults(entries,state);
  return <><PageHeading title="Credentials" detail="Cybersecurity, coaching, routesetting, and ongoing professional development."/><CatalogFilters entries={entries} state={state} setState={setState} label="Credentials" categoryLabel="Job category" kindLabel="Issuer" count={items.length}/><div className="record-list">{items.map(({item:c,category})=><RecordRow key={c.title} title={c.title} mark={organizationMark(c.issuer)} meta={[c.issuer,category,c.validity].filter(Boolean).join(" · ")} dateLabel={c.date} body={c.detail}><PhotoButton title={c.title} images={c.images} onOpen={onOpen}/></RecordRow>)}</div>{items.length===0 && <p className="empty">No matching credentials. Try clearing the filters.</p>}</>;
}
function recognitionKind(c:Recognition) {
  if(c.dateLabel.startsWith("Upcoming"))return "Upcoming";
  if(c.dateLabel.startsWith("Published")||c.dateLabel.startsWith("Publication date"))return "Articles & media";
  return "Honors & records";
}
function RecognitionPage({onOpen}: {onOpen:(g:Gallery)=>void}) {
  const [state,setState]=useState(()=>catalogDefaults());
  const entries=recognition.map(c=>({item:c,title:c.title,category:c.category,date:c.sortDate,kind:recognitionKind(c),keywords:[c.source,c.description,c.dateLabel]}));
  const items=catalogResults(entries,state);
  return <><PageHeading title="Recognition & articles" detail="Writing, media features, academic honors, and competition results."/><CatalogFilters entries={entries} state={state} setState={setState} label="Entries" kindLabel="Entry type" count={items.length}/><div className="record-list">{items.map(({item:c})=><RecordRow key={c.title} title={c.title} mark={organizationMark(c.title.startsWith("Track & Field Awards · SkyView Academy") ? "SkyView Academy" : c.source)} meta={c.category+" · "+c.source} dateLabel={c.dateLabel} body={c.description} thumbnail={c.articleThumbnail&&c.url?{file:c.articleThumbnail,url:c.url,archiveUrl:c.archiveUrl}:undefined}><div className="actions">{c.url && <ExternalLink className="text-button" href={c.url}>Read source</ExternalLink>}<PhotoButton title={c.title} images={c.images} onOpen={onOpen}/></div></RecordRow>)}</div>{items.length===0 && <p className="empty">No matching entries. Try clearing the filters.</p>}<details className="surface collection"><summary>Featured publications & organizations <span>({partnerLogos.length})</span></summary><p className="muted">Each entry identifies my relationship with the organization; logos do not imply endorsement.</p><div className="organization-list">{partnerLogos.map(o=><div className="organization-row" key={o.name}><img src={assetPath("/images/"+o.file)} loading="lazy" alt=""/><div><strong>{o.name}</strong><p>{o.context}</p></div>{o.url && <ExternalLink className="text-button" href={o.url}>Source</ExternalLink>}</div>)}</div></details></>;
}
const associations = [
  "UCCS Climbing Club · Founder & President","USA Climbing · Athlete, Coach, and Routesetter","Escape Climbing · Escape Athlete","Society of Women Engineers (SWE)","Colorado Space Business Roundtable (CSBR) · Alumni Ambassador","Aerospace States Association (ASA)","AMTA Mock Trial · Outstanding Witness","American Institute of Aeronautics and Astronautics (AIAA)","Asian Vibes in Denver (AVID)","Centura Diversity & Inclusion Council","Colorado Space Grant Consortium (COSGC)","Fellowship of Christian Athletes (FCA)","Phi Alpha Delta (P.A.D.)","Springs Rescue Mission · Volunteer","UCCS Pre-Health Society","UCCS Pre-Law Society"
];
function CommunityPage({onOpen}: {onOpen:(g:Gallery)=>void}) {
  const [search,S]=useState("");const [time,T]=useState<Timeframe>("All Time");
  const items=newestFirst(recentOnly(communityItems,time)).filter(c=>matches(search,c.title,c.category,c.organization,c.description,c.dateLabel));
  return <><PageHeading title="Community" detail="Volunteer service, STEM outreach, healthcare access, and inclusive recreation."/><Filters search={search} setSearch={S} time={time} setTime={T}/><div className="record-list">{items.map(c=><RecordRow key={c.title} title={c.title} mark={c.organization?.startsWith("UCCS")?organizationMark("UCCS"):undefined} meta={c.category} dateLabel={c.dateLabel} body={c.description}>{c.organization && <p className="muted">{c.organization}</p>}<div className="actions"><PhotoButton title={c.title} images={c.images} onOpen={onOpen}/>{c.links?.map(l=><ExternalLink key={l.url} className="text-button" href={l.url}>{l.label.replace(/\s*↗$/,"")}</ExternalLink>)}{c.url && <ExternalLink className="text-button" href={c.url}>{(c.linkLabel||"Learn more").replace(/\s*↗$/,"")}</ExternalLink>}</div></RecordRow>)}</div>{items.length===0 && <p className="empty">No matching activities.</p>}<details className="surface collection"><summary>Associations & organizations <span>({associations.length})</span></summary><ul className="association-list">{associations.map(a=><li key={a}>{a}</li>)}</ul></details></>;
}
const aboutPhotos=["aboutme-climbing1-.jpg","aboutme-climbing2-.jpg","aboutme-climbing-3.jpg","aboutme-routesetting-3.jpg","about me setting 1.jpg","about me setting 2.jpg","2026-07-15+BoardReport.jpg","2026-08-31-climbing-magazine.jpg"];
const competitionPhotos=["2025-09-25+MBP-1.jpg","2025-09-25+MBP-2.jpg","2025-09-25+MBP-3.jpg","2025-12-06+purepressure-1.jpg","2025-12-06+purepressure-2.jpg","2025-12-06+purepressure-3.jpg","2026-01-31-NYR-Arizona.jpg","2025-08-02+HTC-1.jpg","2025-08-02+HTC-3.jpg","2025-08-02+HTC-4.jpg"];
function ClimbingPage({onOpen}: {onOpen:(g:Gallery)=>void}) {
  return <><PageHeading title="Climbing" detail="Athlete, USA Climbing Level 1 Routesetter, and Level 2 Youth Coach."/><div className="surface climbing-intro"><h2>Climbing, coaching, and routesetting</h2><p>I’m passionate about mentorship, creating opportunities for people to grow through climbing, and making the sport more accessible. I've climbed up to V11, flashed multiple V10s, and am a board climber at heart.</p><div className="actions"><ExternalLink className="button" href="https://usac.climb8a.com/climber/29690465">USAC athlete profile</ExternalLink><a className="button" href="#credentials">Certifications</a><PhotoButton title="Climbing, coaching, and routesetting" images={aboutPhotos} onOpen={onOpen}/></div></div><section className="surface climbing-block"><SectionTitle title="Competition record"/><p className="muted">Collegiate and open competitions. Entries with missing details are still being updated.</p><div className="actions gallery-links"><PhotoButton title="Competition highlights" images={competitionPhotos} onOpen={onOpen}/><PhotoButton title="Heart and Soul 2025" images={["heart and soul 2025.jpg"]} onOpen={onOpen}/><PhotoButton title="BFL6 2026" images={["BFL 2026.jpg"]} onOpen={onOpen}/></div><details className="inline-details competition"><summary>All competition results ({climbingCompetitions.length})</summary><div className="competition-table-wrap"><table><thead><tr><th>Date</th><th>Competition</th><th>Location</th><th>Qualifiers</th><th>Finals</th></tr></thead><tbody>{competitionsNewestFirst.map((event,i)=><tr key={event.name+i}><td>{event.date}</td><td><strong>{event.name}</strong>{event.note&&<small>{event.note}</small>}{event.url&&<ExternalLink href={event.url}>Results</ExternalLink>}</td><td>{event.location}</td><td>{event.qualifiers}</td><td>{event.finals}</td></tr>)}</tbody></table></div></details></section><a className="button" href="#recognition">Climbing recognition & media →</a></>;
}
function AboutPage({onOpen}: {onOpen:(g:Gallery)=>void}) {
  return <><PageHeading title="About me"/><section className="surface about-panel"><div className="about-copy"><p>I studied computer science at UCCS and now work in cyber mission analysis. I love figuring out how systems connect, troubleshooting problems, and using technical documentation to make complicated information easier to understand. My background spans engineering, cybersecurity, healthcare, research, and climbing.</p><p>Building creative and useful projects is one of my favorite ways to give back to the climbing community. I love mentoring, coaching, and routesetting, and accessibility is central to how I think about movement. I want climbers with different strengths, body types, and experience levels to have opportunities to learn and progress. Whether I’m improving a technical process, building a resource, or setting a boulder, I like leaving things better than I found them.</p><p>I’m a board climber at heart. I’ve climbed up to V11 and flashed multiple V10s. Being featured in Tension Climbing’s Board Report meant a lot to me. I also love cooking and trying Asian and French food.</p><MonetNote/><details className="inline-details"><summary>My routesetting journey</summary><p>I proactively seek opportunities to learn from routesetters and other setting teams through clinics, commercial setting, and competitions. In July 2026, I set commercially at First Ascent Block 37 in Chicago while learning from routesetter Brit Booth. I have also learned from Holly Chen at The Spot Denver and set a citizens' boulder for the Death Moth competition in January 2026. Brad Weaver, an Olympic and IFSC (now World Climbing) competition routesetter, has generously offered guidance as I begin my routesetting journey. I'm deeply appreciative of his support, the knowledge shared by other setters, and the continued encouragement and experience of my home gym's routesetting team.</p><p><ExternalLink href="https://www.instagram.com/p/DbGk6XglvJX/?img_index=6&xtok=MTh3N2dyaHp3ZHpwZw==">Tension Climbing Board Report feature</ExternalLink></p></details><div className="actions"><PhotoButton title="Climbing, coaching, and routesetting" images={aboutPhotos} onOpen={onOpen}/><a className="button" href="#climbing">Climbing profile</a><a className="button" href="#community">Community</a></div></div><div className="about-aside"><Portrait/><blockquote>“Further up and further in!”<cite>C. S. Lewis, <em>The Last Battle</em></cite></blockquote><ContactLinks/></div></section></>;
}
export default function App() {
  const [page,setPage]=useState<Page>(getPage);
  const [gallery,G]=useState<Gallery|null>(null);
  const mainRef=useRef<HTMLElement>(null);
  useEffect(()=>{const handle=()=>{setPage(getPage());G(null);window.scrollTo(0,0);};window.addEventListener("hashchange",handle);return ()=>window.removeEventListener("hashchange",handle)},[]);
  const label=navigation.find(n=>n.id===page)?.label||"Overview";
  useEffect(()=>{document.title=(page==="overview"?"Tiana Schwarz | Personal Portfolio":label+" | Tiana Schwarz");},[page,label]);
  let content:React.ReactNode;
  switch(page){
    case "projects":content=<ProjectsPage onOpen={G}/>;break;
    case "experience":content=<ExperiencePage/>;break;
    case "resumes":content=<ResumesPage/>;break;
    case "credentials":content=<CredentialsPage onOpen={G}/>;break;
    case "recognition":content=<RecognitionPage onOpen={G}/>;break;
    case "community":content=<CommunityPage onOpen={G}/>;break;
    case "climbing":content=<ClimbingPage onOpen={G}/>;break;
    case "about":content=<AboutPage onOpen={G}/>;break;
    default:content=<Overview onOpen={G}/>;
  }
  return <div className="site-shell">
    <div className="art-background" aria-hidden="true"/>
    <a className="skip-link" href="#main-content" onClick={e=>{e.preventDefault();mainRef.current?.focus()}}>Skip to content</a>
    <aside className="sidebar">
      <a className="brand" href="#overview"><span>Tiana Schwarz<small>Personal portfolio</small></span></a>
      <nav className="nav-links" aria-label="Portfolio sections">{navigation.map(n=><a key={n.id} href={"#"+n.id} aria-current={page===n.id?"page":undefined} className={page===n.id?"active":""}>{n.label}</a>)}</nav>
      <div className="sidebar-bottom"><span className="location"><span className="small-dot"></span>Colorado Springs, CO</span><ContactLinks/></div>
    </aside>
    <div className="main-shell"><main ref={mainRef} tabIndex={-1} id="main-content" className="page-content" key={page}>{content}</main>
      <footer><span>© 2026 Ti Schwarz</span><ContactLinks/><ExternalLink href="https://www.artic.edu/artworks/16554">Background: Claude Monet, The Artist’s House at Argenteuil</ExternalLink></footer>
    </div>
    {gallery && <GalleryDialog key={gallery.title} gallery={gallery} onClose={()=>G(null)}/>}
  </div>
}

