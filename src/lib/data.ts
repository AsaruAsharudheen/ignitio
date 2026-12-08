export interface ServiceItem {
  id: string;
  slug: string;
  num: string;
  category: string;
  tagline: string;
  shortDesc: string;
  fullDesc: string;
  accentColor: string;
  heroImage: string;
  items: string[];
  detailedSections: {
    heading: string;
    content: string;
    points: string[];
  }[];
  deliverables: string[];
  benefits: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "marketing-branding",
    slug: "marketing-branding",
    num: "01",
    category: "Marketing & Branding",
    tagline: "Build a lasting brand identity and reach millions of high-intent buyers.",
    shortDesc: "From comprehensive brand positioning to targeted ROI-focused performance campaigns across search and social channels.",
    fullDesc: "At IGNITIO Marketing Solutions, our Marketing & Branding division transforms businesses into market-leading brand authorities. We unite cutting-edge creative aesthetics with hard data and conversion analytics to maximize customer acquisition and elevate brand loyalty.",
    accentColor: "#008D9B",
    heroImage: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80",
    items: [
      "Brand Strategy & Identity",
      "Logo & Graphic Design",
      "Traditional Marketing",
      "Digital & Social Media Marketing",
      "Program-Based Marketing",
      "Social Media Management",
      "Digital Marketing",
      "SEO & Local SEO",
      "Google Business Profile",
      "Meta & Google Ads",
      "Content Creation",
      "Photography & Videography",
      "Video Editing & Motion Graphics"
    ],
    detailedSections: [
      {
        heading: "Strategic Brand Architecture & Creative Direction",
        content: "A brand is more than just a logo—it is the entire emotional and rational perception customers have of your enterprise. We define your brand archetype, voice, typography, color theory, and corporate identity system so your company speaks with authority.",
        points: [
          "Complete Brand Guidelines & Visual Stylebooks",
          "Distinctive Emblem & Logo Suites (Vector, Print, Digital)",
          "Marketing Collaterals: Brochures, Pitch Decks & Business Cards",
          "Signage, Uniform & Packaging Graphic Direction"
        ]
      },
      {
        heading: "Performance Marketing & Multi-Channel Paid Ads",
        content: "Stop guessing your advertising spend. We build high-converting Meta (Instagram & Facebook) and Google Search & Display funnels calibrated to deliver the lowest Cost-Per-Acquisition (CPA) and highest Return on Ad Spend (ROAS).",
        points: [
          "Laser-targeted Audience Research & Competitor Benchmarking",
          "Dynamic Google Search, Performance Max & YouTube Video Ads",
          "Meta Ads Lead Generation & Retargeting Pipelines",
          "Conversion Rate Optimization (CRO) & A/B Creative Testing"
        ]
      },
      {
        heading: "Organic Search & Local Business Domination",
        content: "Be the number one recommendation when prospective customers search for your products or services. We optimize your local Google Business Profile and website SEO to drive non-stop organic traffic.",
        points: [
          "Google Maps 3-Pack & Local Search Engine Ranking",
          "On-page Keyword Architecture & Schema Markup",
          "Review & Reputation Management Acceleration",
          "High-Quality Content & Motion Graphic Storytelling"
        ]
      },
      {
        heading: "Traditional, Digital & Program-Based Marketing",
        content: "Maximize market penetration by combining high-trust offline media with scalable digital and social media ecosystems and structured campaign programs tailored to specific buyer milestones.",
        points: [
          "Traditional Marketing: Print, Outdoor Hoardings, Radio & BTL Activations",
          "Digital & Social Media Marketing: Full-Funnel Content, Reels & Community Growth",
          "Program-Based Marketing: Seasonal Drives, Loyalty & Referral Programs",
          "Integrated Offline-to-Online Attribution & Campaign Tracking"
        ]
      }
    ],
    deliverables: [
      "Complete Brand Identity Suite",
      "Active Ad Accounts Setup & Optimization",
      "Weekly Performance & Analytics Dashboards",
      "Professional Video & Photography Assets"
    ],
    benefits: [
      "Instant market differentiation from competitors",
      "Measurable return on advertising investment",
      "Sustainable incoming flow of qualified leads",
      "Higher brand authority and customer trust"
    ]
  },
  {
    id: "business-development",
    slug: "business-development",
    num: "02",
    category: "Business Development & Consulting",
    tagline: "Turn strategic ideas into viable, legally structured, fast-growing enterprises.",
    shortDesc: "Guidance on company setup, market validation, scalable operational roadmaps, sales channels, and corporate skills.",
    fullDesc: "IGNITIO Business Development & Consulting empowers entrepreneurs, startups, and expanding corporate organizations to build strong foundations, navigate regulatory procedures, and achieve aggressive revenue targets.",
    accentColor: "#10B981",
    heroImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    items: [
      "Business Startup Consulting",
      "Business Registration Support",
      "Planning",
      "Organizing",
      "Staffing",
      "Financial Arrangement",
      "Financial Consulting",
      "Business Planning",
      "Sales & Marketing Strategy",
      "Digital Transformation",
      "Market Research & Analysis",
      "Franchise & Expansion Planning",
      "Corporate Training & Workshops"
    ],
    detailedSections: [
      {
        heading: "Startup Inception, Entity Structuring & Licensing",
        content: "Launching a business requires strategic foresight and legal compliance. We walk with founders through entity selection, statutory documentation, licensing, and compliance frameworks.",
        points: [
          "Company Incorporation & Statutory Filings",
          "Tax, GST & Local Municipal License Guidance",
          "Founder Agreement & Shareholding Structuring",
          "Pitch Deck Preparation for Angel & Institutional Funding"
        ]
      },
      {
        heading: "Management Architecture: Planning, Organizing & Staffing",
        content: "Strong operational execution relies on clear management structure. We guide businesses in strategic planning, departmental organizing, and talent staffing to build resilient, high-output teams.",
        points: [
          "Planning: Short- & Long-Term Strategic Roadmaps & KPI Frameworks",
          "Organizing: Department Workflows, Hierarchy & Resource Allocation",
          "Staffing: Role Profiling, Talent Acquisition & Onboarding Systems",
          "Performance Benchmarking & Accountability Structures"
        ]
      },
      {
        heading: "Financial Arrangement & Financial Consulting",
        content: "Capital efficiency determines business longevity. We advise on capital structuring, project funding facilitation, cash flow optimization, and profitability forecasting.",
        points: [
          "Financial Arrangement: Project Finance, Term Loans & Investor Readiness",
          "Financial Consulting: Budgeting, Working Capital & Cost Optimization",
          "Break-Even Analysis & 5-Year Financial Modeling",
          "Risk Assessment & Unit Economics Improvement"
        ]
      },
      {
        heading: "Market Research, Expansion & Corporate Training",
        content: "Expanding regionally or nationwide demands data-backed validation and a skilled workforce. We identify underserved market niches, architect franchise systems, and train your sales force.",
        points: [
          "Customer Demographics & Competitor Gap Analysis",
          "Franchise Blueprinting & SOP Manual Formulation",
          "B2B Sales Pipeline & Go-To-Market (GTM) Roadmaps",
          "High-Impact Sales Negotiation & Executive Leadership Workshops"
        ]
      }
    ],
    deliverables: [
      "5-Year Financial & Operational Business Plan",
      "Comprehensive Market Research Dossier",
      "Franchise Operating Procedures (SOP)",
      "Standardized Sales Scripts & Workflows"
    ],
    benefits: [
      "Elimination of costly regulatory and startup errors",
      "Predictable, repeatable revenue generation systems",
      "Faster time-to-market for new ventures",
      "Structured roadmap for multi-city expansion"
    ]
  },
  {
    id: "it-solutions",
    slug: "it-solutions",
    num: "03",
    category: "IT Solutions",
    tagline: "Custom engineering, high-performance web systems, and intelligent automation.",
    shortDesc: "End-to-end technology implementation for modern digital commerce, workflow management, and cloud infrastructures.",
    fullDesc: "In the digital economy, your technology is your competitive edge. IGNITIO IT Solutions designs and engineers high-speed web platforms, enterprise software, mobile apps, and automated cloud workflows that never slow your business down.",
    accentColor: "#F59E0B",
    heroImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
    items: [
      "Website Design & Development",
      "Mobile App Development",
      "Custom Software Development",
      "E-Commerce Solutions",
      "UI/UX Design",
      "CRM & ERP Solutions",
      "Cloud & Hosting Solutions",
      "AI & Automation Solutions",
      "Software Maintenance & Technical Support"
    ],
    detailedSections: [
      {
        heading: "High-Performance Web & Mobile Engineering",
        content: "We engineer lightning-fast, secure, and SEO-optimized digital experiences tailored to convert visitors into loyal customers across all devices.",
        points: [
          "Custom Next.js, React & Node.js Web Architecture",
          "iOS & Android Mobile Applications (React Native & Flutter)",
          "Direct-To-Consumer (D2C) & Multi-Vendor E-Commerce Portals",
          "User-Centric UI/UX Prototyping & Design Systems"
        ]
      },
      {
        heading: "Enterprise CRM, ERP & Workflow Automation",
        content: "Stop wasting hours on manual spreadsheets. We integrate bespoke enterprise software that coordinates inventory, payroll, invoicing, and customer ticketing seamlessly.",
        points: [
          "Centralized CRM with Automated Lead Routing",
          "Custom ERP for Manufacturing & Retail Inventories",
          "Intelligent AI Chatbots & Customer Self-Service Portals",
          "Third-Party API Integrations (Payment Gateways, Logistics & SMS)"
        ]
      },
      {
        heading: "Secure Cloud Architecture & Round-the-Clock Support",
        content: "Keep your mission-critical applications safe from downtime, data loss, and security vulnerabilities with enterprise-grade cloud management.",
        points: [
          "AWS, Google Cloud & Vercel Managed Deployments",
          "Automated Data Backups & Disaster Recovery",
          "24/7 Security Auditing & SSL Certification",
          "Continuous Software Feature Updates & Maintenance"
        ]
      }
    ],
    deliverables: [
      "Production-Ready Source Code & IP Ownership",
      "Scalable Cloud Hosting Infrastructure Setup",
      "Intuitive Admin Control Panels & Dashboards",
      "Comprehensive User & Technical Documentation"
    ],
    benefits: [
      "Sub-second page speeds driving higher Google rankings",
      "Zero manual data entry with business automation",
      "Rock-solid uptime and robust security protocols",
      "Scalability capable of supporting millions of transactions"
    ]
  },
  {
    id: "event-planner",
    slug: "event-planner",
    num: "04",
    category: "Event Planner",
    tagline: "Unforgettable corporate experiences, grand product launches, and brand activations.",
    shortDesc: "Complete turnkey event production, stage management, visual branding, and guest coordination.",
    fullDesc: "IGNITIO Event Planner orchestrates flawless experiential events that captivate audiences, foster elite business connections, and generate immense public buzz for your brand.",
    accentColor: "#008D9B",
    heroImage: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    items: [
      "Corporate Events",
      "Product Launches",
      "Business Conferences & Seminars",
      "Exhibitions & Trade Shows",
      "Brand Activation Campaigns",
      "College & Educational Events",
      "Award Ceremonies",
      "Wedding & Private Events",
      "Complete Event Branding & Promotion"
    ],
    detailedSections: [
      {
        heading: "Corporate Galas, Conferences & Summit Production",
        content: "From intimate board meetings to multi-day corporate conventions with thousands of delegates, our event producers deliver precision scheduling, audio-visual excellence, and VIP hospitality.",
        points: [
          "Keynote Stage Architecture & Intelligent Lighting",
          "High-Fidelity Audio, LED Walls & Live Multi-Cam Broadcasting",
          "Delegate Registration & Badge Ticketing Systems",
          "Executive Catering & VIP Guest Protocols"
        ]
      },
      {
        heading: "Experiential Brand Activations & Grand Product Reveals",
        content: "Launch new offerings with dramatic flair. We create interactive brand experiential pavilions in shopping malls, trade expos, and convention grounds that stop traffic.",
        points: [
          "High-Impact 3D Stalls & Interactive Touchpoint Booths",
          "Media Press Conferences & Influencer Coordination",
          "Live Demo Arenas & Immersive Product Displays",
          "Social Media Live Streaming & Viral Moment Creation"
        ]
      },
      {
        heading: "Turnkey Logistics, Staging & Post-Event Media",
        content: "We take total ownership of permissions, safety protocols, celebrity management, and post-event aftermovies, leaving you free to focus entirely on your guests.",
        points: [
          "Government & Venue Clearance Documentation",
          "Celebrity, Emcee & Keynote Speaker Management",
          "Cinematic 4K Event Highlights & Photography",
          "Post-Event Media Press Releases & PR Distribution"
        ]
      }
    ],
    deliverables: [
      "Complete Turnkey Event Execution",
      "Custom 3D Stage & Backdrop Fabrication",
      "Cinematic 4K Aftermovie & Photo Gallery",
      "Media Coverage & Press Mentions"
    ],
    benefits: [
      "Zero stress for corporate leadership during execution",
      "Massive brand exposure and positive public relations",
      "Memorable attendee experiences that spark word-of-mouth",
      "Seamless alignment with overall corporate marketing goals"
    ]
  }
];

export const industriesData = [
  {
    slug: "education",
    name: "Education & EdTech",
    hero: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80",
    desc: "Empowering universities, schools, training institutes, and EdTech platforms with student enrollment marketing, learning management software, and academic branding.",
    solutions: [
      "Student Enrollment Ad Campaigns (Google & Meta)",
      "Custom Learning Management Systems (LMS)",
      "Campus Branding & Graduation Events",
      "SEO for Academic Programs & Admissions"
    ]
  },
  {
    slug: "healthcare",
    name: "Healthcare & Wellness",
    hero: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1000&q=80",
    desc: "Helping multi-specialty hospitals, clinics, and diagnostic chains build local patient trust, book appointments online, and optimize hospital brand credibility.",
    solutions: [
      "Doctor & Clinic Google Business Optimization",
      "Patient Appointment Booking Portals",
      "Healthcare Awareness Video Content",
      "Medical Conference & Symposium Management"
    ]
  },
  {
    slug: "retail",
    name: "Retail & Consumer Goods",
    hero: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80",
    desc: "Accelerating footfalls and revenue for lifestyle showrooms, jewelry boutiques, and retail franchises with targeted local marketing and omnichannel systems.",
    solutions: [
      "Hyper-Local Footfall Ad Campaigns",
      "Omnichannel Point of Sale (POS) & Inventory ERP",
      "Festival Launch Promotions & Store Openings",
      "Product Catalog & High-End Photography"
    ]
  },
  {
    slug: "real-estate",
    name: "Real Estate & Infrastructure",
    hero: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80",
    desc: "Delivering qualified property buyers to builders, villa projects, and commercial developers through precision lead generation and virtual walk-throughs.",
    solutions: [
      "High-Intent Property Lead Generation",
      "Interactive 3D Virtual Tour Websites",
      "Project Launch Expos & Customer Meets",
      "Brochures, Site Signage & Scale Models"
    ]
  },
  {
    slug: "manufacturing",
    name: "Manufacturing & Industrial",
    hero: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80",
    desc: "Positioning industrial producers, factories, and B2B exporters for global contracts with corporate portals and trade show showcases.",
    solutions: [
      "B2B Export Lead Generation & Global SEO",
      "Custom Inventory & Production Tracking Software",
      "Industrial Trade Show Booth Architecture",
      "Corporate Video Walkthroughs & Safety Visuals"
    ]
  },
  {
    slug: "startups",
    name: "Startups & Emerging Ventures",
    hero: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80",
    desc: "Helping founders validate product-market fit, register legal corporate entities, build scalable MVPs, and launch to initial paying customers.",
    solutions: [
      "Startup Registration & Incorporation Services",
      "MVP Fast-Track Web & Mobile Development",
      "Product Hunt & Viral Social Launch Campaigns",
      "Investor Pitch Deck Architecture"
    ]
  },
  {
    slug: "hospitality",
    name: "Hospitality & Gourmet Dining",
    hero: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
    desc: "Filling rooms and dining tables for boutique resorts, business hotels, and restaurants through culinary storytelling and influencer marketing.",
    solutions: [
      "Direct Booking Engine & Hotel Website Development",
      "Food & Architecture Photography / Reels",
      "Influencer Tasting & PR Launch Campaigns",
      "Gala Dinners & Destination Event Management"
    ]
  },
  {
    slug: "ecommerce",
    name: "E-Commerce & D2C Brands",
    hero: "https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?auto=format&fit=crop&w=1000&q=80",
    desc: "Scaling online retail revenues through high-speed storefronts, automated cart-recovery funnels, and high-ROI Meta & Google shopping campaigns.",
    solutions: [
      "High-Converting Shopify & Next.js Storefronts",
      "Google Shopping & Meta Catalog Advertising",
      "Automated WhatsApp & Email Cart Recovery",
      "Order Fulfillment & Logistics API Integrations"
    ]
  }
];
