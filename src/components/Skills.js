import React from "react";
import { FaAws, FaBolt, FaCalendarCheck, FaChartLine, FaCreditCard, FaProjectDiagram, FaShieldAlt, FaSitemap, FaSyncAlt, FaUndoAlt, FaWallet } from "react-icons/fa";
import { TbApi } from "react-icons/tb";
import {
  SiAlibabacloud,
  SiAmazondynamodb,
  SiAmazonec2,
  SiAmazonrds,
  SiAmazons3,
  SiAppstore,
  SiAwslambda,
  SiDocker,
  SiExpo,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiGithubactions,
  SiGoogleplay,
  SiGrafana,
  SiJavascript,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPrometheus,
  SiReact,
  SiSocketdotio,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
} from "react-icons/si";
import { skillGroups } from "../data";
import { Section } from "./Layout";

// Logo and brand colour per skill. `null` means the logo takes the text colour: those brands' logos are black
// and would vanish on the dark theme.
const LOGOS = {
  TypeScript: [SiTypescript, "#3178C6"],
  JavaScript: [SiJavascript, "#E8C800"],
  React: [SiReact, "#149ECA"],
  "Next.js": [SiNextdotjs, null],
  "Tailwind CSS": [SiTailwindcss, "#06B6D4"],
  "Node.js": [SiNodedotjs, "#5FA04E"],
  NestJS: [SiNestjs, "#E0234E"],
  Express: [SiExpress, null],
  Prisma: [SiPrisma, null],
  "REST APIs": [TbApi, null],
  "Payment gateways": [FaCreditCard, null],
  Microservices: [FaProjectDiagram, null],
  "Event-driven architecture": [FaBolt, null],
  Serverless: [SiAwslambda, "#FF9900"],
  "System design": [FaSitemap, null],
  "Infrastructure as code": [SiTerraform, "#844FBA"],
  "CI/CD": [FaSyncAlt, null],
  Observability: [FaChartLine, null],
  "High availability": [FaShieldAlt, null],
  "Booking and scheduling": [FaCalendarCheck, null],
  "Wallets and loyalty": [FaWallet, null],
  Refunds: [FaUndoAlt, null],
  "Socket.IO": [SiSocketdotio, null],
  "React Native": [SiReact, "#149ECA"],
  Expo: [SiExpo, null],
  Flutter: [SiFlutter, "#02569B"],
  "App Store": [SiAppstore, "#0D96F6"],
  "Google Play": [SiGoogleplay, "#34A853"],
  PostgreSQL: [SiPostgresql, "#4169E1"],
  MongoDB: [SiMongodb, "#47A248"],
  Firebase: [SiFirebase, "#F5A623"],
  "Amazon Aurora": [SiAmazonrds, "#527FFF"],
  DynamoDB: [SiAmazondynamodb, "#4053D6"],
  AWS: [FaAws, "#FF9900"],
  Lambda: [SiAwslambda, "#FF9900"],
  S3: [SiAmazons3, "#569A31"],
  EC2: [SiAmazonec2, "#FF9900"],
  "Alibaba Cloud": [SiAlibabacloud, "#FF6A00"],
  Terraform: [SiTerraform, "#844FBA"],
  Docker: [SiDocker, "#2496ED"],
  Nginx: [SiNginx, "#009639"],
  "GitHub Actions": [SiGithubactions, "#2088FF"],
  Prometheus: [SiPrometheus, "#E6522C"],
  Grafana: [SiGrafana, "#F46800"],
};

const Skill = ({ name }) => {
  const [Icon, color] = LOGOS[name] ?? [];
  return (
    <li className="inline-flex items-center gap-2.5 rounded-full bg-surface py-1.5 pl-2 pr-4 ring-1 ring-rule">
      {Icon && (
        <span className="grid h-8 w-8 place-items-center rounded-full bg-paper">
          <Icon aria-hidden="true" className="text-lg" style={color ? { color } : undefined} />
        </span>
      )}
      <span className="font-medium">{name}</span>
    </li>
  );
};

const Skills = () => (
  <Section id="skills" title="Skills" lede="The tools I use to ship, grouped by where they sit in a product.">
    <dl className="border-t border-ink">
      {skillGroups.map((g) => (
        <div key={g.name} className="grid gap-3 border-b border-rule py-5 md:grid-cols-[10rem_1fr] md:items-center md:gap-8">
          <dt className="text-lg font-bold">{g.name}</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((item) => (
                <Skill key={item} name={item} />
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default Skills;
