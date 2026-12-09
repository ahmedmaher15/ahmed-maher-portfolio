export const profile = {
  name: "Ahmed Maher",
  role: "Senior Flutter Developer",
  location: "Cairo, Egypt",
  email: "am2778209@gmail.com",
  github: "https://github.com/ahmedmaher15",
  linkedin: "https://linkedin.com/in/1ahmedmaher",
  cv: "https://docs.google.com/document/d/1WntqFCNo9FVpIK4fTLU1jFKJ_NWVqt_VWViASzKHtYs/export?format=pdf",
  availability: "Open to remote roles worldwide · relocating to the GCC and Europe",
};

export const metrics = [
  { value: "5+", label: "Years shipping production apps" },
  { value: "12+", label: "Apps delivered end to end" },
  { value: "50K+", label: "Downloads across Takka, Carsy, TeamWork and Bnaa" },
  { value: "3", label: "Connected apps in one live ordering ecosystem" },
];

export type Link = { label: string; href: string };

export const featured = [
  {
    name: "Takka",
    kicker: "Food-delivery ecosystem · 3 live apps",
    role: "Sole Flutter developer · Takka",
    metric: { value: "30K+", label: "downloads" },
    summary:
      "Customer, driver and restaurant apps that share one live order state, so an order placed by a customer appears instantly for the restaurant and the driver.",
    points: [
      "Real-time order tracking that keeps every app in sync.",
      "Driver workflows for routing, trip assignment and delivery status.",
      "One shared architecture and component library across all three apps.",
    ],
    stack: ["Flutter", "REST API", "Real-time", "Maps", "Clean Architecture"],
    image: "/projects/takka.png",
    links: [
      { label: "App Store", href: "https://apps.apple.com/eg/app/takka/id6502396946" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.mah852.takha&hl=ar" },
    ] as Link[],
  },
  {
    name: "Carsy",
    kicker: "Automotive marketplace",
    role: "Flutter developer",
    metric: { value: "20K+", label: "downloads" },
    summary:
      "Car marketplace with a guided, multi-step flow for listing vehicles, published on both stores.",
    points: [
      "Multi-step vehicle listing flows built for clarity and low drop-off.",
      "Marketplace browsing backed by a REST API.",
      "Released and maintained on the App Store and Google Play.",
    ],
    stack: ["Flutter", "Marketplace", "REST API"],
    image: "/projects/carsy.png",
    links: [
      { label: "App Store", href: "https://apps.apple.com/eg/app/carsy/id6745311313" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.mah852.Carsy&hl=ar" },
    ] as Link[],
  },
  {
    name: "TeamWork",
    kicker: "Arabic freelancer marketplace",
    role: "Sole Flutter developer · MIST Labs",
    metric: { value: "2,000+", label: "downloads" },
    summary:
      "Greenfield marketplace taken from zero to the App Store and Google Play, with listings, matching and Arabic-first, right-to-left UI.",
    points: [
      "Owned architecture, marketplace flows and REST integration.",
      "Reusable UI component library used across every marketplace screen.",
      "Four post-launch update cycles shipped after release.",
    ],
    stack: ["Flutter", "REST API", "RTL / Arabic", "Design system"],
    image: "/projects/team_work.png",
    links: [
      { label: "App Store", href: "https://apps.apple.com/eg/app/teamwork-arabic-freelancers/id6753018150" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.solv.teamwork&hl=ar" },
    ] as Link[],
  },];

export const experience = [
  {
    company: "MIST Labs",
    role: "Senior Flutter Developer",
    period: "Feb 2025 – Present",
    summary: "Sole Flutter developer taking two greenfield apps from zero to production.",
    points: [
      "Launched TeamWork, an Arabic freelancer marketplace, on both stores with 2,000+ downloads.",
      "Led architecture and feature delivery for a second greenfield app for King Salman University.",
      "Built real-time order and status updates with push notifications through FCM.",
      "Refactored large codebases to Clean Architecture and optimized rendering performance.",
    ],
  },
  {
    company: "Takka",
    role: "Senior Flutter Developer",
    period: "Jan 2024 – Feb 2025",
    summary: "Shipped a food-delivery ecosystem of three live apps as the sole Flutter developer.",
    points: [
      "Published the customer, driver and restaurant apps from scratch, reaching 30K+ downloads.",
      "Implemented real-time order tracking that keeps live order state in sync across all three apps.",
      "Built driver workflows for routing, trip assignment and delivery status.",
      "Established a shared architecture and component library so no work was duplicated.",
    ],
  },
  {
    company: "Const-Tech · Saudi Arabia",
    role: "Flutter Developer",
    period: "Oct 2021 – Jan 2024",
    summary: "Delivered seven client apps from scratch across sports, marketplace, logistics and legal services.",
    points: [
      "Owned Flutter UI, architecture, REST integration and maintenance on every project.",
      "Built Truck World Manager and its Employee app for fleet and trip operations.",
      "Migrated legacy projects to Clean Architecture with reusable, scalable UI structures.",
      "Handled store deployment and production fixes directly.",
    ],
  },
];

export const capabilities = [
  {
    title: "Mobile",
    items: ["Flutter", "Dart", "iOS", "Android", "Responsive and adaptive UI", "Arabic / RTL localization", "Design systems"],
  },
  {
    title: "Architecture and state",
    items: ["Clean Architecture", "SOLID", "MVVM", "Bloc", "Cubit", "Provider", "GetX", "Repository and use-case patterns"],
  },
  {
    title: "Backend and APIs",
    items: ["REST APIs", "Dio", "WebSockets", "Firebase (Auth, Firestore, FCM, Storage)", "Supabase", "Pagination", "Offline sync"],
  },
  {
    title: "Real-time and logistics",
    items: ["Live order tracking", "Driver routing and dispatch", "Trip scheduling", "Fleet operations", "Push notifications"],
  },
  {
    title: "Delivery",
    items: ["Git and GitHub", "CI/CD", "Code review", "Performance optimization", "App Store and Google Play releases"],
  },
  {
    title: "AI",
    items: ["LLM and AI API integration", "AI-powered mobile features", "AI-assisted development"],
  },
];

export type Project = {
  name: string;
  category: string;
  group: "Delivery and logistics" | "Marketplace" | "Services" | "Other";
  description: string;
  image: string;
  tags: string[];
  appStore: string | null;
  googlePlay: string | null;
};

export const projects: Project[] = [
  {
    name: "Takka Delivery",
    category: "Driver app",
    group: "Delivery and logistics",
    description: "Routing, driver workflows and live order execution for the Takka ecosystem.",
    image: "/projects/takka-delivery.png",
    tags: ["Flutter", "Maps", "Real-time"],
    appStore: "https://apps.apple.com/eg/app/takka-delivery/id6743051281",
    googlePlay: "https://play.google.com/store/apps/details?id=com.mah852.takhdelivery&hl=ar",
  },
  {
    name: "Takka Restaurant",
    category: "Restaurant app",
    group: "Delivery and logistics",
    description: "Incoming orders, preparation and delivery handoff for restaurants.",
    image: "/projects/takka-restaurant.png",
    tags: ["Flutter", "REST API", "Orders"],
    appStore: "https://apps.apple.com/eg/app/takka-restaurant/id6743033072",
    googlePlay: "https://play.google.com/store/apps/details?id=com.mah852.takahrestaurant&hl=ar",
  },
  {
    name: "Truck World Employee",
    category: "Employee logistics app",
    group: "Delivery and logistics",
    description: "Assigned trips, delivery workflows and daily logistics tasks for drivers and staff.",
    image: "/projects/truck-world.png",
    tags: ["Flutter", "Logistics", "Trips"],
    appStore: "https://apps.apple.com/eg/app/truck-world-employee/id6757125886",
    googlePlay: "https://play.google.com/store/apps/details?id=com.ao307.eltyp.emlpoyee&hl=ar",
  },
  {
    name: "Top1Market",
    category: "Marketplace",
    group: "Marketplace",
    description: "Marketplace application for services and products.",
    image: "/projects/top_one_market.png",
    tags: ["Flutter", "Marketplace", "REST API"],
    appStore: "https://apps.apple.com/eg/app/top1market/id6759213811",
    googlePlay: null,
  },
  {
    name: "معاوضة",
    category: "Marketplace",
    group: "Marketplace",
    description: "Online market for used and new products.",
    image: "/projects/moawda.png",
    tags: ["Flutter", "Marketplace", "Arabic"],
    appStore: "https://apps.apple.com/eg/app/%D9%85%D8%B9%D8%A7%D9%88%D8%B6%D8%A9/id6805496788?l=ar",
    googlePlay: "https://play.google.com/store/apps/details?id=com.elryad.elmoawda&hl=ar",
  },
  {
    name: "Bnaa",
    category: "Services platform",
    group: "Services",
    description: "Two-sided services platform connecting users with service providers.",
    image: "/projects/bnaa.png",
    tags: ["Flutter", "Services", "Two-sided"],
    appStore: null,
    googlePlay: "https://play.google.com/store/apps/details?id=com.moltaqa.benaa&hl=ar",
  },
  {
    name: "Keep IC · Customer",
    category: "Home and car maintenance",
    group: "Services",
    description: "Book home services, appliance maintenance and car maintenance.",
    image: "/projects/keep-ic-customer.png",
    tags: ["Flutter", "Booking", "Customer app"],
    appStore: "https://apps.apple.com/eg/app/keep-ic-app/id6749622873",
    googlePlay: "https://play.google.com/store/apps/details?id=com.khetelehteraf.kicapp.user&hl=ar",
  },
  {
    name: "Keep IC · Provider",
    category: "Service provider management",
    group: "Services",
    description: "Manage service providers, customer requests and incoming service jobs.",
    image: "/projects/keep-ic-provider.png",
    tags: ["Flutter", "Requests", "Provider app"],
    appStore: "https://apps.apple.com/eg/app/keep-ic-app-provider/id6752035885",
    googlePlay: "https://play.google.com/store/apps/details?id=com.khetelehteraf.kicapps.provider&hl=ar",
  },
  {
    name: "Keep IC · Serviceman",
    category: "Technician operations",
    group: "Services",
    description: "Receive, manage and complete assigned maintenance and service requests.",
    image: "/projects/keep-ic-serviceman.png",
    tags: ["Flutter", "Jobs", "Workflows"],
    appStore: "https://apps.apple.com/eg/app/keep-ic-app-serviceman/id6752035925",
    googlePlay: "https://play.google.com/store/apps/details?id=com.khetelehteraf.kicapps.serviceman&hl=ar",
  },
  {
    name: "OneShot",
    category: "Sports platform",
    group: "Other",
    description: "Sports competition and rewards app with interactive mobile experiences.",
    image: "/projects/oneshot.png",
    tags: ["Flutter", "Sports", "Rewards"],
    appStore: "https://apps.apple.com/eg/app/oneshot/id6753289422",
    googlePlay: "https://play.google.com/store/apps/details?id=com.ao307.oneshot&hl=ar",
  },
];

export const projectFilters = ["All", "Delivery and logistics", "Marketplace", "Services", "Other"] as const;

export const education = {
  degree: "Bachelor of Computer Science",
  school: "Cairo Higher Institute of Engineering, Computer Science and Management, Egypt",
  years: "2017 – 2021",
  languages: "Arabic (native) · English (professional working proficiency)",
};
