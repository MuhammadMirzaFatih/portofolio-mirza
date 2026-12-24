"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X, Download, FileText } from "lucide-react";

interface NavbarProps {
  onOpenCvModal: () => void;
}

export default function Navbar({ onOpenCvModal }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("beranda");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [mobileClosing, setMobileClosing] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  const navContainerRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  const navLinks = [
    { label: "Beranda", href: "#beranda" },
    { label: "Tentang", href: "#tentang" },
    { label: "Proyek", href: "#proyek" },
    { label: "Pengalaman", href: "#pengalaman" },
    { label: "Kontak", href: "#kontak" },
  ];

  const updatePill = useCallback(() => {
    const activeLink = linkRefs.current[activeSection];
    if (activeLink) {
      setPillStyle({
        left: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
      });
    }
  }, [activeSection]);

  useEffect(() => {
    updatePill();
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [updatePill]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["beranda", "tentang", "proyek", "pengalaman", "kontak"];
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => {
    if (!mobileMenuOpen || mobileClosing) return;
    setMobileClosing(true);
    setTimeout(() => {
      setMobileMenuOpen(false);
      setMobileClosing(false);
    }, 170);
  };

  const toggleMobileMenu = () => {
    if (mobileMenuOpen) {
      closeMobileMenu();
    } else {
      setMobileMenuOpen(true);
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    setActiveSection(targetId);
    closeMobileMenu();

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navHeight = 72;
      const targetPosition = targetElement.offsetTop - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full max-w-[100vw] z-50 transition-all duration-300 pt-[env(safe-area-inset-top)] ${
        scrolled
          ? "bg-navy-950/90 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/20"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-3">
          {/* Logo / Brand */}
          <a
            href="#beranda"
            onClick={(e) => handleNavClick(e, "#beranda")}
            className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none min-w-0 flex-1 lg:flex-initial btn-squeeze"
            aria-label="Kembali ke Beranda Muhammad Mirza Fatih"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 p-[1.5px] transition-transform duration-300 group-hover:scale-105 shrink-0">
              <div className="w-full h-full bg-navy-900 rounded-[10px] flex items-center justify-center">
                <span className="font-extrabold text-cyan-400 text-sm sm:text-base tracking-tighter">M</span>
              </div>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[13px] sm:text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors truncate">
                Muhammad Mirza Fatih
              </span>
              <span className="text-[10px] font-medium text-slate-400 hidden sm:block">
                UI/UX Designer
              </span>
            </div>
          </a>

          {/* Desktop Navigation with Sliding Active Pill (#6) */}
          <nav
            ref={navContainerRef}
            className="hidden lg:flex items-center gap-1 relative p-1 rounded-xl bg-navy-900/50 border border-slate-800/60"
            aria-label="Navigasi Utama"
          >
            {/* Sliding active background indicator */}
            {pillStyle.width > 0 && (
              <span
                aria-hidden="true"
                style={{
                  transform: `translateX(${pillStyle.left - 4}px)`,
                  width: `${pillStyle.width}px`,
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="absolute top-1 bottom-1 left-1 rounded-lg bg-cyan-950/80 border border-cyan-500/30 transition-all duration-300 pointer-events-none"
              />
            )}

            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  ref={(el) => {
                    linkRefs.current[id] = el;
                  }}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative z-10 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 btn-squeeze ${
                    isActive ? "text-cyan-300 font-semibold" : "text-slate-300 hover:text-white"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop & Tablet CTA Buttons */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCvModal}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-cyan-500/40 shadow-sm group btn-squeeze min-h-[38px]"
              title="Pratinjau CV"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span>Lihat CV</span>
            </button>
            <a
              href="/CV_Muhammad_Mirza_Fatih.pdf"
              download="CV_Muhammad_Mirza_Fatih.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-navy-950 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 shadow-cyan-glow hover:shadow-cyan-500/50 btn-squeeze min-h-[38px]"
              aria-label="Unduh Berkas CV PDF Muhammad Mirza Fatih"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh CV</span>
            </a>
          </div>

          {/* Mobile & Tablet Hamburger Button (< lg so iPad portrait also gets clean drawer) */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href="/CV_Muhammad_Mirza_Fatih.pdf"
              download="CV_Muhammad_Mirza_Fatih.pdf"
              className="px-2.5 sm:px-3 py-2 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-xs font-semibold flex items-center gap-1 sm:gap-1.5 btn-squeeze min-h-[40px]"
              aria-label="Unduh CV PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CV</span>
            </a>
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="p-2 sm:p-2.5 rounded-xl text-slate-300 hover:text-white bg-slate-800/70 border border-slate-700/70 focus:outline-none focus:ring-2 focus:ring-cyan-400 btn-squeeze min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer Menu with Enter & Exit Animation (#17) */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden bg-navy-950/95 backdrop-blur-xl border-b border-slate-800 px-4 sm:px-6 pt-3 pb-6 ${
            mobileClosing ? "drawer-exit" : "drawer-enter"
          }`}
        >
          <nav className="flex flex-col space-y-1.5 mb-5" aria-label="Menu Ponsel dan Tablet">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors flex items-center justify-between btn-squeeze min-h-[44px] ${
                    isActive
                      ? "text-cyan-400 bg-cyan-950/50 border border-cyan-500/20"
                      : "text-slate-300 hover:bg-slate-800/50"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-cyan-400" />}
                </a>
              );
            })}
          </nav>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-slate-800/80">
            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                setTimeout(onOpenCvModal, 180);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800 border border-slate-700 btn-squeeze min-h-[44px]"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Pratinjau CV</span>
            </button>
            <a
              href="/CV_Muhammad_Mirza_Fatih.pdf"
              download="CV_Muhammad_Mirza_Fatih.pdf"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-navy-950 bg-cyan-400 hover:bg-cyan-300 shadow-cyan-glow btn-squeeze min-h-[44px]"
              onClick={closeMobileMenu}
            >
              <Download className="w-4 h-4" />
              <span>Unduh Berkas CV (.PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
