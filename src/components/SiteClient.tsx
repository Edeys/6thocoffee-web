"use client";

import { useState } from "react";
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
import PartnerSection from "@/components/PartnerSection";
import Footer from "@/components/Footer";

export default function SiteClient() {
  const [lang, setLang] = useState<Lang>("vi");

  return (
    <div className="min-h-screen bg-white text-[var(--ink)]">
      <Navbar lang={lang} onLangChange={setLang} />
      <main>
        <Hero lang={lang} />
        <OdometerBand lang={lang} />
        <ManifestoSection lang={lang} />
        <ProcessingJourney lang={lang} />
        <TerroirExplorer lang={lang} />
        <ProductionAndQC lang={lang} />
        <TeamAndMilestones lang={lang} />
        <PortfolioSection lang={lang} />
        <PartnerSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
