import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { BRAND_LINKS, FARM_CHAPTERS, FARM_STORY, PORTFOLIO_LOTS, type Lang } from "@/data/brand";
import { OutboundClickTrackingLink, ShopeeClickTrackingLink } from "./ShopeeClickTracking";

export default function FeaturedCoffee({ lang }: { lang: Lang }) {
  const vi = lang === "vi";
  const lot = PORTFOLIO_LOTS.find(item => item.id === "gu-nguyen-ban");

  return (
    <>
      {lot && (
        <section id="gu-nguyen-ban" className="cv-auto border-b border-[var(--line)]">
          <div className="farm-spread farm-feature">
            <div className="farm-photos">
              <img
                src="/images/real/hero-cherries-800.webp" width={800} height={533}
                loading="lazy" decoding="async"
                alt={vi ? "Rổ trái cà phê chín vừa hái ở Di Linh" : "Freshly picked cherries in Di Linh"}
              />
              <img
                src="/images/real/process-roasting.webp" width={505} height={646}
                loading="lazy" decoding="async"
                alt={vi ? "Hạt cà phê vừa rang trong khay làm nguội" : "Freshly roasted beans in the cooling tray"}
              />
              <img
                src={lot.image} width={840} height={1260} loading="lazy" decoding="async"
                alt={vi ? "Túi Gu Nguyên Bản 100% Robusta Blah Yằng của 6 Thọ Coffee" : "6 Tho Gu Nguyen Ban, 100% Blah Yang Robusta"}
              />
            </div>
            <div className="farm-copy">
              <p className="farm-label">100% Robusta · {vi ? "Blah Yằng" : "Blah Yang"}</p>
              <h2>Gu <em>{vi ? "Nguyên Bản." : "Nguyen Ban."}</em></h2>
              <p className="farm-lead">{FARM_STORY.cup[lang]}</p>
              <p className="farm-lead mt-3">{FARM_STORY.origin[lang]}</p>
              <p className="mt-5 border-y border-[var(--line)] py-3 text-sm">{lot.packSizes[lang]}</p>
              <div className="farm-actions">
                <ShopeeClickTrackingLink
                  className="farm-button"
                  href={lot.shopeeUrl ?? BRAND_LINKS.shopee}
                  productId={lot.id}
                  productName={lot.name.vi}
                  clickSource="home_feature"
                >
                  {vi ? "Xem giá trên Shopee" : "Price on Shopee"} <ArrowUpRight aria-hidden="true" />
                </ShopeeClickTrackingLink>
                <a className="farm-link" href={`/san-pham/${lot.id}/`}>
                  {vi ? "Xem chi tiết" : "Coffee details"} <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}
      <section className="cv-auto farm-inner farm-wholesale">
        <div>
          <h2>{vi ? "Cà phê cho" : "Coffee for"} <em>{vi ? "quán của bạn." : "your café."}</em></h2>
          <p className="farm-lead">{FARM_STORY.wholesale[lang]}</p>
        </div>
        <div className="farm-actions">
          <OutboundClickTrackingLink
            className="farm-button farm-outline"
            href={BRAND_LINKS.zaloUrl}
            eventType="zalo_click"
            clickSource="home_wholesale"
          >
            {vi ? "Xin mẫu qua Zalo" : "Samples via Zalo"} <ArrowUpRight aria-hidden="true" />
          </OutboundClickTrackingLink>
          <a href="/si-quan-ca-phe/" className="farm-link">
            {vi ? "Xem chính sách sỉ" : "Wholesale details"} <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>
      <nav className="cv-auto farm-index" aria-label={vi ? "Các phần tiếp theo" : "Explore the farm"}>
        <div className="farm-inner">
          {FARM_CHAPTERS.map((chapter, i) => (
            <a key={chapter.href} href={chapter.href}>
              <span>0{i + 1}</span> {chapter[lang]} <ArrowDown size={15} aria-hidden="true" />
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
