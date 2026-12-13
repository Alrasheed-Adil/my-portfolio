// All the site's content lives here, so updating the portfolio means editing one file.

export const profile = {
  name: "Alrasheed Adil",
  title: "Full Stack Developer",
  certification: "AWS Certified Solutions Architect – Associate",
  location: "Riyadh, Saudi Arabia",
  pitch:
    "I build products that handle money: wallets, payments, refunds and the cloud they run on. Next.js and NestJS on the web, React Native on mobile, AWS and Alibaba Cloud underneath.",
  availability: "Open to full-stack and cloud roles, on-site in Riyadh or remote.",
  email: "elrasheed.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/alrasheed-adil-b29810254/",
  github: "https://github.com/Alrasheed-Adil",
  certVerifyUrl: "https://aws.amazon.com/verification",
  certValidation: "a8710697133442b58d75a7e965a02cec",
};

export const stats = [
  { value: "7+", label: "years shipping web and mobile apps" },
  { value: "99.9%", label: "production uptime on Alibaba Cloud" },
  { value: "2", label: "mobile apps, including the Customer app on iOS and Android" },
  { value: "40+", label: "web apps and sites delivered" },
];

export const strengths = [
  {
    title: "Payments and loyalty",
    text: "Wallets, cashback rules, payment gateways and refunds where the numbers have to be right every time. I built Clean Life's loyalty platform in Next.js and NestJS.",
  },
  {
    title: "Web and mobile, end to end",
    text: "From the database schema and API to the web front end and the React Native app, plus the store review that gets it to customers.",
  },
  {
    title: "Cloud and reliability",
    text: "I moved Clean Life's production infrastructure from DigitalOcean to Alibaba Cloud and keep it healthy with Docker, GitHub Actions CI/CD, Prometheus and Grafana.",
  },
];

export const featuredProject = {
  title: "Loyalty Wallet Platform",
  summary:
    "A home-services booking platform where customers pay by card, by wallet or both, earn cashback, and get full or partial refunds, and the books always balance. Built in the open to show how I approach systems where a small bug costs real money.",
  highlights: [
    "Double-entry ledger: no balance column, every entry sums to zero",
    "Idempotent checkout, so a retried request never charges twice",
    "Signed, deduplicated gateway webhooks",
    "Row-level locks, proven by a test that fires two checkouts at once",
    "Next.js web app, Expo mobile app, Terraform for AWS, Grafana dashboards",
  ],
  stack: ["TypeScript", "NestJS", "PostgreSQL", "Next.js", "React Native", "Docker", "Terraform", "GitHub Actions"],
  repo: "https://github.com/Alrasheed-Adil/loyalty-wallet-platform",
};

// Live products I built or shipped, for clients and at work.
export const products = [
  {
    title: "Clean Life Customer App (iOS)",
    description:
      "Clean Life's customer app for booking home cleaning in Saudi Arabia. I released it on the App Store and Google Play and took it through store review to approval.",
    stack: ["React Native", "Expo", "App Store"],
    live: "https://apps.apple.com/us/app/%D9%83%D9%84%D9%8A%D9%86-%D9%84%D8%A7%D9%8A%D9%81/id6762178871",
    liveLabel: "App Store",
  },
  {
    title: "Clean Life Website",
    description:
      "The customer-facing website for Clean Life's home-cleaning services across Saudi Arabia, part of the platform I work on as a full stack developer.",
    stack: ["Next.js", "NestJS", "Alibaba Cloud"],
    live: "https://cleanlife.sa",
    liveLabel: "cleanlife.sa",
  },
  {
    title: "ZAT Education Platform",
    description:
      "Platform for ZAT, an education consultancy: students browse universities and apply, and staff review requests in an admin panel and export them to Excel.",
    stack: ["React", "Express", "MongoDB"],
    live: "https://zatedu.com",
    liveLabel: "zatedu.com",
    repo: "https://github.com/Alrasheed-Adil/ZAT-Website",
  },
];

export const projects = [
  {
    title: "Serverless Image Pipeline",
    description:
      "Event-driven image resize and watermark pipeline: presigned S3 uploads, Step Functions, Lambda, DynamoDB, SNS and CloudFront.",
    stack: ["AWS", "Python", "Step Functions"],
    repo: "https://github.com/Alrasheed-Adil/aws-serverless-image-pipeline",
  },
  {
    title: "GameWarden",
    description:
      "Windows scanner that checks games, and the changes they made to the PC, for malware. It explains every threat and lets you choose what to quarantine.",
    stack: ["C#", "PowerShell", "YARA"],
    repo: "https://github.com/Alrasheed-Adil/GameWarden",
  },
  {
    title: "Chemistry Lab",
    description: "Real-time multiplayer game with seven modes, fully bilingual in English and Arabic (RTL).",
    stack: ["Node.js", "Socket.IO", "JavaScript"],
    repo: "https://github.com/Alrasheed-Adil/chemistry-game",
  },
  {
    title: "Rapid Reach",
    description:
      "AI-assisted bulk email: write with AI, import contacts from CSV, send through your own SMTP server and track the results.",
    stack: ["React", "Express", "MongoDB"],
    repo: "https://github.com/Alrasheed-Adil/Rapid_Reach",
    live: "https://rapid-reach-eight.vercel.app",
  },
];

export const experience = [
  {
    period: "2024 – present",
    role: "Full Stack Developer",
    company: "Clean Life Company",
    place: "Riyadh, Saudi Arabia",
    points: [
      "Built and deployed the Loyalty Program platform (wallet balances, transactions, cashback) with Next.js and NestJS",
      "Integrated payment gateways and built refund flows that keep wallet balances and transaction records accurate",
      "Released the Customer app on the Apple App Store and Google Play, and contributed to the field team app used daily by on-site staff",
      "Migrated the full infrastructure from DigitalOcean to Alibaba Cloud (ECS, ALB, OSS, ApsaraDB), now at 99.9% uptime",
      "Containerised services with Docker, automated CI/CD with GitHub Actions, and monitor with Prometheus and Grafana",
    ],
  },
  {
    period: "2022 – 2023",
    role: "Full Stack Developer",
    company: "Strange Logic",
    place: "London, UK (remote)",
    points: [
      "Built 10+ web applications with React and Node.js, improving traffic and performance by 30% through responsive design and SEO",
      "Automated client pipelines for 15+ projects with Serverless and AWS Lambda, cutting manual work by 40%",
      "Managed domains and servers with Nginx and Docker",
    ],
  },
  {
    period: "2018 – 2022",
    role: "Freelance Web Developer",
    company: "Fiverr",
    place: "Remote",
    points: [
      "Delivered 30+ WordPress and Bootstrap websites with secure CMS setups",
      "Designed backend systems with Node.js, MongoDB and PostgreSQL, deployed through GitHub Actions",
    ],
  },
];

export const education = { degree: "B.Sc. in Computer Science", school: "University of Khartoum" };

// Logos and brand colours for each name are mapped in components/Skills.js.
export const coreStack = ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "React Native", "PostgreSQL", "MongoDB", "AWS", "Docker", "Terraform", "GitHub Actions"];

export const skillGroups = [
  { name: "Front end", items: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS"] },
  { name: "Back end", items: ["Node.js", "NestJS", "Express", "Prisma", "REST APIs", "Payment gateways", "Socket.IO"] },
  { name: "Mobile", items: ["React Native", "Expo", "Flutter", "App Store", "Google Play"] },
  { name: "Data", items: ["PostgreSQL", "MongoDB", "Firebase", "Amazon Aurora", "DynamoDB"] },
  { name: "Cloud", items: ["AWS", "Lambda", "S3", "EC2", "Alibaba Cloud", "Terraform"] },
  { name: "DevOps", items: ["Docker", "Nginx", "GitHub Actions", "Prometheus", "Grafana"] },
];
