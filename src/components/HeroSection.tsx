import { HERO_CAMPUS_URL } from '../data/schoolData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigate: (section: 'principal' | 'contact') => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-gutter-xl px-gutter-md md:px-gutter-lg overflow-hidden bg-charcoal-deep"
    >
      {/* Full-bleed Campus Background Photo */}
      <div className="absolute inset-0">
        <SafeImage
          src={HERO_CAMPUS_URL}
          alt="Bosila High School campus in Mohammadpur, Dhaka with students in white shirts, black trousers, and light blue uniforms"
          className="w-full h-full object-cover object-center"
          fallbackIcon="apartment"
          fallbackClassName="text-sky-accent/40"
        />
      </div>

      {/* Atmospheric Dark Charcoal & Sky-Blue Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-deep/85 via-charcoal-deep/65 to-charcoal-deep/90" />

      {/* Soft Ambient Glass Orbs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sky-accent/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 -right-24 w-96 h-96 rounded-full bg-sky-primary/25 blur-3xl pointer-events-none" />

      {/* Hero Centerpiece */}
      <div className="relative z-10 max-w-6xl mx-auto w-full flex-1 flex flex-col justify-center items-center text-center py-gutter-xl">
        {/* Top Pill Badge */}
        <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-charcoal-deep/65 backdrop-blur-xl border border-crisp-white/30 shadow-md mb-gutter-lg">
          <span className="w-2 h-2 rounded-full bg-sky-accent" />
          <span className="font-label text-label-sm text-crisp-white tracking-wider uppercase">
            GOVERNMENT HIGH SCHOOL • MOHAMMADPUR, DHAKA
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-crisp-white text-balance max-w-4xl mb-gutter-md drop-shadow-sm">
          Bosila High School
        </h1>

        {/* Subtitle */}
        <p className="font-body text-body-md md:text-body-lg text-sky-tint text-pretty max-w-2xl mb-gutter-xl">
          Empowering students in Mohammadpur with strong values, digital learning, and dedicated mentorship.
        </p>

        {/* Two Prominent Pill Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-gutter-md">
          <a
            href="#principal"
            onClick={() => onNavigate('principal')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-primary text-crisp-white font-label text-label-lg shadow-lg shadow-charcoal-deep/35 border border-sky-accent/60 hover:bg-sky-primary hover:-translate-y-0.5 transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-accent whitespace-nowrap shrink-0"
          >
            <span>Explore ↓</span>
          </a>

          <a
            href="#contact"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-charcoal-deep/55 backdrop-blur-xl text-crisp-white font-label text-label-lg border border-crisp-white/40 shadow-lg hover:bg-charcoal-deep/75 hover:-translate-y-0.5 transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-white whitespace-nowrap shrink-0"
          >
            <span>Contact Us</span>
          </a>
        </div>
      </div>

      {/* Floating Liquid Glass Stats Bar at Bottom of Hero */}
      <div className="relative z-10 max-w-5xl mx-auto w-full mt-gutter-lg">
        <div className="rounded-2xl bg-charcoal-deep/65 backdrop-blur-2xl border border-crisp-white/25 shadow-2xl p-gutter-md md:p-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg divide-y md:divide-y-0 md:divide-x divide-crisp-white/20">
            {/* Metric 1: Total Students */}
            <div className="flex items-center justify-between md:justify-center gap-gutter-md pt-2 md:pt-0">
              <div className="w-12 h-12 rounded-full bg-crisp-white/15 border border-crisp-white/25 flex items-center justify-center text-sky-accent shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  groups
                </span>
              </div>
              <div className="text-right md:text-left">
                <div className="font-display text-headline-lg-mobile md:text-headline-lg text-crisp-white tabular-nums leading-none">
                  1000+
                </div>
                <div className="font-label text-label-md text-sky-tint mt-1">
                  Total Students
                </div>
              </div>
            </div>

            {/* Metric 2: Qualityful Teachers */}
            <div className="flex items-center justify-between md:justify-center gap-gutter-md pt-gutter-md md:pt-0 md:pl-gutter-lg">
              <div className="w-12 h-12 rounded-full bg-light-primary text-crisp-white border border-sky-accent flex items-center justify-center shadow-md shadow-sky-primary/40 shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  workspace_premium
                </span>
              </div>
              <div className="text-right md:text-left">
                <div className="flex items-center justify-end md:justify-start gap-2">
                  <span className="font-display text-headline-lg-mobile md:text-headline-lg text-crisp-white tabular-nums leading-none">
                    18
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-light-primary border border-sky-accent/60 font-label text-label-sm text-crisp-white">
                    MENTORS
                  </span>
                </div>
                <div className="font-label text-label-md text-crisp-white mt-1">
                  Qualityful Teachers
                </div>
              </div>
            </div>

            {/* Metric 3: Pass Count / Pass Rate */}
            <div className="flex items-center justify-between md:justify-center gap-gutter-md pt-gutter-md md:pt-0 md:pl-gutter-lg">
              <div className="w-12 h-12 rounded-full bg-crisp-white/15 border border-crisp-white/25 flex items-center justify-center text-sky-accent shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  verified
                </span>
              </div>
              <div className="text-right md:text-left">
                <div className="font-display text-headline-lg-mobile md:text-headline-lg text-crisp-white tabular-nums leading-none">
                  48.6%
                </div>
                <div className="font-label text-label-md text-sky-tint mt-1">
                  SSC Pass Rate (312 Passed)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
