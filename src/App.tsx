import { useEffect, useMemo, useState } from 'react';
import { ContactFeedbackSection } from './components/ContactFeedbackSection';
import { EducationSections } from './components/EducationSections';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InteractiveHub } from './components/InteractiveHub';
import { Navbar } from './components/Navbar';
import { TakeActionSection } from './components/TakeActionSection';
import { ACTION_PILLARS } from './data/waterData';

const STORAGE_KEYS = {
  bonusLitres: 'sdg6_bonus_litres',
  habits: 'sdg6_checked_habits',
  pledges: 'sdg6_committed_pillars',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [bonusLitres, setBonusLitres] = useState<number>(() =>
    loadJson<number>(STORAGE_KEYS.bonusLitres, 25)
  );
  const [checkedHabits, setCheckedHabits] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEYS.habits, ['c1', 'c4'])
  );
  const [committedIds, setCommittedIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEYS.pledges, [])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bonusLitres, JSON.stringify(bonusLitres));
    } catch {
      // Ignore storage quota errors
    }
  }, [bonusLitres]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.habits, JSON.stringify(checkedHabits));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedHabits]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.pledges, JSON.stringify(committedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [committedIds]);

  const pledgeLitres = useMemo(() => {
    return ACTION_PILLARS.reduce(
      (sum, p) => (committedIds.includes(p.id) ? sum + p.litresSaved : sum),
      0
    );
  }, [committedIds]);

  const handleToggleCommit = (pillarId: string) => {
    setCommittedIds((prev) =>
      prev.includes(pillarId) ? prev.filter((id) => id !== pillarId) : [...prev, pillarId]
    );
  };

  const handleToggleHabit = (habitId: string) => {
    setCheckedHabits((prev) =>
      prev.includes(habitId) ? prev.filter((id) => id !== habitId) : [...prev, habitId]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FBFE] text-[#0B253A]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <EducationSections />
        <TakeActionSection
          committedIds={committedIds}
          onToggleCommit={handleToggleCommit}
        />
        <InteractiveHub
          bonusLitres={bonusLitres}
          onAddBonusLitres={(amount) => setBonusLitres((prev) => prev + amount)}
          onResetBonusLitres={() => setBonusLitres(0)}
          checkedHabits={checkedHabits}
          onToggleHabit={handleToggleHabit}
          onResetHabits={() => setCheckedHabits([])}
          pledgeLitres={pledgeLitres}
        />
        <ContactFeedbackSection />
      </main>
      <Footer />
    </div>
  );
}
