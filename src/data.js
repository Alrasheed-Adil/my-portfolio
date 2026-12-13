// All the site's content lives here, so updating the portfolio means editing one file.

export const profile = {
  name: "Elrasheed Adil",
  headline: "I build software where the money adds up.",
  pitch:
    "I'm a full stack software engineer in Riyadh. Since 2021 I've built web and mobile products, and lately the systems behind service businesses: booking and appointment management, digital wallets, cashback, payment gateway integration and refunds. I work end to end, from REST APIs and backend services in NestJS to Next.js and React Native front ends, shipped as containerised, cloud-native services on AWS and Alibaba Cloud.",
  availability: "Open to full-stack, payments and cloud roles, in Riyadh or remote.",
  email: "elrasheed.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/elrasheed-adil-b29810254/",
  github: "https://github.com/Alrasheed-Adil",
  certification: "AWS Certified Solutions Architect – Associate",
  certVerifyUrl: "https://aws.amazon.com/verification",
  certValidation: "a8710697133442b58d75a7e965a02cec",
  certDates: "Nov 2026 to Nov 2029",
};

/**
 * The hero's journal entry, taken from the Loyalty Wallet Platform's ledger: a card payment, then cashback.
 * Amounts are in halalas; every line moves money between two accounts, so the balance always returns to zero.
 */
export const journal = {
  title: "Booking paid: AC cleaning",
  reference: "Entry 4471",
  lines: [
    { account: "Gateway clearing", amount: -12000 },
    { account: "Service revenue", amount: 12000 },
    { account: "Cashback budget", amount: -750 },
    { account: "Customer wallet", amount: 750 },
  ],
  caption: "A real entry from my Loyalty Wallet Platform. Every movement of money is two lines that cancel out, so the books always balance.",
};

export const about = {
  intro: [
    "Most of my work happens where a small bug costs real money. At Clean Life I built the loyalty platform: wallet balances, cashback rules, payment gateway integration and refunds that keep every record accurate. I also took the Customer app through App Store and Google Play review, and moved our production infrastructure from DigitalOcean to Alibaba Cloud, where it runs at 99.9% uptime.",
    "Before Clean Life I freelanced for two years, building web apps for clients, including the ZAT education platform. I started at Strange Logic in London, working remotely, where I built more than ten React and Node.js apps and serverless automation for fifteen client projects.",
  ],
  strengths: [
    {
      title: "Bookings and appointments",
      text: "Service catalogues, time slots, the booking lifecycle from request to completion, cancellations, and getting the right crew to the right address.",
    },
    {
      title: "Payments and wallets",
      text: "Fintech-grade money flows: double-entry ledgers, idempotent APIs, signed webhooks, payment gateway integration and refunds where the numbers have to be right every time.",
    },
    {
      title: "Web and mobile",
      text: "End-to-end product delivery: database schema and RESTful API design, the Next.js front end, the React Native app and the App Store release.",
    },
    {
      title: "Cloud and reliability",
      text: "Cloud-native, containerised services on AWS and Alibaba Cloud, infrastructure as code with Terraform, CI/CD with GitHub Actions, and observability with Prometheus and Grafana at 99.9% uptime.",
    },
  ],
};

export const featuredProject = {
  title: "Loyalty Wallet Platform",
  summary:
    "A home-services booking platform where customers pay by card, by wallet or both, earn cashback, and get full or partial refunds. I built it in the open to show how I approach systems where mistakes cost money.",
  decisions: [
    { problem: "Balances drifting from history", answer: "A double-entry ledger with no balance column. Every entry must sum to zero." },
    { problem: "A retried request charging twice", answer: "An Idempotency-Key on checkout. The first response is stored and replayed." },
    { problem: "Duplicate or forged webhooks", answer: "HMAC signatures, a five-minute window, and event ids stored in the same transaction." },
    { problem: "Two checkouts spending one balance", answer: "Row-level locks, proven by an end-to-end test that fires both at once." },
  ],
  stack: ["NestJS", "PostgreSQL", "Next.js", "React Native", "Terraform", "GitHub Actions"],
  repo: "https://github.com/Alrasheed-Adil/loyalty-wallet-platform",
};

// Live products I built or shipped, for clients and at work.
export const products = [
  {
    title: "Clean Life booking and appointment management",
    description:
      "The system behind every Clean Life booking. Customers pick a service, date and time in the app or on the website, operations staff manage and reschedule appointments, and the field team app shows on-site staff their jobs for the day.",
    stack: ["Next.js", "NestJS", "React Native"],
    links: [],
    note: "Internal system, no public link",
  },
  {
    title: "Clean Life Customer App",
    description:
      "Clean Life's iOS and Android app for booking home cleaning in Saudi Arabia. I released it on both stores and took it through review to approval.",
    stack: ["React Native", "Expo"],
    links: [{ label: "App Store", href: "https://apps.apple.com/us/app/%D9%83%D9%84%D9%8A%D9%86-%D9%84%D8%A7%D9%8A%D9%81/id6762178871" }],
  },
  {
    title: "Clean Life website",
    description: "The customer-facing website for Clean Life's home-cleaning services, part of the platform I work on as a full stack developer.",
    stack: ["Next.js", "NestJS", "Alibaba Cloud"],
    links: [{ label: "cleanlife.sa", href: "https://cleanlife.sa" }],
  },
  {
    title: "ZAT education platform",
    description:
      "For ZAT, an education consultancy: students browse universities and apply, and staff review requests in an admin panel and export them to Excel.",
    stack: ["React", "Express", "MongoDB"],
    links: [
      { label: "zatedu.com", href: "https://zatedu.com" },
      { label: "Code", href: "https://github.com/Alrasheed-Adil/ZAT-Website" },
    ],
  },
];

export const openSource = [
  {
    title: "Serverless Image Pipeline",
    description: "Event-driven image resizing and watermarking: presigned S3 uploads, Step Functions, Lambda, DynamoDB, SNS and CloudFront.",
    stack: ["AWS", "Python"],
    links: [{ label: "Code", href: "https://github.com/Alrasheed-Adil/aws-serverless-image-pipeline" }],
  },
  {
    title: "GameWarden",
    description: "A Windows scanner that checks games, and the changes they made to the PC, for malware. It explains each threat and lets you choose what to quarantine.",
    stack: ["C#", "PowerShell", "YARA"],
    links: [{ label: "Code", href: "https://github.com/Alrasheed-Adil/GameWarden" }],
  },
  {
    title: "Chemistry Lab",
    description: "A real-time multiplayer game with seven modes, fully bilingual in English and Arabic.",
    stack: ["Node.js", "Socket.IO"],
    links: [{ label: "Code", href: "https://github.com/Alrasheed-Adil/chemistry-game" }],
  },
  {
    title: "Rapid Reach",
    description: "AI-assisted bulk email: write with AI, import contacts from CSV, send through your own SMTP server and track the results.",
    stack: ["React", "Express", "MongoDB"],
    links: [
      { label: "Live demo", href: "https://rapid-reach-eight.vercel.app" },
      { label: "Code", href: "https://github.com/Alrasheed-Adil/Rapid_Reach" },
    ],
  },
];

export const experience = [
  {
    period: "Feb 2025 to now",
    role: "Software engineer II",
    company: "Clean Life Company",
    place: "Riyadh",
    points: [
      "Joined as Software Engineer I and was promoted to Software Engineer II in August 2025",
      "Built and deployed the loyalty platform (wallet balances, transactions, cashback) with Next.js and NestJS",
      "Integrated payment gateways and built refund flows that keep wallet balances and transaction records accurate",
      "Released the Customer app on the App Store and Google Play, and contributed to the field team app used daily by on-site staff",
      "Migrated the full infrastructure from DigitalOcean to Alibaba Cloud (ECS, ALB, OSS, ApsaraDB), now at 99.9% uptime",
      "Run containerised, cloud-native services with Docker and CI/CD pipelines in GitHub Actions, with Prometheus and Grafana for monitoring and alerting",
    ],
  },
  {
    period: "Apr 2023 to Apr 2025",
    role: "Freelance web developer",
    company: "Self-employed",
    place: "Riyadh, remote",
    points: [
      "Built and shipped web applications for clients with React, Node.js, Express and MongoDB",
      "Delivered the ZAT education platform (zatedu.com): university applications for students and an admin panel for staff",
    ],
  },
  {
    period: "Aug 2021 to Apr 2023",
    role: "Full stack developer",
    company: "Strange Logic",
    place: "London, remote",
    points: [
      "Built 10+ web applications with React and Node.js, improving traffic and performance by 30% through responsive design and SEO",
      "Automated client pipelines for 15+ projects with Serverless and AWS Lambda, cutting manual work by 40%",
      "Managed domains and servers with Nginx and Docker",
    ],
  },
];

export const education = { degree: "B.Sc. in Computer Science", school: "University of Khartoum" };

// Logos and brand colours for each name are mapped in components/Skills.js.
export const skillGroups = [
  {
    name: "Architecture",
    items: ["Microservices", "Event-driven architecture", "Serverless", "REST APIs", "System design", "Infrastructure as code", "CI/CD", "Observability", "High availability"],
  },
  { name: "Front end", items: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS"] },
  { name: "Back end", items: ["Node.js", "NestJS", "Express", "Prisma", "Socket.IO", "Docker"] },
  { name: "Product", items: ["Booking and scheduling", "Payment gateways", "Wallets and loyalty", "Refunds"] },
  { name: "Mobile", items: ["React Native", "Expo", "Flutter", "App Store", "Google Play"] },
  { name: "Data", items: ["PostgreSQL", "MongoDB", "Firebase", "Amazon Aurora", "DynamoDB"] },
  { name: "Cloud", items: ["AWS", "Lambda", "S3", "EC2", "Alibaba Cloud", "Terraform"] },
  { name: "DevOps", items: ["Docker", "Nginx", "GitHub Actions", "Prometheus", "Grafana"] },
];
