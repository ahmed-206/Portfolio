"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaReact, FaHtml5, FaCss3Alt, FaJs, FaNodeJs } from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiSupabase,
  SiPostgresql,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";

const frontendSkills = [
  { name: "React", icon: FaReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "JavaScript", icon: FaJs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "HTML", icon: FaHtml5 },
  { name: "CSS", icon: FaCss3Alt },
  { name: "Tailwind", icon: SiTailwindcss },
  { name: "Framer Motion", icon: TbBrandFramerMotion },
];

const backendSkills = [
  { name: "Node.js", icon: FaNodeJs },
  { name: "Express", icon: SiExpress },
  { name: "MongoDB", icon: SiMongodb },
  { name: "MySQL", icon: SiMysql },
  { name: "Supabase", icon: SiSupabase },
];

const tabs = [
  { key: "frontend", label: "Frontend", skills: frontendSkills },
  { key: "backend", label: "Backend", skills: backendSkills },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("frontend");
  const activeSkills = tabs.find((t) => t.key === activeTab)?.skills ?? [];

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-white mb-8"
        >
          Tools I Used
        </motion.h2>

        {/* Tabs */}
        <div className="flex items-center justify-center gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-2  border-b text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? "bg-main text-black border-main shadow-[0_0_20px_rgba(242,181,11,0.3)]"
                  : "border-white/10 text-white/70 hover:border-main/50 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
          >
            {activeSkills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="p-6 border-b border-white/10 
                   
                  hover:border-main 
                  transition-all flex flex-col items-center justify-center text-center gap-3"
                >
                  <Icon className="text-3xl text-main mx-auto mb-2" />
                  <p className="text-white text-sm">{skill.name}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}