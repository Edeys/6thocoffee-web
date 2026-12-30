"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_LOTS, TERROIR_PROFILES, type Lang } from "@/data/brand";
import ChapterTabs from "./ChapterTabs";
import OriginMapAndSeasons from "./OriginMapAndSeasons";

export default function TerroirExplorer({ lang }: { lang: Lang }) {
  const [selected, setSelected] = useState(0);
  const current = TERROIR_PROFILES[selected];
  const vi = lang === "vi";
  const facts = [
    { label: vi ? "Xuất xứ" : "Origin", text: current.origin },
    { label: vi ? "Giống hạt" : "Variety", text: current.variety },
    { label: vi ? "Thu hái" : "Picking", text: current.ripeness },
    { label: vi ? "Sơ chế" : "Process", text: current.process },
    { label: vi ? "Hương vị" : "Tasting notes", text: current.notes },
  ];
  const traits = [
    { label: vi ? "Độ đậm" : "Body", value: current.sensory.body },
    { label: vi ? "Độ chua" : "Acidity", value: current.sensory.acidity },
    { label: vi ? "Hương thơm" : "Aroma", value: current.sensory.aroma },
    { label: "Caffeine", value: current.sensory.caffeine },
  ];

  return (
    <section id="vung-trong" className="cv-auto border-b border-[var(--line)] bg-white">
      <div className="chapter-inner">
        <div className="chapter-heading">
          <div>
            <p className="eyebrow-mono">{vi ? "03 · Vùng trồng và sơ chế" : "03 · Origins and processing"}</p>
            <h2>{vi ? "Di Linh và Cầu Đất" : "Di Linh and Cau Dat"}</h2>
          </div>
          <p>
            {vi
              ? "Ở Di Linh, nhà 6 Thọ chăm 9 ha cà phê trên triền núi Blah Yằng. Hạt Arabica đến từ những vườn liên kết ở Cầu Đất, Đà Lạt."
              : "Our family tends nine hectares of coffee on the slopes of Blah Yang in Di Linh. Our Arabica comes from partner farms in Cau Dat, Da Lat."}
          </p>
        </div>
        <ChapterTabs
          id="ho-so-hat"
          label={vi ? "Chọn loại hạt và cách sơ chế" : "Choose a coffee and process"}
          tabs={TERROIR_PROFILES.map(profile => profile.shortLabel[lang])}
          selected={selected}
          onSelect={setSelected}
        >
          <div className="chapter-spread origin-profile">
            <figure>
              <div className="chapter-photo" data-portrait={current.imageHeight > current.imageWidth}>
                <img
                  src={current.image}
                  width={current.imageWidth}
                  height={current.imageHeight}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: current.imagePosition }}
                  alt={current.imageAlt[lang]}
                />
              </div>
              <figcaption>
                <span>{current.code}</span>
                {current.imageAlt[lang]}
              </figcaption>
            </figure>
            <div className="chapter-copy">
              <h3>{current.title[lang]}</h3>
              <p>{current.subtitle[lang]}</p>
              <dl className="origin-facts">
                {facts.map(({ label, text }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{text[lang]}</dd>
                  </div>
                ))}
              </dl>
              <div className="origin-traits">
                {traits.map(({ label, value }) => (
                  <div key={label}>
                    {label}
                    <span className="sr-only"> {value}/5</span>
                    <span className="origin-scale" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map(i => <i key={i} data-filled={i <= value} />)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="origin-links">
                {current.productSlugs.map(slug => {
                  const lot = PORTFOLIO_LOTS.find(item => item.id === slug);
                  return lot && (
                    <a key={slug} className="farm-link" href={`/san-pham/${slug}/`}>
                      {vi ? "Xem " : "Explore "}{lot.name[lang].split(" · ")[0]}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </ChapterTabs>
        <OriginMapAndSeasons lang={lang} />
      </div>
    </section>
  );
}
