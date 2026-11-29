import { useEffect, useState } from 'react';
import { AddTeacherModal } from './components/AddTeacherModal';
import { FacilityDetailModal } from './components/FacilityDetailModal';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LeadershipSection } from './components/LeadershipSection';
import { Navbar, type NavSectionId } from './components/Navbar';
import { TeacherProfileModal } from './components/TeacherProfileModal';
import { TeachersSection } from './components/TeachersSection';
import { INITIAL_TEACHERS, type FacilityClub, type Teacher } from './data/schoolData';

const STORAGE_KEY = 'bosila_high_school_custom_teachers_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Teacher[];
        if (Array.isArray(parsed)) {
          return [...INITIAL_TEACHERS, ...parsed];
        }
      }
    } catch {
      // Ignore storage read errors in restricted frames
    }
    return INITIAL_TEACHERS;
  });

  const [isAddTeacherOpen, setIsAddTeacherOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [selectedFacility, setSelectedFacility] = useState<FacilityClub | null>(null);

  useEffect(() => {
    const customTeachers = teachers.filter((t) => !t.id.startsWith('teacher-'));
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customTeachers));
    } catch {
      // Ignore storage write errors
    }
  }, [teachers]);

  useEffect(() => {
    const sectionIds: NavSectionId[] = ['home', 'principal', 'teachers', 'features', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as NavSectionId);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  function handleAddTeacher(newTeacher: Teacher) {
    setTeachers((prev) => [...prev, newTeacher]);
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <Navbar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onOpenAddTeacher={() => setIsAddTeacherOpen(true)}
        teacherCount={teachers.length}
      />

      <main className="flex-1">
        <HeroSection onNavigate={setActiveSection} />

        {/* Ambient Sky Mesh Wrapper for Light Content Sections */}
        <div className="relative bg-gradient-to-b from-sky-tint/50 via-crisp-white to-sky-tint/60">
          {/* Decorative Ambient Orbs */}
          <div className="absolute top-32 left-10 w-80 h-80 rounded-full bg-sky-accent/20 blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-sky-primary/15 blur-3xl pointer-events-none" />

          <LeadershipSection />

          <TeachersSection
            teachers={teachers}
            onSelectTeacher={setSelectedTeacher}
            onOpenAddTeacher={() => setIsAddTeacherOpen(true)}
          />

          <FeaturesSection onSelectFacility={setSelectedFacility} />
        </div>
      </main>

      <Footer onSelectSection={setActiveSection} />

      <AddTeacherModal
        isOpen={isAddTeacherOpen}
        onClose={() => setIsAddTeacherOpen(false)}
        onAddTeacher={handleAddTeacher}
      />

      <TeacherProfileModal
        teacher={selectedTeacher}
        onClose={() => setSelectedTeacher(null)}
      />

      <FacilityDetailModal
        facility={selectedFacility}
        onClose={() => setSelectedFacility(null)}
      />
    </div>
  );
}
