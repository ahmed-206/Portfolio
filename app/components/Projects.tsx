"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "../data/projects";

type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  tech: {
    [key: string]: string[] | undefined;
  };
  live: string;
  github: string;
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-white text-center mb-16"
        >
          Projects
        </motion.h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, i) => {
            const allTech = Object.values(project.tech).flat().filter(Boolean);
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className=" overflow-hidden border border-white/10 
              bg-white/5 backdrop-blur-md
              
              transition-all"
              >
                {/* Image */}
                <div className="relative w-full h-64 overflow-hidden group">
                  {/* الصورة */}
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div
                    className="
    absolute inset-0 
    bg-black/60 
    opacity-0 
    group-hover:opacity-100 
    transition-all duration-300
    flex flex-col items-center justify-center
    text-center
    "
                  >
                    {/* Border */}
                    <div className="absolute inset-4 border border-main pointer-events-none" />

                    {/* Title */}
                    <h3 className="text-white text-2xl font-bold mb-4 translate-y-[-4] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      {project.title}
                    </h3>

                    {/* View Project */}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-white text-sm tracking-widest relative translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100"
                    >
                      VIEW PROJECT
                      {/* الخط تحت */}
                      <span className="block w-0 h-px bg-main mt-2 transition-all duration-300 group-hover:w-full" />
                    </Link>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {project.title}
                  </h3>

                  <p className="text-white/60 text-sm mb-4">
                    {project.description}
                  </p>

                  {/* Tech */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {allTech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1 border border-white/10 
              bg-white/5 text-white"
                      >
                        {t}
                      </span>
                    ))}
                    {allTech.length > 5 && (
                      <span className="text-[10px] text-white/40">
                        +{allTech.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4">
                    <a
                      href={project.live}
                      target="_blank"
                      className="px-4 py-1.5  bg-main text-white text-sm font-medium hover:opacity-80 transition-all"
                    >
                      Live
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      className="px-4 py-1.5  border border-white/20 text-white text-sm hover:border-main hover:text-main transition-all"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
