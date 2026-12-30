import { ArrowDown, ArrowRight } from "lucide-react";
import { FARM_STORY, type Lang } from "@/data/brand";

export default function Hero({ lang }: { lang: Lang }) {
  const vi = lang === "vi";
  return (
    <section id="top" className="border-b border-[var(--line)]">
      <div className="farm-spread farm-intro">
        <div className="farm-copy">
          <p className="farm-label">{vi ? "Di Linh · Lâm Đồng" : "Di Linh · Lam Dong, Vietnam"}</p>
          <h1>
            {vi ? "Vườn cà phê" : "The coffee farm"}<br />
            <em>{vi ? "nhà Sáu Thọ." : "of Sau Tho."}</em>
          </h1>
          <p className="farm-lead">{FARM_STORY.welcome[lang]}</p>
          <div className="farm-actions">
            <a className="farm-button" href="#nhan-su">
              {vi ? "Gặp nhà 6 Thọ" : "Meet the team"} <ArrowDown aria-hidden="true" />
            </a>
            <a className="farm-link" href="#gu-nguyen-ban">
              {vi ? "Gu Nguyên Bản" : "Original roast"} <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <figure className="farm-cover">
          <img
            src="/images/real/hero-drying.webp?v=2"
            srcSet="/images/real/hero-drying-800.webp 800w, /images/real/hero-drying.webp?v=2 1440w"
            sizes="100vw"
            width={1440}
            height={960}
            fetchPriority="high"
            loading="eager"
            alt={vi ? "Phơi cà phê trên giàn giữa vườn nhà Sáu Thọ ở Di Linh" : "Drying cherries on raised beds at the family farm in Di Linh"}
          />
          <figcaption>
            <span>{vi ? "Blah Yằng" : "Blah Yang"}</span> / {FARM_STORY.photo[lang]}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
