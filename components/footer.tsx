"use client"

import { Github, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer
      className="py-8 px-4 md:px-8 lg:px-20 border-t border-white/10"
      style={{ background: "#080810" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Priyanshu Kumar Jha. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/priyanshu02jha/Portfolio_1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="mailto:priyanshu02.jha@gmail.com"
            className="text-gray-500 hover:text-white transition-colors"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
