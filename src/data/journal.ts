import type { LocalizedText } from "@/data/brand";

/* =========================================================================
   NHẬT KÝ NÔNG TRẠI & LỊCH MÙA VỤ — 6 THỌ COFFEE
   (File dữ liệu riêng để chị Bích / Muse AI dễ dàng thêm bài viết mới,
    chỉnh sửa câu chuyện mùa vụ mà không cần chạm vào giao diện code.)
   ========================================================================= */

export interface HarvestSeason {
  id: string;
  months: LocalizedText;
  title: LocalizedText;
  highlight: LocalizedText;
  activities: LocalizedText[];
  visitOpen: boolean;
}

export const HARVEST_SEASONS: HarvestSeason[] = [
  {
    id: "blossom",
    months: { vi: "Tháng 01 – 03", en: "Jan – Mar" },
    title: { vi: "Mùa hoa cà phê trắng & Tưới suối", en: "White Coffee Blossom & Spring Irrigation" },
    highlight: {
      vi: "Cả 9 ha triền núi Blah Yằng phủ trắng hoa cà phê thơm dịu sau đợt tưới nước suối tự nhiên đầu năm.",
      en: "All 9 ha on Blah Yang slopes burst into fragrant white blossoms after the first spring-water irrigation.",
    },
    activities: [
      { vi: "Tưới nước suối tự nhiên kích hoa nở đồng đều", en: "Natural mountain spring irrigation for uniform bloom" },
      { vi: "Thu hoạch mật ong hoa cà phê nguyên chất vườn nhà", en: "Harvesting pure coffee-blossom honey on-farm" },
      { vi: "Đóng lô rang thử vụ mới gửi đối tác roastery & quán", en: "Dispatching fresh-crop sample roasts to cafe partners" },
    ],
    visitOpen: true,
  },
  {
    id: "nurture",
    months: { vi: "Tháng 04 – 07", en: "Apr – Jul" },
    title: { vi: "Chăm sóc hướng hữu cơ & Nuôi trái", en: "Organic-Oriented Care & Fruit Growth" },
    highlight: {
      vi: "Mùa mưa cao nguyên Di Linh — gia đình tập trung tỉa cành tạo tán, bón phân hữu cơ và giữ thảm cỏ sinh thái.",
      en: "Di Linh rainy season — pruning canopies, applying organic nutrition, and preserving natural soil cover.",
    },
    activities: [
      { vi: "Bón hữu cơ, không lạm dụng hóa chất bảo vệ thực vật", en: "Organic soil care without harsh pesticide residues" },
      { vi: "Tỉa cành thông thoáng giúp cây tập trung dưỡng chất nuôi trái", en: "Canopy pruning to channel nutrients into cherry development" },
      { vi: "Rang mộc Hot Air mỗi ngày từ kho nhân xanh bảo quản chuẩn ẩm", en: "Daily Hot Air roasting from moisture-controlled green stock" },
    ],
    visitOpen: true,
  },
  {
    id: "ripen",
    months: { vi: "Tháng 08 – 10", en: "Aug – Oct" },
    title: { vi: "Tích đường tự nhiên & Chuẩn bị giàn phơi", en: "Sugar Accumulation & Drying-Bed Prep" },
    highlight: {
      vi: "Biên độ nhiệt ngày – đêm tại Gia Hiệp giúp hạt tích đường chậm; xưởng kiểm tra toàn bộ giàn lưới phơi và bồn lên men.",
      en: "Cool Di Linh nights slow sugar development inside each cherry while the mill readies elevated drying beds and fermentation tanks.",
    },
    activities: [
      { vi: "Theo dõi độ chín từng khu vườn trên 9 ha đất đỏ bazan", en: "Tracking ripeness across every block of our 9 ha basalt farm" },
      { vi: "Vệ sinh giàn phơi cao, lưới thoáng khí và thiết bị sơ chế", en: "Sanitizing raised drying beds and anaerobic fermentation vessels" },
      { vi: "Chốt lịch đặt lô sơ chế riêng (Honey / Anaerobic) cùng đối tác", en: "Booking seasonal micro-lots (Honey / Anaerobic) with B2B partners" },
    ],
    visitOpen: true,
  },
  {
    id: "harvest",
    months: { vi: "Tháng 11 – 01", en: "Nov – Jan" },
    title: { vi: "Mùa hái chín đỏ >95% & Phơi giàn Di Linh", en: "Peak >95% Ripe Harvest & Sun-Drying" },
    highlight: {
      vi: "Thời điểm đẹp nhất để ghé thăm nông trại 6 Thọ: hái chọn nhiều đợt, lên men yếm khí, phơi giàn nắng sớm và nhặt tay từng hạt.",
      en: "The best season to visit 6 Tho Farm: multi-pass red-cherry picking, anaerobic fermentation, raised-bed sun drying, and hand-sorting.",
    },
    activities: [
      { vi: "Hái chọn lọc trái chín đỏ >95–98% (không tuốt xanh)", en: "Selective hand-picking at >95–98% peak ripeness" },
      { vi: "Sơ chế Natural, Honey, Anaerobic & phơi nắng tự nhiên trên giàn cao", en: "Natural, Honey & Anaerobic processing on elevated sun racks" },
      { vi: "Đội ngũ phụ nữ Di Linh nhặt tay loại bỏ 100% hạt lỗi trước khi lưu kho", en: "Di Linh women hand-sorting 100% of defective beans" },
    ],
    visitOpen: true,
  },
];

export interface JournalSection {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
  callout?: LocalizedText;
}

export interface JournalPost {
  slug: string;
  category: LocalizedText;
  date: string;
  readTime: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  coverImage: string;
  coverAlt: LocalizedText;
  relatedProductSlugs: string[];
  sections: JournalSection[];
}

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "hai-the-he-tren-trien-nui-blah-yang",
    category: { vi: "Câu chuyện thương hiệu", en: "Brand Story" },
    date: "2026-11-15",
    readTime: { vi: "4 phút đọc", en: "4 min read" },
    title: {
      vi: "“Ba giữ cái gốc, tụi mình tìm hướng đi mới” — Chuyện 2 thế hệ trên 9 ha triền núi Blah Yằng",
      en: "“Dad keeps the roots; we pioneer what comes next” — Two generations across 9 ha on Blah Yang",
    },
    excerpt: {
      vi: "Từ những gốc cà phê đầu tiên hơn 30 năm trước của Chú Sáu Thọ đến quyết định rời phố về quê xây dựng Công ty TNHH 6 Thọ Coffee đạt chuẩn OCOP 3 sao.",
      en: "From Uncle Sau Tho's first coffee plots 30 years ago to the second generation returning home to build OCOP 3-Star certified 6 Tho Coffee Co., Ltd.",
    },
    coverImage: "/images/real/hero-drying.webp?v=2",
    coverAlt: {
      vi: "Giàn phơi cà phê trên nông trại 9 ha triền núi Blah Yằng, Di Linh",
      en: "Raised coffee drying beds across 6 Tho's 9 ha farm on Blah Yang mountain",
    },
    relatedProductSlugs: ["gu-nguyen-ban", "gu-sanh-dieu"],
    sections: [
      {
        heading: {
          vi: "Hơn 30 năm gắn bó với đất đỏ bazan Di Linh",
          en: "Over 30 years rooted in Di Linh's red basalt soil",
        },
        paragraphs: [
          {
            vi: "Tại Số 230 Thôn Hiệp Thành 2, Xã Gia Hiệp (trước đây là Xã Tam Bố, Huyện Di Linh, Tỉnh Lâm Đồng), cái tên “Sáu Thọ” vốn là tên gọi thân mật mà bà con trong xóm dành cho chú Trần Văn Thọ. Hơn ba thập kỷ canh tác trên 9 ha triền núi Blah Yằng, chú Sáu Thọ chọn cách làm nông bền bỉ: chăm đất theo hướng hữu cơ, tưới nước suối tự nhiên và giữ nguyên chất mộc mạc của hạt Robusta quê nhà.",
            en: "At 230 Hiep Thanh 2 Hamlet, Gia Hiep Commune (formerly Tam Bo, Di Linh, Lam Dong), “Sau Tho” started as the neighborhood nickname for founder Tran Van Tho. For over three decades across 9 hectares on Blah Yang slopes, he practiced patient, organic-oriented farming irrigated by natural spring water.",
          },
          {
            vi: "Với chú Sáu, một ly cà phê tử tế không cần tẩm bơ, không cần hương liệu hay độn bắp đậu để tạo màu đen đặc. Hạt chín đỏ, phơi đủ nắng và rang vừa tay đã tự mang sẵn vị chocolate đen, trà đen và hậu ngọt rất sạch nơi cuống họng.",
            en: "To Uncle Sau, honest coffee never needs butter, corn fillers, or synthetic aroma. Peak-ripe cherries dried slowly in highland sunlight and roasted cleanly already carry natural dark chocolate, black tea, and a sweet finish.",
          },
        ],
      },
      {
        heading: {
          vi: "Khi thế hệ thứ hai rời phố về quê nối nghiệp",
          en: "When the second generation left the city to return home",
        },
        paragraphs: [
          {
            vi: "Thay vì bán nhân xanh thô qua thương lái với giá bấp bênh, chị Trần Thị Lệ Bích cùng em trai quyết định về lại nông trại Di Linh để đi trọn hành trình From Farm to Cup. Tháng 01/2024, sản phẩm cà phê rang mộc của gia đình chính thức đạt chứng nhận OCOP 3 sao huyện Di Linh (QĐ 02/QĐ-UBND); đến tháng 12/2024, Công ty TNHH 6 Thọ Coffee (MST 5801526869) ra đời để chuẩn hóa sản xuất và phục vụ trực tiếp người tiêu dùng lẫn đối tác quán cà phê.",
            en: "Instead of selling ungraded green beans into volatile commodity markets, Managing Director Tran Thi Le Bich and her brother returned to Di Linh to close the Farm-to-Cup loop. In January 2024, their pure roasted coffee earned OCOP 3-Star certification (Decision 02/QD-UBND), followed by the incorporation of 6 Tho Coffee Co., Ltd. in December 2024.",
          },
        ],
        callout: {
          vi: "“Ba giữ cái gốc canh tác và chuẩn rang mộc đậm đà gu Việt; còn thế hệ tụi mình đưa thêm sơ chế Honey, lên men yếm khí Anaerobic, công nghệ rang Hot Air hồi khí và Cold Brew túi lọc để hạt Di Linh đi xa hơn.”",
          en: "“Dad preserves our 30-year farming and pure-roast foundation, while our generation adds Honey, Anaerobic fermentation, Hot Air convection roasting, and Cold Brew packs to take Di Linh beans further.”",
        },
      },
      {
        heading: {
          vi: "Những đôi tay phía sau từng gói cà phê sạch",
          en: "The hands behind every clean batch",
        },
        paragraphs: [
          {
            vi: "Mỗi mùa thu hoạch từ tháng 11 đến tháng 1, niềm tự hào lớn nhất của xưởng 6 Thọ không chỉ nằm ở máy móc mà ở đội ngũ các cô, các bà địa phương Di Linh — những người tỉ mỉ hái chọn trái chín đỏ >95–98% và ngồi nhặt tay từng hạt sâu, hạt đen, hạt vỡ. Chính sự chậm rãi, kỹ lưỡng ở khâu ít người nhìn thấy đó làm nên sự êm sạch khác biệt của mỗi mẻ rang.",
            en: "Every harvest from November through January, our proudest asset isn't machinery — it's the local Di Linh women who selectively hand-pick >95–98% ripe red cherries and manually sort out every defective bean before roasting.",
          },
        ],
      },
    ],
  },
  {
    slug: "len-men-anaerobic-va-cold-brew-hoa-dat",
    category: { vi: "Kỹ thuật sơ chế", en: "Processing Craft" },
    date: "2026-11-28",
    readTime: { vi: "4 phút đọc", en: "4 min read" },
    title: {
      vi: "Lên men yếm khí (Anaerobic) trên hạt Di Linh & bí quyết tạo nên Cold Brew Hoa Đất, Hương Rừng",
      en: "Anaerobic fermentation in Di Linh & how we craft Hoa Dat and Huong Rung Cold Brew",
    },
    excerpt: {
      vi: "Vì sao Robusta & Liberica Di Linh khi sơ chế lên men yếm khí và ủ lạnh lại cho ra tầng hương trái cây chín mềm mượt, ít acid mà không hề cần hương liệu?",
      en: "How controlled anaerobic fermentation transforms Di Linh Robusta and Liberica into silky, fruity, low-acid Cold Brew without a single drop of artificial flavoring.",
    },
    coverImage: "/images/real/process-ferment.webp",
    coverAlt: {
      vi: "Kiểm tra trực tiếp lô cà phê lên men yếm khí tại xưởng sơ chế 6 Thọ Di Linh",
      en: "Inspecting an anaerobic coffee fermentation batch at 6 Tho's Di Linh mill",
    },
    relatedProductSlugs: ["cold-brew-hoa-dat", "cold-brew-huong-rung"],
    sections: [
      {
        heading: {
          vi: "Lên men yếm khí (Anaerobic) là gì?",
          en: "What is Anaerobic Fermentation?",
        },
        paragraphs: [
          {
            vi: "Khác với phương pháp phơi khô tự nhiên ngoài trời (Natural) vốn tạo vị đậm dày, trầm ấm kiểu chocolate đen và trà đen, sơ chế lên men yếm khí (Anaerobic) đưa những trái cà phê chín đỏ tuyển chọn vào bồn kín kiểm soát oxy, nhiệt độ và thời gian lên men tự nhiên.",
            en: "While classic sun-dried Natural processing builds deep dark chocolate and black tea notes, Anaerobic fermentation seals peak-ripe cherries inside oxygen-controlled vessels to guide natural microbial sugar breakdown.",
          },
          {
            vi: "Trong môi trường không có oxy, hệ vi sinh bản địa chuyển hóa đường tự nhiên trong lớp thịt quả thành các acid hữu cơ dịu nhẹ và hợp chất hương trái cây chín — hoàn toàn tự nhiên, 100% không tẩm ướp hương liệu.",
            en: "Without oxygen, native yeast and bacteria gently convert cherry pulp sugars into clean organic acids and ripe-fruit aromatics — 100% naturally, with zero added flavorings.",
          },
        ],
      },
      {
        heading: {
          vi: "Hai bản phối Cold Brew đặc trưng của nhà 6 Thọ",
          en: "6 Tho Coffee's two signature Cold Brew blends",
        },
        paragraphs: [
          {
            vi: "Cold Brew Hoa Đất phối trộn 60% Robusta Anaerobic + 20% Liberica Anaerobic + 20% Arabica Cầu Đất — dành cho người thích độ đậm đà êm mượt, hậu chocolate đen xen hương trái cây lên men rất dễ chịu, uống đen đá hay mix nước dừa/sữa tươi đều tròn vị.",
            en: "Hoa Dat Cold Brew blends 60% Anaerobic Robusta, 20% Anaerobic Liberica, and 20% Cau Dat Arabica for a full-bodied, silky cup with dark chocolate and ripe fermented fruit notes.",
          },
          {
            vi: "Cold Brew Hương Rừng phối trộn 80% Arabica Cầu Đất + 20% Liberica Anaerobic — thiên về sự thanh mát, chua dịu nhẹ, nổi bật hương hoa rừng và trái cây chín, đặc biệt hợp khi thưởng thức cùng lát cam tươi hoặc vải ngâm.",
            en: "Huong Rung Cold Brew combines 80% Cau Dat Arabica with 20% Anaerobic Liberica for a bright, refreshing floral-fruity steep ideal neat or over fresh citrus.",
          },
        ],
        callout: {
          vi: "Công thức ủ chuẩn từ xưởng 6 Thọ: 1 túi lọc 20g + 50ml nước nhiệt độ phòng ủ nở 30–35 giây → thêm 150ml nước (tỉ lệ 1:10) → ủ 10–12h nhiệt độ mát hoặc 16–18h trong ngăn mát tủ lạnh.",
          en: "Roastery steep guide: 1 × 20g filter pack + 50ml room-temp water bloom for 30–35s → add 150ml water (1:10) → steep 10–12h cool or 16–18h refrigerated.",
        },
      },
    ],
  },
  {
    slug: "cam-nang-pha-phin-cold-brew-va-5-cap-do-xay",
    category: { vi: "Cẩm nang pha chế", en: "Brewing Guide" },
    date: "2026-12-08",
    readTime: { vi: "3 phút đọc", en: "3 min read" },
    title: {
      vi: "Cách chọn đúng 5 cấp độ xay & pha Phin rang mộc 5 Không thơm đậm, không gắt cổ",
      en: "How to choose across 5 grind levels & brew pure Five-Zero Vietnamese Phin cleanly",
    },
    excerpt: {
      vi: "Nhiều người uống cà phê nguyên chất lần đầu thấy hơi nhạt hoặc chảy quá nhanh — 80% lý do nằm ở cỡ xay và bước ủ nở (bloom) 45 giây đầu tiên.",
      en: "When pure roasted coffee tastes weak or drips too fast, 80% of the cause comes down to grind calibration and the first 45-second bloom.",
    },
    coverImage: "/images/real/process-roasting.webp",
    coverAlt: {
      vi: "Mẻ cà phê rang mộc Hot Air vừa xả ra khay làm nguội tại xưởng 6 Thọ",
      en: "Freshly roasted Hot Air coffee cooling in the tray at 6 Tho roastery",
    },
    relatedProductSlugs: ["gu-nguyen-ban", "gu-phe-manh", "gu-hoan-hao"],
    sections: [
      {
        heading: {
          vi: "Vì sao cỡ xay quyết định 80% độ ngon của ly cà phê mộc?",
          en: "Why grind size decides 80% of a pure cup's balance",
        },
        paragraphs: [
          {
            vi: "Cà phê rang mộc 5 Không (không tẩm bơ, không bột tạo sánh) chiết xuất hoàn toàn bằng nước nóng và áp suất tự nhiên. Nếu xay quá thô khi pha Phin, nước chảy tuột nhanh khiến ly bị chua loãng; ngược lại nếu xay quá mịn kiểu Espresso cho Phin, lỗ phin sẽ bị nghẹt gây đắng khét.",
            en: "Five-Zero pure roasted coffee extracts solely through water contact and pressure. Too coarse in a Phin causes rapid channeling and thin sourness; too fine chokes the filter and turns bitter.",
          },
          {
            vi: "Tại 6 Thọ Coffee, xưởng chỉ rang mới theo đơn bằng máy Hot Air hồi khí và xay chuẩn 1 trong 4 cỡ ngay trước khi hàn túi van 1 chiều: Xay thô (Cold Brew / French Press), Xay vừa (Pour Over / Drip), Xay mịn (Pha Phin / AeroPress), và Xay rất mịn (Espresso / Moka Pot).",
            en: "At 6 Tho Coffee, every order is Hot Air roasted fresh and ground immediately prior to valve-bag sealing across four calibrated tiers: Coarse (Cold Brew), Medium (Pour Over), Fine (Phin), and Extra Fine (Espresso / Moka Pot).",
          },
        ],
      },
      {
        heading: {
          vi: "4 bước pha Phin chuẩn vị nhà với Gu Nguyên Bản / Gu Phê Mạnh",
          en: "4 steps for a clean Vietnamese Phin using Gu Nguyen Ban or Gu Phe Manh",
        },
        paragraphs: [
          {
            vi: "Bước 1: Tráng phin bằng nước sôi để giữ nhiệt ổn định. Cho 25g cà phê xay mịn vừa (cỡ bột mì mịn) vào phin, lắc nhẹ cho phẳng mặt bột rồi đặt nắp gài vừa tay (không nén quá chặt).",
            en: "Step 1: Pre-warm your Phin with hot water. Add 25g fine-ground coffee, level gently, and rest the inner press lightly without over-tamping.",
          },
          {
            vi: "Bước 2: Rót 25–30ml nước nóng 92–95°C (tránh nước sôi sùng sục 100°C làm cháy hương) để ủ nở (bloom) trong 45 giây. Bạn sẽ thấy bột cà phê tươi nở phồng và sủi tăm CO₂ tự nhiên.",
            en: "Step 2: Pour 25–30ml of 92–95°C water to bloom for 45 seconds — watch fresh grounds dome and release natural CO₂.",
          },
          {
            vi: "Bước 3: Châm tiếp 50–55ml nước nóng, đậy nắp và chờ cà phê nhỏ giọt đều khoảng 1–2 giọt/giây trong 4–5 phút. Thành phẩm cho nước màu nâu cánh gián trong trẻo, thêm đá sẽ ánh nâu hổ phách và hậu ngọt kéo dài.",
            en: "Step 3: Add another 50–55ml hot water, cover, and allow a steady 1–2 drops/second extraction over 4–5 minutes for a clear chestnut brew with a clean sweet finish.",
          },
        ],
        callout: {
          vi: "Mẹo cho quán pha cà phê muối hoặc sữa đá đậm vị: dùng Gu Phê Mạnh (80% Robusta Blah Yằng + 20% Culi, caffeine >4%) để nền cà phê không bị sữa/kem muối làm loãng vị.",
          en: "Cafe tip for salted or condensed-milk coffee: brew Gu Phe Manh (80% Blah Yang Robusta + 20% Peaberry, >4% caffeine) so the coffee core stays vivid through milk and salted cream.",
        },
      },
    ],
  },
];

export function getJournalPost(slug: string): JournalPost | undefined {
  return JOURNAL_POSTS.find((p) => p.slug === slug);
}
