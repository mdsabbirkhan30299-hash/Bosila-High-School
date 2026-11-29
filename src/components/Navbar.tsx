import { useEffect, useRef, useState } from 'react';
import { SCHOOL_CREST_URL } from '../data/schoolData';
import { SafeImage } from './SafeImage';

export type NavSectionId = 'home' | 'principal' | 'teachers' | 'features' | 'contact';

interface NavbarProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  onOpenAddTeacher: () => void;
  teacherCount: number;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'principal', label: 'Principal' },
  { id: 'teachers', label: 'Teachers' },
  { id: 'features', label: 'Features' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  activeSection,
  onSelectSection,
  onOpenAddTeacher,
  teacherCount,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
        setPortalOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setPortalOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  function handleNavClick(id: NavSectionId) {
    onSelectSection(id);
    setMenuOpen(false);
    setPortalOpen(false);
  }

  function handleProfileToggle() {
    if (window.innerWidth < 1024) {
      setMenuOpen((prev) => !prev);
      setPortalOpen(false);
    } else {
      setPortalOpen((prev) => !prev);
      setMenuOpen(false);
    }
  }

  return (
    <header
      ref={headerRef}
      className="fixed top-4 left-0 right-0 z-50 px-gutter-md md:px-gutter-lg pointer-events-none"
    >
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto max-w-6xl mx-auto rounded-full bg-crisp-white/80 backdrop-blur-xl border border-crisp-white/90 shadow-lg shadow-charcoal-deep/10 px-gutter-md py-2.5 flex items-center justify-between gap-gutter-md"
      >
        {/* Left: School Crest Logo + Name */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-gutter-sm shrink-0 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-full pr-2"
        >
          <div className="w-10 h-10 rounded-full bg-crisp-white overflow-hidden flex items-center justify-center shadow-md shadow-light-primary/25 border border-sky-accent/50 shrink-0">
            <SafeImage
              src={SCHOOL_CREST_URL}
              alt="Bosila High School Logo"
              className="w-full h-full object-cover"
              fallbackIcon="school"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-charcoal-deep leading-tight whitespace-nowrap">
              Bosila High School
            </span>
            <span className="font-label text-label-sm text-light-primary hidden sm:inline whitespace-nowrap">
              MOHAMMADPUR • DHAKA
            </span>
          </div>
        </a>

        {/* Center: Pill-Shaped Navigation Items */}
        <ul
          id="desktop-nav"
          className="hidden lg:flex items-center gap-1 bg-sky-tint/60 p-1 rounded-full border border-crisp-white/80"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`inline-flex items-center px-gutter-md py-2 rounded-full font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-light-primary text-crisp-white shadow-sm shadow-light-primary/25'
                      : 'text-charcoal-deep hover:bg-crisp-white/80 hover:text-light-primary'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Circular Glass Profile / Menu Icon */}
        <div className="flex items-center gap-gutter-sm shrink-0 relative">
          <button
            type="button"
            onClick={handleProfileToggle}
            aria-label="Open navigation or school summary"
            aria-expanded={menuOpen || portalOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-sky-tint/80 backdrop-blur-xl text-charcoal-deep border border-crisp-white shadow-sm hover:bg-crisp-white transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {menuOpen || portalOpen ? 'close' : 'person'}
            </span>
          </button>

          {/* Desktop Quick School Card Popover */}
          {portalOpen && (
            <div className="hidden lg:flex flex-col gap-gutter-sm absolute right-0 top-14 w-72 rounded-xl bg-crisp-white/95 backdrop-blur-2xl border border-crisp-white shadow-2xl p-gutter-md text-left">
              <div className="flex items-center justify-between border-b border-sky-tint pb-gutter-sm">
                <div>
                  <p className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    SCHOOL PORTAL
                  </p>
                  <p className="font-headline text-title-md text-charcoal-deep">
                    EIIN: 108245
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-sky-tint text-light-primary font-label text-label-sm tabular-nums">
                  {teacherCount} Faculty
                </span>
              </div>
              <div className="flex flex-col gap-1.5 font-body text-body-sm text-charcoal-slate">
                <p>Dhaka Education Board • Est. 1978</p>
                <p>Sun – Thu • 8:00 AM – 4:00 PM</p>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setPortalOpen(false);
                    onOpenAddTeacher();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-light-primary text-crisp-white font-label text-label-sm hover:bg-sky-primary transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    person_add
                  </span>
                  <span>Add Teacher</span>
                </button>
                <a
                  href="#contact"
                  onClick={() => handleNavClick('contact')}
                  className="inline-flex items-center justify-center px-3 py-2 rounded-full bg-sky-tint text-charcoal-deep font-label text-label-sm hover:bg-sky-accent/30 transition-colors"
                >
                  Office Info
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Mobile Dropdown Glass Menu */}
      {menuOpen && (
        <div className="lg:hidden pointer-events-auto max-w-6xl mx-auto mt-2 rounded-xl bg-crisp-white/95 backdrop-blur-xl border border-crisp-white shadow-xl p-gutter-md">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`block px-gutter-md py-2.5 rounded-full font-label text-label-md transition-colors ${
                      isActive
                        ? 'bg-light-primary text-crisp-white'
                        : 'text-charcoal-deep hover:bg-sky-tint/60'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
