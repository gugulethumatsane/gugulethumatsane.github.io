// ============================================================
//  EDIT YOUR CONTENT HERE. Every section of the site reads from this file.
//  Tip: each piece of text must stay on ONE line inside its "quotes".
//  For a new paragraph, add a new "..." item to the list instead of pressing Enter.
//  Anything in [square brackets] is a placeholder to replace with your real details.
// ============================================================

export const profile = {
  name: "Gugulethu Matsane",
  wordmark: "GUGULETHU.",
  tagline: "DATA ANALYST / 2027",
  email: "nonhlanhlagugulethu14@gmail.com",
  phone: "+27 78 504 5340",
  github: "https://github.com/gugulethumatsane",
  linkedin: "https://linkedin.com/in/gugulethu-matsane",
  location: "Johannesburg, RSA",
};

export const intro = {
  label: "DATA ANALYST · JOHANNESBURG",
  headline: "I turn messy data into clear decisions.",
  text:
    "I'm Gugulethu, a data analyst who can also build the tools people use to act on the results. I clean and analyse data, find what matters, and present it so businesses can decide with confidence.",
  focus: ["Data Analysis", "Dashboards & Reporting", "Full-Stack Web Apps"],
  cta: "SEE MY CASE STUDIES ↓",
};

export const about = {
  paragraphs: [
    "I'm a data analyst with a background in Physics, Mathematics and Computer Science at the University of the Western Cape. That training gave me an analytical, evidence-first way of working: define the question, check the data, then let the numbers speak.",
    "I've applied that in real settings. As a Salesforce CRM trainee at the African Astronomical Society / SAAO, I cleaned and organised 400+ stakeholder records and supported data quality across the system.",
    "My biggest project is Wigify, a multi-vendor wig marketplace I built end to end over more than a year. I developed both the frontend and the backend, from the React interface to the Node.js and MongoDB server, and analysed the marketplace data to score vendors, flag likely scams and identify best-selling products.",
    "What makes me different is that I don't stop at the analysis. I can build the dashboard, the interface or the tool that puts the insight in front of the people who need it.",
    "I'm currently deepening my skills in advanced SQL, Power BI and statistics, and I'm looking for an entry-level data analyst role or internship.",
  ],
  signoff: "Always curious. Always learning. Always building.",
  stats: [
    { value: "1M+", label: "rows of data analysed" },
    { value: "400+", label: "CRM records cleaned" },
    { value: "1", label: "full-stack marketplace built" },
    { value: "2 yrs", label: "working with Python" },
  ],
};

// ------------------------------------------------------------
//  CASE STUDIES: shown in "02 / CASE STUDIES"
//  Each one follows: problem → data → what I did → result.
//  image: upload a screenshot or chart to the /public folder, e.g. "/wigify.png"
//  links: leave out any you don't have yet.
// ------------------------------------------------------------
export const caseStudies = [
  {
    tag: "BIGGEST PROJECT · FULL-STACK · 1+ YEAR",
    title: "Wigify: a full-stack wig marketplace with vendor scoring",
    summary: "My biggest project: a multi-vendor marketplace I built end to end over more than a year, frontend and backend, with data analysis that scores vendors and flags likely scams.",
    image: "/wigify.png",
    problem: "Scams are common in the online hair business. Buyers had no easy way to tell trustworthy vendors from risky ones, and vendors needed a safe place to display and sell their wigs.",
    data: "Marketplace data on vendors, listings, orders and [reviews / other signals you used], stored in MongoDB. [Roughly how many vendors, listings or orders.]",
    approach: "Built the whole platform myself: a React frontend, a secure Node.js and Express API with MongoDB, logins, image uploads and email. Then analysed the marketplace data to define warning signs of scam behaviour, score vendors, and rank vendors and wigs by performance.",
    result: "[What changed: e.g. risky vendors flagged before buyers were affected, top vendors highlighted on the site, a clearer view of best-selling products.]",
    tools: ["React", "Node.js", "Express", "MongoDB", "Python", "pandas"],
    // Full tech stack, shown as a table under the case study
    stack: [
      { layer: "Frontend", items: ["React 19", "Vite", "Tailwind CSS", "Material UI", "React Router", "React Toastify"] },
      { layer: "Backend", items: ["Node.js", "Express 5", "REST API", "Zod validation"] },
      { layer: "Database", items: ["MongoDB Atlas", "Mongoose"] },
      { layer: "Auth & Security", items: ["JWT in httpOnly cookies", "bcrypt password hashing", "Helmet", "CORS", "Rate limiting"] },
      { layer: "Media & Email", items: ["Cloudinary image hosting", "Multer uploads", "Nodemailer"] },
      { layer: "Data Analysis", items: ["Python", "pandas", "Vendor scoring"] },
      { layer: "Testing & Tools", items: ["Supertest", "ESLint", "Morgan logging", "Git & GitHub"] },
    ],
    links: [{ label: "Live site", url: "https://gugulethumatsane.github.io/Wigs/" }], // change to https://www.wigify.com when your domain is live
  },
  {
    tag: "RESEARCH PROJECT · UWC · MAY – NOV 2026",
    title: "Measuring a faint signal in real radio-telescope data",
    summary: "Third-year physics research: estimating the 21cm power spectrum from public MeerKLASS data (MeerKAT telescope) and testing how noise, masking, resolution and contamination change the result.",
    image: "/meerklass-map.png",
    problem: "The cosmological signal in 21cm intensity maps is faint and buried under instrument noise and much brighter foreground emission. The question was how reliably it can be measured, and which processing steps change the answer.",
    data: "The first public MeerKLASS data release from the MeerKAT telescope (2019): a 3D brightness-temperature cube of 133 × 41 sky pixels × 250 frequency channels (970.9–1023.0 MHz, redshift 0.39–0.46), plus a hit map and a survey mask.",
    approach: "Adapted the open-source MeerPower pipeline in Python: validated each step, compared full vs. masked sky, smoothed the maps with different beam widths, removed foregrounds with PCA, estimated signal loss with a transfer function from simulations, and compared measured noise with the theoretical prediction. Supervised by the UWC Physics Department; individual proposal and report, paired presentation.",
    result: "Before cleaning, the measured power sat several orders of magnitude above the HI model, showing the map is dominated by foregrounds and noise. At one key scale, noise alone was 1.3× the expected signal (4.5× by the theoretical estimate), so that scale is noise-dominated. Foreground cleaning kept only 34–94% of the signal depending on scale, and the survey mask changed the result, so both must be corrected for.",
    tools: ["Python", "NumPy", "SciPy", "Astropy", "Matplotlib", "PCA"],
    links: [
      { label: "Code", url: "https://github.com/gugulethumatsane/Final-year-Physics-Research" },
    ],
  },
  {
    tag: "WORK EXPERIENCE · AfAS / SAAO",
    title: "CRM data quality in Salesforce",
    summary: "Turning a messy stakeholder database into reliable records the team could trust and report on.",
    image: "",
    problem: "Stakeholder records in the CRM were [incomplete, duplicated or inconsistent], which made it hard for staff to find the right contacts and report accurately.",
    data: "400+ stakeholder records in Salesforce.",
    approach: "Audited the records, organised and standardised them, supported Salesforce configuration, and helped staff use the system consistently so the data stayed clean.",
    result: "400+ stakeholder records organised and [what improved for the team: e.g. faster lookups, reliable contact lists, accurate reporting].",
    tools: ["Salesforce", "Excel", "Data Quality"],
    links: [],
  },
  {
    tag: "PERSONAL PROJECT · IN PROGRESS",
    title: "Township fibre: controllable vs. uncontrollable complaints",
    summary: "Separating township fibre complaints caused by billing and plan rules from those caused by outages, cable cuts and weather, and costing the technician call-outs wasted on misclassification.",
    image: "",
    problem: "A fibre operator expanding into eMalahleni townships faced rising complaints and field-support costs. Technicians were being sent out for problems that were really billing issues, such as expired vouchers, while outages and cable theft needed municipal coordination rather than call-centre troubleshooting.",
    data: "A reproducible synthetic dataset generated in Python, modelled on KwaGuqa, Vosman, Lynnville, Empumelelwano and Klarinet: 12,000+ subscribers and 35,000+ ticket and billing events over 12 months, across 5 related tables. Synthetic because fibre operators don't publish subscriber data.",
    approach: "Built the schema in SQL and classified each complaint by matching it against voucher expiry dates and outage windows, then checked the rule against verified root causes. Analysed renewal gaps around salary (25th–1st) and SASSA grant (3rd–5th) cycles, and compared truck rolls per 100 homes for aerial vs. trenched builds.",
    result: "In progress. [Controllable vs. uncontrollable share, avoidable dispatch cost in ZAR, and the grace-period window that best balances reactivation and support tickets.]",
    tools: ["Python", "SQL", "PostgreSQL", "Power BI"],
    links: [
      { label: "Code", url: "https://github.com/gugulethumatsane/Township-Fibre-Rollout-Post-Installation-Retention-Economics" },
    ],
  },
  {
    tag: "SQL PROJECT · IN PROGRESS",
    title: "Ride-hailing safety & operational risk",
    summary: "Finding the trip conditions where driver and rider safety incidents concentrate, and the platform changes that would prevent the most, built entirely in SQL.",
    image: "",
    problem: "A ride-hailing platform saw rising safety incidents affecting drivers and riders. The Trust & Safety team needed to know when and under what trip conditions incidents happen, so it could invest in the changes that reduce risk most.",
    data: "A synthetic dataset generated in SQL (fictional zone types, drivers, riders, trips and incidents over 12 months) plus real SAPS crime statistics by police station for Gauteng as public context. Zones are fictional so no real community is linked to made-up incidents.",
    approach: "Designed the schema with keys, constraints and indexes, then used CTEs, window functions (RANK, LAG, rolling 30-day rates) and conditional aggregation to compare incident rates per 1,000 trips by time of day, payment type, verification status and pickup type, and to measure SOS response times and repeat incidents.",
    result: "In progress. [Share of incidents in platform-influenced conditions, the highest-risk trip conditions, and the interventions ranked by incidents prevented.]",
    tools: ["SQL", "PostgreSQL", "CTEs", "Window Functions"],
    links: [
      // { label: "Code", url: "https://github.com/gugulethumatsane/ride-hailing-safety-sql" },
    ],
  },
];

// Smaller builds, shown under the case studies as "Also built"
export const otherWork = [
  { title: "FoodGo", meta: ["Web application", "React", "Firebase"], link: "" },
];

export const skills = {
  groups: [
    { title: "Data Analysis", items: ["SQL", "Python", "pandas", "NumPy", "Excel", "Matplotlib", "Data Cleaning", "Data Visualisation", "Machine Learning basics"] },
    { title: "Building", items: ["React", "JavaScript", "HTML & CSS", "Tailwind CSS", "Node.js", "Express", "MongoDB", "REST APIs", "Firebase", "Git & GitHub"] },
    { title: "Business Systems", items: ["Salesforce", "CRM Administration", "Data Quality"] },
  ],
  learning: ["Advanced SQL", "Power BI", "Statistics"],
};

// Experience & education, shown in "04 / EXPERIENCE & EDUCATION"
export const experience = [
  {
    period: "1+ year · Ongoing",
    title: "Wigify: Full-Stack Marketplace",
    place: "Personal project",
    note: "Designed and built a multi-vendor wig marketplace end to end: React frontend, Node.js/Express API, MongoDB database, secure logins, image uploads and email, plus data analysis to score vendors and flag likely scams.",
  },
  {
    period: "2026",
    title: "Student Mentor – CHIETA Mentorship Programme",
    place: "University of the Western Cape",
    note: "Mentored second-year students, explained technical concepts and supported structured problem-solving and independent learning.",
  },
  {
    period: "2025",
    title: "Data Analytics Certificate",
    place: "UCT via GetSmarter",
    note: "Training in SQL, data cleaning, analysis, visualisation and communicating data-driven insights.",
  },
  {
    period: "2024 – 2025",
    title: "Salesforce CRM Trainee",
    place: "African Astronomical Society (AfAS) / SAAO",
    note: "Supported CRM administration, organised 400+ stakeholder records and assisted with Salesforce configuration, data quality and staff support.",
  },
  {
    period: "2023 – 2026",
    title: "BSc studies: Physics, Mathematics & Computer Science",
    place: "University of the Western Cape",
    note: "Interdisciplinary studies involving mathematics, computational thinking, scientific problem-solving and programming. One module remains outstanding; the degree has not yet been completed.",
  },
];
