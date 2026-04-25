'use client'

import { FaGithub, FaLinkedin, FaBehance } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 px-6 mt-20 flex flex-col">
      <div className="max-w-6xl mx-auto flex flex-col  items-center gap-6">

        <p className="text-white/60 text-sm">
          © {new Date().getFullYear()} Ahmed. All rights reserved.
        </p>
       
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/ahmed-206"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-neon-blue transition-all hover:scale-110"
          >
            <FaGithub size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/ahmed-ramadan-a12b92229/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-neon-blue transition-all hover:scale-110"
          >
            <FaLinkedin size={20} />
          </a>

          <a
            href="https://www.behance.net/ahmedrm206"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-neon-blue transition-all hover:scale-110"
          >
            <FaBehance size={20} />
          </a>
        </div>
      </div>
    </footer>
  )
}