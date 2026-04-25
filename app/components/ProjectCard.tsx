'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
  index?: number
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative flex flex-col rounded-xl border border-white/10 bg-white/5 overflow-hidden hover:border-neon-blue/40 transition-all duration-300"
    >
      {/* Cover image */}
      <div className="relative w-full aspect-video overflow-hidden bg-white/5">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="text-white font-semibold text-lg leading-tight">
          {project.title}
        </h3>

        <p className="text-white/50 text-sm leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2 mt-1">
          {Object.entries(project.tech).map(([category, items]) =>
            items?.map((item) => (
              <span
                key={`${category}-${item}`}
                className="px-2 py-0.5 rounded text-xs bg-neon-blue/10 text-neon-blue border border-neon-blue/20"
              >
                {item}
              </span>
            ))
          )}
        </div>

        {/* Action buttons — only render when URL is not null */}
        <div className="flex gap-3 mt-auto pt-4">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View live demo of ${project.title}`}
              className="px-4 py-2 rounded-md bg-neon-blue text-white text-sm font-medium hover:opacity-80 transition-all"
            >
              Live Demo
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source code of ${project.title} on GitHub`}
              className="px-4 py-2 rounded-md border border-white/20 text-white text-sm hover:border-neon-blue hover:text-neon-blue transition-all"
            >
              GitHub
            </a>
          )}
          {!project.live && !project.github && (
            <span className="text-white/30 text-xs italic">Coming soon</span>
          )}
        </div>
      </div>
    </motion.article>
  )
}
