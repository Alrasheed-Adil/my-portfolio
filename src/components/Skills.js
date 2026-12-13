import React from "react";
import { motion } from "framer-motion";
import { FaAws, FaCreditCard } from "react-icons/fa";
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
import { coreStack, skillGroups } from "../data";
import Section, { ACCENT, useCardClass } from "./Section";

// Logo and brand colour per skill. `null` colour means the logo follows the text colour,
// for brands whose logo is black (it would disappear in dark mode).
const LOGOS = {
  TypeScript: [SiTypescript, "#3178C6"],
  JavaScript: [SiJavascript, "#F7DF1E"],
  React: [SiReact, "#61DAFB"],
  "Next.js": [SiNextdotjs, null],
  "Tailwind CSS": [SiTailwindcss, "#06B6D4"],
  "Node.js": [SiNodedotjs, "#5FA04E"],
  NestJS: [SiNestjs, "#E0234E"],
  Express: [SiExpress, null],
  Prisma: [SiPrisma, null],
  "REST APIs": [TbApi, ACCENT],
  "Payment gateways": [FaCreditCard, ACCENT],
  "Socket.IO": [SiSocketdotio, null],
  "React Native": [SiReact, "#61DAFB"],
  Expo: [SiExpo, null],
  Flutter: [SiFlutter, "#42A5F5"],
  "App Store": [SiAppstore, "#0D96F6"],
  "Google Play": [SiGoogleplay, "#34A853"],
  PostgreSQL: [SiPostgresql, "#4169E1"],
  MongoDB: [SiMongodb, "#47A248"],
  Firebase: [SiFirebase, "#FFCA28"],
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

const Logo = ({ name, className }) => {
  const entry = LOGOS[name];
  if (!entry) return null;
  const [Icon, color] = entry;
  return <Icon aria-hidden="true" className={className} style={color ? { color } : undefined} />;
};

const Skills = () => {
  const card = useCardClass();
  return (
    <Section id="skills" eyebrow="Skills" title="What I" accent="work with" alt>
      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
        className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4 mb-12"
      >
        {coreStack.map((name) => (
          <motion.li
            key={name}
            variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } }}
            transition={{ duration: 0.35 }}
            className={`rounded-xl p-4 flex flex-col items-center gap-3 transition-transform hover:-translate-y-1 ${card}`}
          >
            <Logo name={name} className="text-4xl md:text-5xl" />
            <span className="text-sm font-semibold text-center">{name}</span>
          </motion.li>
        ))}
      </motion.ul>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
        {skillGroups.map((g, i) => (
          <motion.div
            key={g.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
            className={`rounded-xl p-6 ${card}`}
          >
            <h3 className="text-lg font-semibold mb-4" style={{ color: ACCENT }}>
              {g.name}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((item) => (
                <li key={item} className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg bg-gray-500/10">
                  <Logo name={item} className="text-base shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
