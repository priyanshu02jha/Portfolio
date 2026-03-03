"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Publications", href: "#publications" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsScrolled(currentScrollY > 60)
      // Auto-close menu when scrolling
      if (Math.abs(currentScrollY - lastScrollY.current) > 40) {
        setIsMenuOpen(false)
      }
      lastScrollY.current = currentScrollY
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    setIsMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
            ? "backdrop-blur-md bg-black/40 border-b border-white/10"
            : "bg-transparent border-b border-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
            whileHover={{ scale: 1.05 }}
            className="text-2xl bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent cursor-pointer flex-shrink-0"
            style={{ fontFamily: "var(--font-dancing, 'Dancing Script', cursive)", fontWeight: 700 }}
          >
            Priyanshu Kumar Jha
          </motion.a>

          {/* Desktop horizontal nav — visible only when NOT scrolled */}
          <AnimatePresence>
            {!isScrolled && (
              <motion.nav
                key="desktop-nav"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="hidden md:flex items-center gap-8"
              >
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className="text-gray-300 hover:text-white font-medium transition-colors duration-300 relative group cursor-pointer"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 group-hover:w-full transition-all duration-300" />
                  </button>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>

          {/* Animated hamburger — appears when scrolled, always visible */}
          <AnimatePresence>
            {isScrolled && (
              <motion.button
                key="hamburger"
                initial={{ opacity: 0, scale: 0.7, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.7, rotate: -90 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                onClick={() => setIsMenuOpen((prev) => !prev)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Toggle menu"
                className="relative inline-flex items-center justify-center w-11 h-11 rounded-xl cursor-pointer border border-white/20 text-white transition-all"
                style={{
                  background: isMenuOpen
                    ? "linear-gradient(135deg, #6366f1, #a855f7)"
                    : "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                  boxShadow: isMenuOpen
                    ? "0 0 20px rgba(168,85,247,0.6), 0 0 40px rgba(99,102,241,0.3)"
                    : "0 0 16px rgba(99,102,241,0.5), 0 0 32px rgba(59,130,246,0.2)",
                }}
              >
                {/* Pulsing ring animation */}
                <motion.span
                  className="absolute inset-0 rounded-xl"
                  animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    border: "2px solid rgba(139,92,246,0.7)",
                  }}
                />
                <AnimatePresence mode="wait" initial={false}>
                  {isMenuOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <X size={22} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="open"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Menu size={22} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Slide-out vertical nav panel (hamburger mode) */}
      <AnimatePresence>
        {isMenuOpen && isScrolled && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
            />

            {/* Nav panel — below header, slides from right */}
            <motion.nav
              key="navpanel"
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 27 }}
              className="fixed top-[73px] right-0 bottom-0 z-50 w-60 flex flex-col pt-6 pb-10 px-6"
              style={{
                background: "linear-gradient(180deg, rgba(10,10,22,0.98) 0%, rgba(7,7,16,0.99) 100%)",
                borderLeft: "1px solid rgba(139,92,246,0.2)",
                boxShadow: "-8px 0 40px rgba(99,102,241,0.15)",
              }}
            >
              {navItems.map((item, index) => (
                <motion.button
                  key={item.href}
                  initial={{ x: 40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 40, opacity: 0 }}
                  transition={{ delay: index * 0.055 + 0.05, duration: 0.22 }}
                  onClick={() => scrollToSection(item.href)}
                  className="text-left text-base font-medium text-gray-300 hover:text-white py-4 border-b border-white/5 relative group cursor-pointer transition-colors duration-300 flex items-center gap-3"
                >
                  <span className="w-1 h-1 rounded-full bg-purple-400 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="group-hover:translate-x-1 transition-transform duration-300">
                    {item.label}
                  </span>
                </motion.button>
              ))}

              {/* Bottom glow */}
              <div
                className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
                style={{ background: "linear-gradient(to top, rgba(99,102,241,0.1), transparent)" }}
              />
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
