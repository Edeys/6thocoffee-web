"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/data/brand";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import OdometerBand from "@/components/OdometerBand";
import ManifestoSection from "@/components/ManifestoSection";
import ProcessingJourney from "@/components/ProcessingJourney";
import TerroirExplorer from "@/components/TerroirExplorer";
import ProductionAndQC from "@/components/ProductionAndQC";
import TeamAndMilestones from "@/components/TeamAndMilestones";
import PortfolioSection from "@/components/PortfolioSection";
import KnowledgeAndFAQ from "@/components/KnowledgeAndFAQ";
import PartnerSection from "@/components/PartnerSection";
import Footer from "@/components/Footer";

export default function SiteClient() {
  const [lang, setLang] = useState<Lang>("vi");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-white text-[var(--ink)]">
      {/* Pure CSS Scroll-Driven Reading Progress Indicator */}
      <div id="scroll-progress" aria-hidden="true" />

      {/* Keyboard Skip Link (Accessible Landmark Navigation) */}
      <a href="#main-content" className="skip-link visually-hidden">
        {lang === "vi" ? "Chuyển thẳng tới nội dung chính" : "Skip to main content"}
      </a>

      <Navbar lang={lang} onLangChange={setLang} />

      <main id="main-content" tabIndex={-1}>
        <Hero lang={lang} />
        <OdometerBand lang={lang} />
        <ManifestoSection lang={lang} />
        <ProcessingJourney lang={lang} />
        <TerroirExplorer lang={lang} />
        <ProductionAndQC lang={lang} />
        <TeamAndMilestones lang={lang} />
        <PortfolioSection lang={lang} />
        <KnowledgeAndFAQ lang={lang} />
        <PartnerSection lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
  );
}
