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
      setScrolled(window.scrollY > 16);

      const sections = ["beranda", "tentang", "proyek", "pengalaman", "kontak"];
      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          if (scrollPosition >= el.offsetTop) {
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
    }, 160);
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
      window.scrollTo({
        top: targetElement.offsetTop - navHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full max-w-[100vw] z-50 transition-all duration-300 pt-[env(safe-area-inset-top)] ${
        scrolled
          ? "bg-paper-50/92 backdrop-blur-md border-b border-rule-200"
          : "bg-paper-50/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px] gap-2 sm:gap-3">
          {/* Brand Monogram */}
          <a
            href="#beranda"
            onClick={(e) => handleNavClick(e, "#beranda")}
            className="flex items-center gap-2.5 group focus:outline-none min-w-0 flex-1 lg:flex-initial btn-squeeze"
            aria-label="Kembali ke Beranda Muhammad Mirza Fatih"
          >
            <div className="w-8 h-8 rounded-lg bg-ink-900 text-paper-50 flex items-center justify-center shrink-0 font-extrabold text-sm tracking-tight group-hover:bg-studio-600 transition-colors">
              M
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[13px] sm:text-sm font-bold text-ink-900 tracking-tight truncate">
                Muhammad Mirza Fatih
              </span>
              <span className="text-[10px] font-mono text-ink-500 hidden sm:block">
                UI/UX Designer
              </span>
            </div>
          </a>

          {/* Desktop Navigation with Sliding Indicator */}
          <nav
            ref={navContainerRef}
            className="hidden lg:flex items-center gap-0.5 relative p-1 rounded-xl bg-paper-100 border border-rule-200"
            aria-label="Navigasi Utama"
          >
            {pillStyle.width > 0 && (
              <span
                aria-hidden="true"
                style={{
                  transform: `translateX(${pillStyle.left - 4}px)`,
                  width: `${pillStyle.width}px`,
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="absolute top-1 bottom-1 left-1 rounded-lg bg-white border border-rule-200 shadow-sm transition-all duration-300 pointer-events-none"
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
                  className={`relative z-10 px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-colors duration-200 btn-squeeze ${
                    isActive ? "text-ink-900 font-semibold" : "text-ink-500 hover:text-ink-900"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCvModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-ink-700 bg-white hover:bg-paper-100 border border-rule-200 hover:border-rule-300 btn-squeeze min-h-[38px]"
              title="Pratinjau CV"
            >
              <FileText className="w-3.5 h-3.5 text-ink-500" />
              <span>Lihat CV</span>
            </button>
            <a
              href="/CV_Muhammad_Mirza_Fatih.pdf"
              download="CV_Muhammad_Mirza_Fatih.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-ink-900 hover:bg-studio-700 btn-squeeze min-h-[38px]"
              aria-label="Unduh Berkas CV PDF Muhammad Mirza Fatih"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh CV</span>
            </a>
          </div>

          {/* Mobile & Tablet Action Buttons (< lg) */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href="/CV_Muhammad_Mirza_Fatih.pdf"
              download="CV_Muhammad_Mirza_Fatih.pdf"
              className="px-2.5 sm:px-3 py-2 rounded-lg bg-ink-900 text-white text-xs font-semibold flex items-center gap-1 sm:gap-1.5 btn-squeeze min-h-[40px]"
              aria-label="Unduh CV PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CV</span>
            </a>
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="p-2 sm:p-2.5 rounded-lg text-ink-700 hover:text-ink-900 bg-white border border-rule-200 focus:outline-none btn-squeeze min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden bg-paper-50/98 backdrop-blur-lg border-b border-rule-200 px-4 sm:px-6 pt-3 pb-6 ${
            mobileClosing ? "drawer-exit" : "drawer-enter"
          }`}
        >
          <nav className="flex flex-col space-y-1 mb-5" aria-label="Menu Ponsel dan Tablet">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3.5 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between btn-squeeze min-h-[44px] ${
                    isActive
                      ? "text-ink-900 font-semibold bg-white border border-rule-200"
                      : "text-ink-700 hover:bg-paper-100"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-studio-600" />}
                </a>
              );
            })}
          </nav>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-rule-200">
            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                setTimeout(onOpenCvModal, 170);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold text-ink-900 bg-white border border-rule-200 btn-squeeze min-h-[44px]"
            >
              <FileText className="w-4 h-4 text-ink-500" />
              <span>Pratinjau CV</span>
            </button>
            <a
              href="/CV_Muhammad_Mirza_Fatih.pdf"
              download="CV_Muhammad_Mirza_Fatih.pdf"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold text-white bg-ink-900 hover:bg-studio-700 btn-squeeze min-h-[44px]"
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
