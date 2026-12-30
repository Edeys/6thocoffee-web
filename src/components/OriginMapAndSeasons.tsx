"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BRAND_LINKS, COMPANY_META, type Lang } from "@/data/brand";
import { HARVEST_SEASONS } from "@/data/journal";
import ChapterTabs from "./ChapterTabs";

export default function OriginMapAndSeasons({ lang }: { lang: Lang }) {
  const [seasonIdx, setSeasonIdx] = useState(3);
  const season = HARVEST_SEASONS[seasonIdx];
  const vi = lang === "vi";

  return (
    <div className="origin-year">
      <div className="origin-location">
        <p className="eyebrow-mono">{vi ? "Sơ đồ vùng trồng · Lâm Đồng" : "Origin map · Lam Dong"}</p>
        <h3>{vi ? "Vườn nhà và vùng liên kết" : "Our farm and partner growers"}</h3>
        <svg
          viewBox="0 0 460 220"
          role="img"
          aria-label={vi
            ? "Sơ đồ nông trại 6 Thọ tại Gia Hiệp, Di Linh và nguồn Arabica liên kết tại Cầu Đất, Đà Lạt"
            : "6 Tho Farm in Gia Hiep, Di Linh and partner Arabica growers in Cau Dat, Da Lat"}
        >
          <g stroke="var(--line)" fill="none">
            <path d="M-10 36 Q42 64 134 23 T335 -12 M-10 52 Q48 76 146 34 T365 -9 M-10 72 Q40 92 150 49 T410 -6" />
            <path d="M-5 118 C105 102 129 132 200 87 S383 36 477 1 M-5 135 C120 106 138 140 218 93 S398 49 477 18" />
            <path d="M114 229 C145 192 250 204 286 161 S380 127 477 97 M142 240 C158 204 261 218 304 165 S401 147 477 117 M261 239 C304 218 330 174 392 177 S445 150 472 148" />
          </g>
          <path d="M0 215 Q55 179 117 143 C193 106 253 118 325 60" stroke="var(--brand)" strokeDasharray="5 5" fill="none" />
          <g fill="var(--brand)">
            <circle cx="117" cy="143" r="14" fillOpacity=".1" />
            <circle cx="117" cy="143" r="6" />
            <circle cx="325" cy="60" r="5" />
          </g>
          <g fontSize="16" fontWeight="500" fill="var(--brand)" stroke="var(--surface-subtle)" strokeWidth="5" paintOrder="stroke">
            <text x="34" y="98">{vi ? "6 Thọ · Blah Yằng" : "6 Tho · Blah Yang"}</text>
            <text x="34" y="117" fontSize="13">{vi ? "Di Linh · 9 ha" : "Di Linh · 9 hectares"}</text>
            <text x="310" y="90">{vi ? "Cầu Đất" : "Cau Dat"}</text>
            <text x="310" y="109" fontSize="13">{vi ? "Đà Lạt · Arabica" : "Da Lat · Arabica"}</text>
            <text x="14" y="185" fontSize="12" fill="var(--ink-2)">{vi ? "QL20" : "Hwy 20"}</text>
            <text x="252" y="207" fontSize="12" fill="var(--ink-2)">{COMPANY_META.coordinates}</text>
          </g>
        </svg>
        <div className="origin-address">
          <span>{COMPANY_META.addressCurrent[lang]}</span>
          <a className="farm-link" href={BRAND_LINKS.mapsQuery} target="_blank" rel="noopener noreferrer">
            Google Maps <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="origin-calendar">
        <p className="eyebrow-mono">{vi ? "Lịch mùa vụ · Di Linh" : "Farm calendar · Di Linh"}</p>
        <h3>{vi ? "Một năm trên vườn" : "A year on the farm"}</h3>
        <ChapterTabs
          id="mua-vu"
          label={vi ? "Chọn giai đoạn mùa vụ" : "Select farm season"}
          tabs={HARVEST_SEASONS.map(item => item.months[lang])}
          selected={seasonIdx}
          onSelect={setSeasonIdx}
        >
          <h4>{season.title[lang]}</h4>
          <p>{season.highlight[lang]}</p>
          <ul>
            {season.activities.map(activity => <li key={activity.vi}>{activity[lang]}</li>)}
          </ul>
          {season.visitOpen && (
            <a href="#hop-tac" className="farm-link">
              {vi ? "Hẹn ngày ghé vườn" : "Plan a farm visit"} <ArrowRight aria-hidden="true" />
            </a>
          )}
        </ChapterTabs>
      </div>
    </div>
  );
}
