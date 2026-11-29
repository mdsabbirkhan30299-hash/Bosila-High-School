import { SCHOOL_CREST_URL } from '../data/schoolData';
import type { NavSectionId } from './Navbar';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onSelectSection: (section: NavSectionId) => void;
}

export function Footer({ onSelectSection }: FooterProps) {
  return (
    <footer
      id="contact"
      className="bg-charcoal-deep text-crisp-white border-t border-crisp-white/10 relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/4 w-96 h-48 rounded-full bg-sky-primary/15 blur-3xl pointer-events-none" />
      <div className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl">
        <div className="rounded-2xl bg-crisp-white/5 backdrop-blur-xl border border-crisp-white/10 p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          {/* Brand & Address */}
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-10 h-10 rounded-full bg-crisp-white overflow-hidden flex items-center justify-center border border-sky-accent/50 shrink-0">
                <SafeImage
                  src={SCHOOL_CREST_URL}
                  alt="Bosila High School Logo"
                  className="w-full h-full object-cover"
                  fallbackIcon="school"
                />
              </div>
              <span className="font-headline text-title-md text-crisp-white whitespace-nowrap">
                Bosila High School, Mohammadpur
              </span>
            </div>
            <p className="font-body text-body-sm text-sky-tint/90 text-pretty mt-1">
              Bosila Road, Mohammadpur, Dhaka-1207, Bangladesh. Empowering young learners with Qualityful Teachers and modern facilities.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md text-sky-accent uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 font-body text-body-sm text-sky-tint">
              <li>
                <a
                  href="#home"
                  onClick={() => onSelectSection('home')}
                  className="hover:text-crisp-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#principal"
                  onClick={() => onSelectSection('principal')}
                  className="hover:text-crisp-white transition-colors"
                >
                  Principal
                </a>
              </li>
              <li>
                <a
                  href="#teachers"
                  onClick={() => onSelectSection('teachers')}
                  className="hover:text-crisp-white transition-colors"
                >
                  Our Teachers
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  onClick={() => onSelectSection('features')}
                  className="hover:text-crisp-white transition-colors"
                >
                  Clubs &amp; Labs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md text-sky-accent uppercase tracking-wider">
              School Office
            </h3>
            <div className="flex flex-col gap-2 font-body text-body-sm text-sky-tint">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-body-md text-sky-accent" aria-hidden="true">
                  call
                </span>
                <span className="tabular-nums">+880 2-5815-XXXX</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-body-md text-sky-accent" aria-hidden="true">
                  mail
                </span>
                <span>info@bosilahighschool.edu.bd</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-body-md text-sky-accent" aria-hidden="true">
                  schedule
                </span>
                <span>Sun – Thu: 8:00 AM – 4:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-gutter-lg pt-gutter-md border-t border-crisp-white/10 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-sky-tint/80">
          <span>© 1978 Bosila High School, Mohammadpur, Dhaka. All rights reserved.</span>
          <span className="font-label text-label-sm text-sky-accent">
            EIIN: 108245 • DHAKA BOARD
          </span>
        </div>
      </div>
    </footer>
  );
}
