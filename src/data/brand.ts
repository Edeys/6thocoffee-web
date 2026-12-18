export type Lang = "vi" | "en";

export interface LocalizedText {
  vi: string;
  en: string;
}

export const BRAND_LINKS = {
  hotlineDisplay: "0388 033 262",
  hotlineTel: "tel:+84388033262",
  zaloDisplay: "0966 229 704",
  zaloUrl: "https://zalo.me/0966229704",
  email: "6thocoffee@gmail.com",
  shopee: "https://shopee.vn/6thocoffee",
  facebook: "https://www.facebook.com/6ThoCoffee",
  tiktok: "https://www.tiktok.com/@6thocoffee",
  mapsQuery:
    "https://www.google.com/maps/search/?api=1&query=230+Th%C3%B4n+Hi%E1%BB%87p+Th%C3%A0nh+2,+X%C3%A3+Gia+Hi%E1%BB%87p,+Di+Linh,+L%C3%A2m+%C4%90%E1%BB%93ng",
};

export const COMPANY_META = {
  legalName: {
    vi: "Công ty TNHH 6 Thọ Coffee",
    en: "6 Tho Coffee Company Limited",
  },
  mst: "5801526869",
  incorporationDate: "10/12/2024",
  householdEntity: {
    vi: "Hộ kinh doanh Trần Văn Thọ (Chủ thể đạt OCOP 3 sao năm 2023)",
    en: "Tran Van Tho Household Business (OCOP 3-Star holder, 2023)",
  },
  addressCurrent: {
    vi: "Số 230, Thôn Hiệp Thành 2, Xã Gia Hiệp, Tỉnh Lâm Đồng",
    en: "230 Hiep Thanh 2 Hamlet, Gia Hiep Commune, Lam Dong Province, Vietnam",
  },
  addressNote: {
    vi: "Địa chỉ trước sáp nhập hành chính 2025: Xã Tam Bố, Huyện Di Linh, Tỉnh Lâm Đồng.",
    en: "Pre-2025 administrative address: Tam Bo Commune, Di Linh District, Lam Dong.",
  },
  terroir: {
    vi: "Triền núi Blah Yằng · Cao nguyên Di Linh, Lâm Đồng",
    en: "Blah Yang Slopes · Di Linh Plateau, Lam Dong",
  },
  coordinates: "11.57°N · 108.07°E",
};

export interface MetricItem {
  value: string;
  suffix: LocalizedText;
  label: LocalizedText;
  note: LocalizedText;
}

export const METRICS: MetricItem[] = [
  {
    value: "30",
    suffix: { vi: "+ năm", en: "+ yrs" },
    label: { vi: "Canh tác tại Di Linh", en: "Cultivating in Di Linh" },
    note: {
      vi: "Từ những gốc cà phê đầu tiên của Chú Sáu Thọ",
      en: "From Uncle Sau Tho's first coffee plots",
    },
  },
  {
    value: "9",
    suffix: { vi: " ha", en: " ha" },
    label: { vi: "Nông trại đất đỏ bazan", en: "Red-basalt family farm" },
    note: {
      vi: "Triền núi Blah Yằng, tưới nước suối tự nhiên",
      en: "Blah Yang slopes, natural spring irrigation",
    },
  },
  {
    value: "95",
    suffix: { vi: "%+", en: "%+" },
    label: { vi: "Tỷ lệ thu hái quả chín", en: "Ripe-cherry harvest ratio" },
    note: {
      vi: "Hái chọn từng đợt & nhặt lỗi bằng tay",
      en: "Selective hand-picking & manual defect sorting",
    },
  },
  {
    value: "4.9",
    suffix: { vi: "/5", en: "/5" },
    label: { vi: "Đánh giá trên Shopee", en: "Verified Shopee rating" },
    note: {
      vi: "Chứng nhận OCOP 3 sao & Sở Công Thương TP.HCM duyệt",
      en: "OCOP 3-Star certified & HCMC DOIT verified",
    },
  },
];

export const PILLARS: { num: string; title: LocalizedText; desc: LocalizedText }[] = [
  {
    num: "01",
    title: { vi: "Vùng trồng", en: "Terroir" },
    desc: {
      vi: "9 ha đất đỏ bazan tại triền núi Blah Yằng, Di Linh — biên độ nhiệt ngày đêm lý tưởng cho quá trình tích đường và lên men.",
      en: "9 hectares of basalt soil on Blah Yang slopes in Di Linh, with diurnal temperature swings ideal for sugar development and fermentation.",
    },
  },
  {
    num: "02",
    title: { vi: "Con người", en: "People" },
    desc: {
      vi: "Hai thế hệ nông phu cùng đội ngũ các cô, các bà địa phương trực tiếp chăm vườn, hái chín và nhặt từng hạt lỗi thủ công.",
      en: "Two farming generations working alongside local Di Linh women who hand-pick ripe cherries and sort every batch by hand.",
    },
  },
  {
    num: "03",
    title: { vi: "Chế biến", en: "Processing" },
    desc: {
      vi: "Làm chủ trọn vẹn từ Natural, phơi giàn, Honey đến lên men yếm khí (Anaerobic) và lên men trái cây ngay tại nông trại.",
      en: "Full control at origin across Natural, raised-bed drying, Honey, Anaerobic, and fruit co-fermentation.",
    },
  },
  {
    num: "04",
    title: { vi: "Rang Hot Air", en: "Hot Air Roasting" },
    desc: {
      vi: "Rang mộc 5 Không bằng công nghệ Hot Air hồi khí — không tẩm bơ, không bắp đậu, không hương liệu; chỉ rang mới vào ngày đặt hàng.",
      en: "Five-Zero pure Hot Air roasting — zero butter, corn, soy, or artificial flavoring; roasted fresh on the day you order.",
    },
  },
  {
    num: "05",
    title: { vi: "Minh bạch", en: "Traceability" },
    desc: {
      vi: "Truy xuất trực tiếp từ vườn nhà đến ly cà phê (From Farm to Cup), đầy đủ hồ sơ OCOP 3 sao, ATTP và mã số doanh nghiệp.",
      en: "Direct Farm-to-Cup transparency backed by OCOP 3-Star certification, Food Safety compliance, and registered company records.",
    },
  },
];

export interface JourneyStep {
  num: string;
  tag: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
  spec: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    num: "01",
    tag: { vi: "Vườn nhà 9 ha", en: "9 ha Family Farm" },
    title: { vi: "Canh tác hướng hữu cơ trên triền núi Blah Yằng", en: "Organic-oriented cultivation on Blah Yang slopes" },
    body: {
      vi: "Trên 9 ha đất đỏ bazan tại Gia Hiệp (Tam Bố cũ, Di Linh), vườn cà phê của gia đình Chú Sáu Thọ được chăm sóc theo hướng hữu cơ, tưới nước suối tự nhiên và giữ sinh thái bền vững suốt hơn ba thập kỷ.",
      en: "Across 9 hectares of red basalt soil in Gia Hiep (Di Linh), Uncle Sau Tho's farm is tended with organic fertilizers and natural mountain spring water across three decades.",
    },
    spec: {
      vi: "Đất đỏ bazan · Nước suối tự nhiên · 30+ năm canh tác",
      en: "Red basalt soil · Natural spring water · 30+ years heritage",
    },
    image: "/images/real/hero-drying.webp",
    imageAlt: {
      vi: "Khu vườn cà phê 9 ha và giàn phơi thực tế tại nông trại 6 Thọ Coffee Di Linh",
      en: "6 Tho Coffee's 9-hectare farm and raised drying beds in Di Linh",
    },
  },
  {
    num: "02",
    tag: { vi: "Tuyển chọn tại cành", en: "Selective Harvest" },
    title: { vi: "Thu hái thủ công quả chín đỏ >95–98%", en: "Hand-harvested at 95–98% peak ripeness" },
    body: {
      vi: "Không tuốt đại trà khi trái còn xanh. Từng lượt hái đều chọn lọc trái chín đỏ mọng để hạt đạt hàm lượng đường tự nhiên cao, loại bỏ vị chát xanh ngay từ đầu vào.",
      en: "No strip-picking unripe green fruit. Every picking pass targets peak-ripe red cherries so each lot develops clean natural sweetness at the source.",
    },
    spec: {
      vi: "Hái chọn từng đợt · Độ chín >95% (98% cho dòng Culi Blah Yằng)",
      en: "Multi-pass picking · >95% ripe (98% for Culi Blah Yang lot)",
    },
    image: "/images/real/hero-cherries.webp",
    imageAlt: {
      vi: "Rổ cà phê quả chín đỏ mọng vừa thu hái tại nông trại 6 Thọ Di Linh",
      en: "Woven basket of freshly harvested ripe red coffee cherries at 6 Tho Farm",
    },
  },
  {
    num: "03",
    tag: { vi: "Kỹ thuật thế hệ 2", en: "2nd-Gen Processing" },
    title: { vi: "Sơ chế Natural, Honey & Lên men yếm khí", en: "Natural, Honey & Anaerobic Fermentation" },
    body: {
      vi: "Song song phương pháp phơi tự nhiên truyền thống của ba, thế hệ thứ hai phát triển các lô sơ chế Honey, lên men yếm khí (Anaerobic) và lên men trái cây tự nhiên trên nền Fine Robusta & Liberica Di Linh.",
      en: "Alongside our father's classic Natural method, the second generation pioneers Honey, Anaerobic, and natural fruit fermentation on Di Linh Fine Robusta and Liberica.",
    },
    spec: {
      vi: "Natural · Honey · Anaerobic · Lên men trái cây kiểm soát",
      en: "Natural · Honey · Anaerobic · Controlled fruit fermentation",
    },
    image: "/images/real/process-ferment.webp",
    imageAlt: {
      vi: "Kiểm tra trực tiếp mẻ cà phê lên men tại xưởng sơ chế 6 Thọ Coffee",
      en: "Inspecting fermented coffee beans inside a fermentation vessel at 6 Tho mill",
    },
  },
  {
    num: "04",
    tag: { vi: "Phơi giàn & Nhặt tay", en: "Raised Beds & Hand-Sorting" },
    title: { vi: "Phơi giàn thoáng gió & Đôi tay “những chiến binh âm thầm”", en: "Sun-dried on raised beds & hand-sorted" },
    body: {
      vi: "Quả cà phê được phơi nắng tự nhiên trên giàn cao, đảo đều mỗi ngày cho tới khi khô đạt độ ẩm chuẩn. Sau đó các cô, các bà Di Linh ngồi nhặt tay từng hạt sâu, hạt đen, hạt vỡ — chậm mà chắc.",
      en: "Slowly sun-dried on elevated racks with daily turning until target moisture is reached, then meticulously hand-sorted by local Di Linh women to remove every defective bean.",
    },
    spec: {
      vi: "Phơi giàn tự nhiên · Loại bỏ hạt đen/sâu/vỡ bằng tay",
      en: "Natural raised-bed drying · 100% manual defect removal",
    },
    image: "/images/real/process-natural.webp",
    imageAlt: {
      vi: "Cận cảnh bàn tay kiểm tra trái cà phê phơi khô tự nhiên trên giàn lưới Di Linh",
      en: "Close-up of hands inspecting naturally sun-dried coffee cherries on raised beds",
    },
  },
  {
    num: "05",
    tag: { vi: "Hot Air · Roast-to-Order", en: "Hot Air · Roast-to-Order" },
    title: { vi: "Rang mộc Hot Air hồi khí — Rang mới mỗi ngày theo đơn", en: "Hot Air pure roasting — roasted fresh every day" },
    body: {
      vi: "Ứng dụng công nghệ rang Hot Air hồi khí giúp hạt chín đều từ trong ra ngoài, giữ trọn hương vị sạch của từng lô mà không khét dầu. Cam kết 5 Không — chỉ rang xay đóng gói khi nhận đơn hàng.",
      en: "Hot Air convection roasting delivers clean, uniform heat development without scorching. Backed by our Five-Zero purity standard and roasted fresh to order.",
    },
    spec: {
      vi: "Công nghệ Hot Air hồi khí · 5 Không · Thuần chay (Vegan)",
      en: "Hot Air convection roasting · Five-Zero pure · Vegan-friendly",
    },
    image: "/images/real/process-roasting.webp",
    imageAlt: {
      vi: "Mẻ cà phê rang mộc vừa xả ra khay làm nguội máy rang Hot Air tại xưởng 6 Thọ",
      en: "Freshly roasted pure beans cooling in the Hot Air roaster tray at 6 Tho",
    },
  },
  {
    num: "06",
    tag: { vi: "From Farm to Cup", en: "From Farm to Cup" },
    title: { vi: "Đóng gói van 1 chiều & Trải nghiệm vị nhà", en: "One-way valve packing & home cup experience" },
    body: {
      vi: "Đóng túi zip có van một chiều và hộp Cold Brew 10 túi lọc, kèm bảng hướng dẫn cỡ xay và món quà nhỏ từ vườn Di Linh như Tiêu Mẹ Trồng hay Mật ong hoa cà phê — mang nguyên vẹn sự tử tế từ nông trại tới ly cà phê của bạn.",
      en: "Sealed in one-way valve pouches and 10-pack Cold Brew boxes with grind guides and authentic farm gifts — bringing Di Linh warmth directly to your cup.",
    },
    spec: {
      vi: "Túi zip van 1 chiều · OCOP 3 sao · Chứng nhận ATTP Di Linh",
      en: "One-way valve bag · OCOP 3-Star · Di Linh Food Safety certified",
    },
    image: "/images/6tho-story.webp",
    imageAlt: {
      vi: "Các dòng túi cà phê rang mộc và hộp Cold Brew Hoa Đất, Hương Rừng của 6 Thọ Coffee",
      en: "6 Tho Coffee roasted bags and Hoa Dat, Huong Rung Cold Brew boxes",
    },
  },
];

export interface TerroirProfile {
  id: string;
  code: string;
  region: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  origin: LocalizedText;
  variety: LocalizedText;
  ripeness: LocalizedText;
  process: LocalizedText;
  notes: LocalizedText;
  flagship: LocalizedText;
  sensory: {
    body: number;
    acidity: number;
    aroma: number;
    caffeine: number;
  };
  image: string;
}

export const TERROIR_PROFILES: TerroirProfile[] = [
  {
    id: "robusta-natural",
    code: "DL-01",
    region: { vi: "Triền núi Blah Yằng · Di Linh", en: "Blah Yang Slopes · Di Linh" },
    title: { vi: "Robusta Natural Di Linh", en: "Di Linh Natural Robusta" },
    subtitle: {
      vi: "Cái gốc 30 năm của Chú Sáu Thọ — dòng sản phẩm đạt chứng nhận OCOP 3 sao huyện Di Linh.",
      en: "Uncle Sau Tho's 30-year foundation — our flagship OCOP 3-Star certified harvest.",
    },
    origin: { vi: "Gia Hiệp (Tam Bố cũ), Di Linh, Lâm Đồng", en: "Gia Hiep (formerly Tam Bo), Di Linh, Lam Dong" },
    variety: { vi: "100% Robusta Núi Blah Yằng Di Linh", en: "100% Blah Yang Di Linh Robusta" },
    ripeness: { vi: "Chín đỏ >95%, hái tay", en: ">95% ripe red cherry, hand-picked" },
    process: { vi: "Phơi nắng tự nhiên nguyên trái (Natural)", en: "Whole-cherry Natural sun-dried" },
    notes: { vi: "Chocolate đen, trà đen, caramel tự nhiên, đậm đà không chua, hậu ngọt sâu", en: "Dark chocolate, black tea, natural caramel, rich body, sweet clean finish" },
    flagship: { vi: "Gu Nguyên Bản (OCOP 3★)", en: "Gu Nguyen Ban (OCOP 3★)" },
    sensory: { body: 5, acidity: 1, aroma: 4, caffeine: 5 },
    image: "/images/real/process-natural.webp",
  },
  {
    id: "robusta-culi",
    code: "DL-02",
    region: { vi: "Triền núi Blah Yằng · Phơi giàn", en: "Blah Yang Slopes · Raised Bed" },
    title: { vi: "Robusta Culi 80/20 Phơi Giàn", en: "80/20 Raised-Bed Robusta & Peaberry" },
    subtitle: {
      vi: "80% Robusta núi Blah Yằng phối cùng 20% hạt Culi chín 98% phơi giàn — đậm đà bền vị, hàm lượng caffeine > 4%.",
      en: "80% Blah Yang Robusta paired with 20% 98%-ripe raised-bed Peaberry for intense body and >4% natural caffeine.",
    },
    origin: { vi: "Nông trại 6 Thọ · Blah Yằng, Di Linh", en: "6 Tho Farm · Blah Yang, Di Linh" },
    variety: { vi: "80% Robusta Blah Yằng · 20% Culi", en: "80% Blah Yang Robusta · 20% Peaberry" },
    ripeness: { vi: "Chín mọng 98%", en: "98% peak ripeness" },
    process: { vi: "Natural phơi giàn thoáng gió", en: "Raised-bed Natural drying" },
    notes: { vi: "Chocolate, caramel, trà đen, khói nhẹ, hậu ngọt sâu, không chua", en: "Chocolate, caramel, black tea, light smoke, zero sourness" },
    flagship: { vi: "Gu Phê Mạnh (Robusta Culi 82)", en: "Gu Phe Manh (Robusta Culi 82)" },
    sensory: { body: 5, acidity: 1, aroma: 4, caffeine: 5 },
    image: "/images/real/prod-phe-manh.webp",
  },
  {
    id: "anaerobic",
    code: "DL-03",
    region: { vi: "Xưởng sơ chế 6 Thọ · Thế hệ 2", en: "6 Tho Processing Mill · 2nd Gen" },
    title: { vi: "Robusta & Liberica Lên Men Yếm Khí", en: "Anaerobic Robusta & Liberica" },
    subtitle: {
      vi: "Mũi nhọn đổi mới của thế hệ thứ hai: lên men yếm khí (Anaerobic) kết hợp trái cây chín, tạo nên cấu trúc hương trái cây sạch cho dòng Cold Brew Hoa Đất & Hương Rừng.",
      en: "Our second-generation R&D flagship: controlled anaerobic fruit fermentation powering our Hoa Dat and Huong Rung Cold Brew releases.",
    },
    origin: { vi: "Xưởng sơ chế 6 Thọ · Di Linh, Lâm Đồng", en: "6 Tho Mill · Di Linh, Lam Dong" },
    variety: { vi: "Fine Robusta Anaerobic & Liberica Anaerobic Di Linh", en: "Di Linh Anaerobic Fine Robusta & Liberica" },
    ripeness: { vi: "Chín đỏ đồng đều >95%", en: ">95% uniform ripe cherry" },
    process: { vi: "Lên men yếm khí (Anaerobic) & Trái cây tự nhiên", en: "Anaerobic & Natural Fruit Fermentation" },
    notes: { vi: "Trái cây chín lên men, chocolate đen, mềm mượt, hậu ngọt kéo dài", en: "Ripe fermented fruit, dark chocolate, silky body, lingering sweetness" },
    flagship: { vi: "Cold Brew Hoa Đất · Cold Brew Hương Rừng", en: "Hoa Dat Cold Brew · Huong Rung Cold Brew" },
    sensory: { body: 4, acidity: 3, aroma: 5, caffeine: 4 },
    image: "/images/real/process-ferment.webp",
  },
  {
    id: "arabica-caudat",
    code: "LD-04",
    region: { vi: "Cầu Đất – Xuân Trường · Đà Lạt", en: "Cau Dat – Xuan Truong · Da Lat" },
    title: { vi: "Arabica Cầu Đất Sơ Chế Honey", en: "Cau Dat Honey Arabica" },
    subtitle: {
      vi: "Nguồn hạt liên kết chọn lọc từ vùng cao Cầu Đất – Xuân Trường, mang vị chua thanh tinh tế cho Gu Hoàn Hảo và nét cân bằng mượt mà của Gu Sành Điệu.",
      en: "High-altitude partner harvest from Cau Dat – Xuan Truong, crafting the refined clarity of Gu Hoan Hao and smooth balance of Gu Sanh Dieu.",
    },
    origin: { vi: "Cầu Đất – Xuân Trường, Lâm Đồng", en: "Cau Dat – Xuan Truong, Lam Dong" },
    variety: { vi: "100% Arabica Cầu Đất", en: "100% Cau Dat Arabica" },
    ripeness: { vi: "Hái chín tuyển chọn", en: "Selective ripe harvest" },
    process: { vi: "Sơ chế mật ong (Honey Process)", en: "Honey Process" },
    notes: { vi: "Trái cây, hoa rừng, gỗ ấm, mật ong, trà trắng, hậu ngọt tinh tế", en: "Fruit, wild blossom, warm wood, honey, white tea, delicate sweetness" },
    flagship: { vi: "Gu Hoàn Hảo · Gu Sành Điệu 70/30 · Cold Brew Hương Rừng", en: "Gu Hoan Hao · Gu Sanh Dieu 70/30 · Huong Rung" },
    sensory: { body: 3, acidity: 5, aroma: 5, caffeine: 2 },
    image: "/images/real/prod-hoan-hao.webp",
  },
];

export interface ProductionLine {
  num: string;
  shortLabel: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  specs: LocalizedText[];
  image: string;
}

export const PRODUCTION_LINES: ProductionLine[] = [
  {
    num: "01",
    shortLabel: { vi: "Rang Hot Air theo đơn", en: "Hot Air Roast-to-Order" },
    title: { vi: "Cà phê rang mộc Hot Air hồi khí — nguyên hạt & xay 5 cấp độ", en: "Hot Air pure roasted coffee — whole bean & 5 grind levels" },
    description: {
      vi: "Rang mới mỗi ngày bằng công nghệ Hot Air hồi khí, đóng túi zip có van một chiều. Tùy chọn nguyên hạt hoặc xay chuẩn theo 4 cỡ hạt: Xay thô (Cold Brew / French Press), Xay vừa (Pour Over / Drip), Xay mịn (Pha Phin / AeroPress) và Xay rất mịn (Moka Pot / Espresso).",
      en: "Roasted fresh daily with Hot Air convection technology and sealed in one-way valve pouches. Available whole bean or calibrated across four grind levels from Cold Brew to Espresso.",
    },
    specs: [
      { vi: "5 Không: không bơ, bắp, đậu, hương liệu, chất bảo quản", en: "Five-Zero pure: no butter, corn, soy, flavoring, preservatives" },
      { vi: "Quy cách linh hoạt: 250g · 500g · 1kg · nguồn sỉ cho quán & đại lý", en: "Flexible sizing: 250g · 500g · 1kg · cafe & wholesale supply" },
    ],
    image: "/images/real/process-roasting.webp",
  },
  {
    num: "02",
    shortLabel: { vi: "Cold Brew túi lọc", en: "Cold Brew Packs" },
    title: { vi: "Cà phê ủ lạnh túi lọc — Hoa Đất & Hương Rừng", en: "Cold Brew Steep Packs — Hoa Dat & Huong Rung" },
    description: {
      vi: "Không cần máy espresso hay máy xay. Một túi lọc 20g ủ lạnh 10–12 giờ (tỉ lệ 1:10) cho ra ly cà phê êm ngọt, ít acid gây cồn cào — ứng dụng trực tiếp dòng Robusta & Liberica lên men yếm khí kết hợp Arabica Cầu Đất.",
      en: "No grinder or espresso machine needed. Steep one 20g filter pack for 10–12 hours (1:10 ratio) for a silky, low-acid cup crafted from Anaerobic Robusta, Liberica, and Cau Dat Arabica.",
    },
    specs: [
      { vi: "Hoa Đất: 60% Robusta Anaerobic · 20% Liberica Anaerobic · 20% Arabica", en: "Hoa Dat: 60% Anaerobic Robusta · 20% Anaerobic Liberica · 20% Arabica" },
      { vi: "Hương Rừng: 80% Arabica Cầu Đất · 20% Liberica Anaerobic (10 túi × 20g)", en: "Huong Rung: 80% Cau Dat Arabica · 20% Anaerobic Liberica (10 × 20g)" },
    ],
    image: "/images/coldbrew-2.webp",
  },
  {
    num: "03",
    shortLabel: { vi: "Phin giấy & Mẫu thử", en: "Drip Bags & Trials" },
    title: { vi: "Phin giấy Drip Bag & Gói Gu Trải Nghiệm 20g–25g", en: "Single-serve Drip Bags & 20g–25g Trial Packs" },
    description: {
      vi: "Đóng gói chuẩn 20g/túi với 3 hồ sơ vị cho văn phòng và du lịch, đi kèm dòng gói dùng thử Gu Trải Nghiệm giúp khách hàng và chủ quán dễ dàng nếm đúng gu trước khi đặt số lượng lớn.",
      en: "Convenient 20g drip bags across three profiles for office and travel, paired with trial packs so retail drinkers and cafe owners can sample before committing.",
    },
    specs: [
      { vi: "Hộp 10 gói × 20g · Tiện pha nóng sạch gọn trong 2 phút", en: "Box of 10 × 20g · Clean hot brew in 2 minutes" },
      { vi: "Gói dùng thử 20g–25g cho khách mới & chương trình tặng kèm", en: "20g–25g trial packs for first-time tasters" },
    ],
    image: "/images/real/process-display.webp",
  },
  {
    num: "04",
    shortLabel: { vi: "Sơ chế & Lô nhỏ", en: "Farm Micro-lots" },
    title: { vi: "Sơ chế đặc sản & Cung ứng lô nhỏ từ nông trại 9 ha", en: "Specialty processing & traceable 9 ha micro-lots" },
    description: {
      vi: "Chủ động toàn bộ quy trình sau thu hoạch ngay tại xưởng Di Linh: chế biến khô Natural, phơi giàn cao, sơ chế Honey, lên men yếm khí và lên men trái cây — cho phép đối tác roastery kiểm mẫu trực tiếp theo mùa vụ.",
      en: "Full post-harvest ownership at our Di Linh mill: Natural, elevated raised-bed drying, Honey, Anaerobic, and fruit fermentation — open to seasonal sample evaluation by partner roasteries.",
    },
    specs: [
      { vi: "Truy xuất 1 nông trại tại Gia Hiệp (Tam Bố cũ), Di Linh", en: "Single-farm provenance in Gia Hiep (formerly Tam Bo), Di Linh" },
      { vi: "Hỗ trợ gửi mẫu thử nhân xanh/rang mẫu trước khi chốt sản lượng", en: "Green or sample-roasted lots dispatched prior to commitment" },
    ],
    image: "/images/real/hero-drying.webp",
  },
  {
    num: "05",
    shortLabel: { vi: "Sỉ Quán & Quà tặng", en: "Wholesale & Gifts" },
    title: { vi: "Cung ứng sỉ cho Quán · Đại lý · Khách sạn & Quà vườn nhà", en: "Wholesale for Cafes, Distributors, Hotels & Farm Gifts" },
    description: {
      vi: "Cung cấp đầy đủ 4 dòng Gu rang mộc, 2 dòng Cold Brew và nhận phối trộn riêng (Gu Cá Tính) theo đúng cấu trúc menu quán (Phin, Espresso, Bạc xỉu, Cà phê muối). Kèm nông sản vườn nhà như Tiêu Mẹ Trồng & Mật ong hoa cà phê cho quà tặng doanh nghiệp.",
      en: "Full wholesale support across our 4 signature lines, Cold Brew boxes, and bespoke cafe blends (Gu Ca Tinh), plus organic family-farm pepper and blossom honey for corporate gifting.",
    },
    specs: [
      { vi: "Giá sỉ tốt, hỗ trợ thử mẫu và tư vấn phối gu cho quán mới mở", en: "Wholesale pricing, sample cupping & blend consulting for new cafes" },
      { vi: "Xuất hóa đơn đầy đủ qua Công ty TNHH 6 Thọ Coffee (MST 5801526869)", en: "Formal VAT invoicing via 6 Tho Coffee Co., Ltd. (Tax ID 5801526869)" },
    ],
    image: "/images/real/event-leaders.webp",
  },
];

export const QC_DISCIPLINES: { num: string; title: LocalizedText; desc: LocalizedText }[] = [
  {
    num: "01",
    title: { vi: "Kiểm soát từ đất & nước", en: "Soil & water stewardship" },
    desc: {
      vi: "Canh tác hướng hữu cơ trên 9 ha đất đỏ bazan, tưới nước suối tự nhiên, cam kết nguyên chất không dư lượng thuốc BVTV.",
      en: "Organic-oriented care across 9 ha of basalt soil with natural spring irrigation and zero pesticide residue commitment.",
    },
  },
  {
    num: "02",
    title: { vi: "Chuẩn độ chín >95–98%", en: ">95–98% ripeness gate" },
    desc: {
      vi: "Chỉ nhập xưởng những lượt hái chín đỏ đồng đều, loại bỏ trái xanh chát để giữ vị ngọt tự nhiên của hạt.",
      en: "Only uniformly ripe red cherries enter processing, leaving unripe astringent cherries behind.",
    },
  },
  {
    num: "03",
    title: { vi: "Theo dõi phơi & lên men", en: "Drying & fermentation logs" },
    desc: {
      vi: "Vớt nổi, loại bỏ tạp chất, phơi nắng tự nhiên trên giàn cao thoáng gió và kiểm soát chặt từng mẻ lên men yếm khí.",
      en: "Float-sorted for impurities, sun-dried on elevated racks, and closely monitored across anaerobic batches.",
    },
  },
  {
    num: "04",
    title: { vi: "Nhặt tay 100% hạt lỗi", en: "100% manual defect sorting" },
    desc: {
      vi: "Loại bỏ hạt sâu, hạt đen, hạt vỡ bằng đôi tay tỉ mỉ của đội ngũ phụ nữ Di Linh trước khi đưa vào máy rang.",
      en: "Local Di Linh women hand-sort every batch to remove black, insect-damaged, and broken beans.",
    },
  },
  {
    num: "05",
    title: { vi: "Rang Hot Air 5 Không theo đơn", en: "Five-Zero Hot Air roast-to-order" },
    desc: {
      vi: "Rang mới mỗi ngày bằng công nghệ Hot Air hồi khí, màu nâu tự nhiên đồng đều, nở đều khi pha, không pha trộn ngũ cốc/bắp đậu.",
      en: "Roasted fresh daily with Hot Air technology for even natural brown beans, clean bloom, and zero fillers.",
    },
  },
  {
    num: "06",
    title: { vi: "Chứng nhận & Pháp lý rõ ràng", en: "Verified certifications" },
    desc: {
      vi: "Đạt OCOP 3 sao huyện Di Linh (QĐ 02/QĐ-UBND), Chứng nhận ATTP (09/2023/NNPTNT-DILINH) và kiểm duyệt Sở Công Thương TP.HCM.",
      en: "Certified OCOP 3-Star (Decision 02/QD-UBND), Food Safety certified, and verified by HCMC Dept. of Industry & Trade.",
    },
  },
];

export interface CertificateItem {
  id: string;
  code: string;
  title: LocalizedText;
  issuer: LocalizedText;
  date: LocalizedText;
  detail: LocalizedText;
  image: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "ocop",
    code: "QĐ 02/QĐ-UBND",
    title: { vi: "Chứng nhận sản phẩm OCOP 3 Sao", en: "OCOP 3-Star Product Certification" },
    issuer: { vi: "UBND Huyện Di Linh, Tỉnh Lâm Đồng", en: "Di Linh District People's Committee, Lam Dong" },
    date: { vi: "Cấp ngày 02/01/2024 · Hiệu lực 36 tháng", en: "Issued Jan 02, 2024 · Valid 36 months" },
    detail: {
      vi: "Chứng nhận sản phẩm Cà phê Nguyên chất rang mộc 6 Thọ (Hộ kinh doanh Trần Văn Thọ) đạt hạng 3 sao đợt 2 năm 2023.",
      en: "Certifies 6 Tho Pure Roasted Coffee (Tran Van Tho Household Business) as a 3-Star OCOP specialty product.",
    },
    image: "/images/cert-ocop.png",
  },
  {
    id: "attp",
    code: "09/2023/NNPTNT-DILINH",
    title: { vi: "Cơ sở đủ điều kiện An toàn Thực phẩm", en: "Food Safety Compliance Certificate" },
    issuer: { vi: "Phòng Nông nghiệp & PTNT Huyện Di Linh", en: "Di Linh Dept. of Agriculture & Rural Development" },
    date: { vi: "Cấp ngày 30/10/2023 · Lĩnh vực Rang xay cà phê", en: "Issued Oct 30, 2023 · Coffee Roasting & Grinding" },
    detail: {
      vi: "Cơ sở Cà phê Sáu Thọ (chủ cơ sở Trần Văn Thọ) tại 230 Hiệp Thành 2 đạt chuẩn sản xuất, kinh doanh rang xay cà phê.",
      en: "Certifies Sau Tho Coffee facility at 230 Hiep Thanh 2 for hygienic coffee roasting and processing.",
    },
    image: "/images/cert-attp.png",
  },
];

export interface TeamMember {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  generation: LocalizedText;
  bio: LocalizedText;
  image?: string;
  objectPosition?: string;
  initials: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "sau-tho",
    name: { vi: "Trần Văn Thọ (Chú Sáu Thọ)", en: "Tran Van Tho (Uncle Sau Tho)" },
    role: { vi: "Nhà sáng lập · Nghệ nhân canh tác & rang mộc", en: "Founder · 1st-Gen Farmer & Master Roaster" },
    generation: { vi: "Thế hệ 01 · 30+ năm", en: "Generation 01 · 30+ yrs" },
    bio: {
      vi: "Người nông phu đặt những gốc cà phê đầu tiên trên triền núi Blah Yằng hơn 30 năm trước và giữ trọn chuẩn mực rang mộc thủ công, đậm đà gu Việt.",
      en: "Planted the family's first coffee plots on Blah Yang slopes over 30 years ago and anchors our traditional pure-roast standards.",
    },
    image: "/images/real/team-sau-tho.webp",
    objectPosition: "object-top",
    initials: "ST",
  },
  {
    id: "le-bich",
    name: { vi: "Trần Thị Lệ Bích", en: "Tran Thi Le Bich" },
    role: { vi: "Giám đốc điều hành · Công ty TNHH 6 Thọ Coffee", en: "Managing Director · 6 Tho Coffee Co., Ltd." },
    generation: { vi: "Thế hệ 02 · Điều hành", en: "Generation 02 · Leadership" },
    bio: {
      vi: "Thế hệ thứ hai rời phố về quê nối nghiệp nông trại Di Linh, chuẩn hóa pháp nhân, chứng nhận OCOP 3 sao và đưa thương hiệu vươn ra thị trường toàn quốc.",
      en: "Left the city to carry the Di Linh farm forward, formalizing company operations, OCOP 3-Star standards, and direct-to-consumer channels.",
    },
    image: "/images/real/team-le-bich.webp",
    objectPosition: "object-center",
    initials: "LB",
  },
  {
    id: "rd-team",
    name: { vi: "Tổ Sơ chế & Phát triển Thế hệ 2", en: "2nd-Gen Processing & Brand Team" },
    role: { vi: "Phát triển Robusta Honey, Anaerobic & Cold Brew", en: "Honey, Anaerobic & Cold Brew Development" },
    generation: { vi: "Thế hệ 02 · R&D", en: "Generation 02 · R&D" },
    bio: {
      vi: "Thực hiện tuyên ngôn “Ba giữ cái gốc, tụi mình tìm hướng đi mới” — nghiên cứu lên men yếm khí, kết nối xúc tiến thương mại và phát triển dòng Cold Brew Hoa Đất.",
      en: "Driving our second-generation innovation — developing anaerobic fermentation, trade outreach, and Hoa Dat Cold Brew.",
    },
    image: "/images/real/team-gen2.webp",
    objectPosition: "object-top",
    initials: "RD",
  },
  {
    id: "sorting-team",
    name: { vi: "Đội ngũ Phụ nữ Tuyển hạt Di Linh", en: "Di Linh Women's Hand-Sorting Team" },
    role: { vi: "“Những chiến binh âm thầm” · Hái chín & nhặt tay hạt lỗi", en: "Selective Harvesting & Manual Defect Sorting" },
    generation: { vi: "Cộng đồng địa phương", en: "Local Community" },
    bio: {
      vi: "Các cô, các bà địa phương gắn bó cùng vườn 6 Thọ mỗi mùa vụ — tỉ mỉ lựa tay từng trái chín đỏ và từng nhân xanh sạch lỗi từ sáng sớm đến chiều muộn.",
      en: "Local Di Linh women who work with the farm every harvest, inspecting ripe cherries and sorting clean green beans by hand.",
    },
    image: "/images/real/team-women-sorting.webp",
    objectPosition: "object-center",
    initials: "DL",
  },
];

export interface EventPhoto {
  image: string;
  caption: LocalizedText;
  tag: LocalizedText;
}

export const EVENT_GALLERY: EventPhoto[] = [
  {
    image: "/images/real/event-leaders.webp",
    caption: {
      vi: "Lãnh đạo & đoàn khách tham quan trực tiếp sản phẩm 6 Thọ Coffee",
      en: "Provincial leaders reviewing 6 Tho Coffee products on-site",
    },
    tag: { vi: "Xúc tiến Lâm Đồng", en: "Lam Dong Showcase" },
  },
  {
    image: "/images/real/event-indonesia.webp",
    caption: {
      vi: "Giao lưu kết nối hợp tác giữa tỉnh Lâm Đồng và đối tác Indonesia",
      en: "Lam Dong – Indonesia tourism & trade partnership exchange",
    },
    tag: { vi: "Quốc tế · 2026", en: "International · 2026" },
  },
  {
    image: "/images/real/event-entrepreneur.webp",
    caption: {
      vi: "Tôn vinh doanh nghiệp nhân Ngày Doanh nhân Việt Nam 13/10/2026",
      en: "Recognized at Lam Dong Entrepreneur Day (Oct 13, 2026)",
    },
    tag: { vi: "Tỉnh Lâm Đồng", en: "Lam Dong Province" },
  },
  {
    image: "/images/real/event-daklak.webp",
    caption: {
      vi: "Gian hàng 6 Thọ Coffee tại Lễ hội Cà phê Buôn Ma Thuột, Đắk Lắk",
      en: "6 Tho Coffee booth at Buon Ma Thuot Coffee Festival, Dak Lak",
    },
    tag: { vi: "Đắk Lắk · 2025", en: "Dak Lak · 2025" },
  },
  {
    image: "/images/real/event-booth-visit.webp",
    caption: {
      vi: "Trưng bày sản phẩm OCOP 3 sao & giới thiệu quy trình sơ chế Di Linh",
      en: "OCOP 3-Star showcase & Di Linh processing introduction",
    },
    tag: { vi: "OCOP 3★", en: "OCOP 3★" },
  },
  {
    image: "/images/real/event-korea-ocop.webp",
    caption: {
      vi: "Giới thiệu nông sản OCOP Di Linh cùng đoàn đối tác Hàn Quốc",
      en: "Introducing Di Linh OCOP coffee to Korean trade visitors",
    },
    tag: { vi: "Giao lưu Hàn Quốc", en: "Korea Exchange" },
  },
];

export const MILESTONES: { year: string; title: LocalizedText; place: LocalizedText }[] = [
  {
    year: "1990s",
    title: { vi: "Gieo những gốc cà phê đầu tiên trên 9 ha đất đỏ bazan", en: "First coffee trees planted across 9 ha of basalt slopes" },
    place: { vi: "Triền núi Blah Yằng, Di Linh", en: "Blah Yang Slopes, Di Linh" },
  },
  {
    year: "10/2023",
    title: { vi: "Đạt Giấy chứng nhận Cơ sở đủ điều kiện ATTP (09/2023)", en: "Awarded Food Safety Compliance Certificate (09/2023)" },
    place: { vi: "Huyện Di Linh, Lâm Đồng", en: "Di Linh, Lam Dong" },
  },
  {
    year: "01/2024",
    title: { vi: "Chính thức đạt chứng nhận OCOP 3 Sao (QĐ 02/QĐ-UBND)", en: "Awarded Official OCOP 3-Star Certification (Decision 02)" },
    place: { vi: "UBND Huyện Di Linh", en: "Di Linh District Committee" },
  },
  {
    year: "12/2024",
    title: { vi: "Thành lập Công ty TNHH 6 Thọ Coffee (MST 5801526869)", en: "Incorporated 6 Tho Coffee Co., Ltd. (Tax ID 5801526869)" },
    place: { vi: "Sở Công Thương TP.HCM kiểm duyệt", en: "Verified by HCMC DOIT" },
  },
  {
    year: "2025",
    title: { vi: "Góp mặt tại Lễ hội Cà phê Buôn Ma Thuột & Ngày Văn hóa Lâm Đồng tại Hà Nội", en: "Showcased at Buon Ma Thuot Coffee Festival & Lam Dong Cultural Days in Hanoi" },
    place: { vi: "Đắk Lắk · Hà Nội · TP.HCM", en: "Dak Lak · Hanoi · HCMC" },
  },
  {
    year: "2026",
    title: { vi: "Tham gia Hội nghị Lâm Đồng – Indonesia, Triển lãm 08/2026 & Tôn vinh Doanh nhân 13/10", en: "Lam Dong–Indonesia Forum, Aug 2026 Exhibition & Entrepreneur Day Recognition" },
    place: { vi: "Lâm Đồng · Phan Thiết", en: "Lam Dong · Phan Thiet" },
  },
];

export type ProductCategory = "all" | "roasted" | "coldbrew" | "special";

export interface PortfolioLot {
  id: string;
  code: string;
  category: Exclude<ProductCategory, "all">;
  badge?: LocalizedText;
  name: LocalizedText;
  subtitle: LocalizedText;
  origin: LocalizedText;
  composition: LocalizedText;
  process: LocalizedText;
  roast: LocalizedText;
  notes: LocalizedText[];
  brewMethods: LocalizedText[];
  packSizes: LocalizedText;
  priceRef: LocalizedText;
  sensory: {
    bitterness: number;
    acidity: number;
    aroma: number;
    caffeine: number;
  };
  brewTip: LocalizedText;
  image: string;
}

export const PORTFOLIO_LOTS: PortfolioLot[] = [
  {
    id: "gu-nguyen-ban",
    code: "ST-01",
    category: "roasted",
    badge: { vi: "OCOP 3★", en: "OCOP 3★" },
    name: { vi: "Gu Nguyên Bản", en: "Gu Nguyen Ban · Original" },
    subtitle: { vi: "Phin truyền thống · 100% Robusta Blah Yằng", en: "Traditional Phin · 100% Blah Yang Robusta" },
    origin: { vi: "Nông trại 6 Thọ · Núi Blah Yằng, Di Linh", en: "6 Tho Farm · Blah Yang Mountain, Di Linh" },
    composition: { vi: "100% Robusta Núi Blah Yằng hái chín >95%", en: "100% Blah Yang Robusta (>95% ripe)" },
    process: { vi: "Natural · Phơi nắng tự nhiên", en: "Natural sun-dried" },
    roast: { vi: "Rang mộc Hot Air · Medium", en: "Hot Air Pure Medium Roast" },
    notes: [
      { vi: "Chocolate đen", en: "Dark chocolate" },
      { vi: "Trà đen", en: "Black tea" },
      { vi: "Caramel hậu ngọt", en: "Sweet caramel" },
    ],
    brewMethods: [
      { vi: "Phin truyền thống", en: "Vietnamese Phin" },
      { vi: "Espresso / Sữa đá / Bạc xỉu", en: "Espresso / Milk Coffee" },
    ],
    packSizes: { vi: "250g · 500g · 1kg (Nguyên hạt / Xay chuẩn cỡ)", en: "250g · 500g · 1kg (Whole / Calibrated grind)" },
    priceRef: { vi: "Từ 73.000₫ – 135.000₫ (tham chiếu sàn)", en: "From 73,000 – 135,000 VND (ref)" },
    sensory: { bitterness: 4, acidity: 1, aroma: 4, caffeine: 5 },
    brewTip: {
      vi: "Đậm đà truyền thống, hậu ngọt, không chua. Dùng 25g bột xay mịn vừa cho phin lớn, ủ 45 giây rồi châm 55ml nước 92–95°C.",
      en: "Classic rich body, zero sourness, sweet aftertaste. Use 25g medium-fine grind in a phin, bloom 45s, then pour 55ml at 92–95°C.",
    },
    image: "/images/real/prod-nguyen-ban.webp",
  },
  {
    id: "gu-sanh-dieu",
    code: "ST-02",
    category: "roasted",
    badge: { vi: "Bestseller", en: "Bestseller" },
    name: { vi: "Gu Sành Điệu", en: "Gu Sanh Dieu · Balanced 70/30" },
    subtitle: { vi: "Cân bằng – Mượt mà · 70% Robusta & 30% Arabica", en: "Balanced & Smooth · 70% Robusta & 30% Arabica" },
    origin: { vi: "Núi Blah Yằng (Di Linh) & Cầu Đất", en: "Blah Yang (Di Linh) & Cau Dat" },
    composition: { vi: "70% Robusta Núi Blah Yằng · 30% Arabica Cầu Đất", en: "70% Blah Yang Robusta · 30% Cau Dat Arabica" },
    process: { vi: "Natural & Honey", en: "Natural & Honey" },
    roast: { vi: "Rang mộc Hot Air · Medium", en: "Hot Air Pure Medium Roast" },
    notes: [
      { vi: "Chocolate & Caramel", en: "Chocolate & Caramel" },
      { vi: "Trái cây & Hoa trắng", en: "Fruit & White floral" },
      { vi: "Gỗ ấm, êm mượt", en: "Warm wood, smooth" },
    ],
    brewMethods: [
      { vi: "Cà phê đen / Sữa / Bạc xỉu", en: "Black / Milk / Bac Xiu" },
      { vi: "Cold Brew & Pour-over", en: "Cold Brew & Pour-over" },
    ],
    packSizes: { vi: "250g · 500g · 1kg (Nguyên hạt / Xay chuẩn cỡ)", en: "250g · 500g · 1kg (Whole / Calibrated grind)" },
    priceRef: { vi: "Xem giá theo trọng lượng trên Shopee / Báo giá sỉ", en: "See pack prices on Shopee / Wholesale inquiry" },
    sensory: { bitterness: 3, acidity: 3, aroma: 5, caffeine: 4 },
    brewTip: {
      vi: "Cân bằng, êm mượt, ít đắng, chua nhẹ hậu ngọt — dòng dễ uống nhất cho cả gia đình lẫn menu quán pha phin & máy.",
      en: "Smooth, balanced, gentle acidity and lingering sweetness — our most versatile line for home and cafe menus.",
    },
    image: "/images/real/prod-sanh-dieu.webp",
  },
  {
    id: "gu-phe-manh",
    code: "ST-03",
    category: "roasted",
    badge: { vi: "Caffeine >4%", en: "Caffeine >4%" },
    name: { vi: "Gu Phê Mạnh", en: "Gu Phe Manh · Bold 80/20" },
    subtitle: { vi: "Đậm đà – Bền vị · 80% Robusta & 20% Culi", en: "Bold & Lasting · 80% Robusta & 20% Peaberry" },
    origin: { vi: "Triền núi Blah Yằng · Di Linh", en: "Blah Yang Slopes · Di Linh" },
    composition: { vi: "80% Robusta Núi Blah Yằng · 20% Culi chín 98%", en: "80% Blah Yang Robusta · 20% 98%-ripe Peaberry" },
    process: { vi: "Natural · Phơi giàn cao", en: "Elevated raised-bed Natural" },
    roast: { vi: "Rang mộc Hot Air · Medium Dark", en: "Hot Air Pure Medium-Dark Roast" },
    notes: [
      { vi: "Chocolate & Caramel", en: "Chocolate & Caramel" },
      { vi: "Trà đen", en: "Black tea" },
      { vi: "Khói nhẹ, không chua", en: "Light smoke, zero sourness" },
    ],
    brewMethods: [
      { vi: "Cà phê đen / Sữa / Bạc xỉu", en: "Strong Black / Milk Coffee" },
      { vi: "Cà phê muối", en: "Vietnamese Salted Coffee" },
    ],
    packSizes: { vi: "500g · 1kg (Nguyên hạt / Xay chuẩn cỡ)", en: "500g · 1kg (Whole / Calibrated grind)" },
    priceRef: { vi: "Tham chiếu ~129.000₫ / gói", en: "Ref ~129,000 VND / pack" },
    sensory: { bitterness: 5, acidity: 1, aroma: 4, caffeine: 5 },
    brewTip: {
      vi: "Hàm lượng caffeine >4%, đậm đà mạnh mẽ và bền vị — cực kỳ hợp pha phin đen đá, sữa đá và cà phê muối.",
      en: "Over 4% natural caffeine with lasting intensity — ideal for bold iced black, condensed-milk phin, or salted coffee.",
    },
    image: "/images/real/prod-phe-manh.webp",
  },
  {
    id: "gu-hoan-hao",
    code: "ST-04",
    category: "roasted",
    name: { vi: "Gu Hoàn Hảo", en: "Gu Hoan Hao · 100% Arabica" },
    subtitle: { vi: "Tinh tế – Thanh tao · 100% Arabica Cầu Đất", en: "Refined & Bright · 100% Cau Dat Arabica" },
    origin: { vi: "Cầu Đất – Xuân Trường, Lâm Đồng", en: "Cau Dat – Xuan Truong, Lam Dong" },
    composition: { vi: "100% Arabica Cầu Đất tuyển chọn", en: "100% Selected Cau Dat Arabica" },
    process: { vi: "Sơ chế mật ong (Honey Process)", en: "Honey Process" },
    roast: { vi: "Rang mộc Hot Air · Light–Medium", en: "Hot Air Pure Light-Medium Roast" },
    notes: [
      { vi: "Trái cây & Hoa rừng", en: "Fruit & Wild blossom" },
      { vi: "Gỗ ấm & Mật ong", en: "Warm wood & Honey" },
      { vi: "Trà trắng, chua thanh", en: "White tea, bright acidity" },
    ],
    brewMethods: [
      { vi: "Pour-over / Drip / Moka Pot", en: "Pour-over / Drip / Moka Pot" },
      { vi: "Cold Brew & Espresso", en: "Cold Brew & Espresso" },
    ],
    packSizes: { vi: "250g · 500g (Nguyên hạt / Xay chuẩn cỡ)", en: "250g · 500g (Whole / Calibrated grind)" },
    priceRef: { vi: "Tham chiếu ~148.000₫ (nhỏ) · 290.000₫ (500g)", en: "Ref ~148,000 VND (small) · 290,000 VND (500g)" },
    sensory: { bitterness: 2, acidity: 5, aroma: 5, caffeine: 2 },
    brewTip: {
      vi: "Thơm, chua thanh, hậu ngọt tinh tế. Phù hợp nhất khi pha Pour-over, Moka Pot hoặc Cold Brew; khách không thích chua nên chọn Gu Nguyên Bản hoặc Gu Sành Điệu.",
      en: "Aromatic, bright acidity and refined sweetness. Shines in Pour-over, Moka Pot, or Cold Brew.",
    },
    image: "/images/real/prod-hoan-hao.webp",
  },
  {
    id: "cold-brew-hoa-dat",
    code: "ST-05",
    category: "coldbrew",
    badge: { vi: "Anaerobic", en: "Anaerobic" },
    name: { vi: "Cold Brew Hoa Đất", en: "Hoa Dat Cold Brew" },
    subtitle: { vi: "Đậm đà, thơm trái cây · Hộp 10 túi lọc × 20g", en: "Rich & Fruity · Box of 10 × 20g Steep Packs" },
    origin: { vi: "Di Linh & Cầu Đất, Lâm Đồng", en: "Di Linh & Cau Dat, Lam Dong" },
    composition: { vi: "60% Robusta Anaerobic · 20% Liberica Anaerobic · 20% Arabica Cầu Đất", en: "60% Anaerobic Robusta · 20% Anaerobic Liberica · 20% Cau Dat Arabica" },
    process: { vi: "Lên men trái cây yếm khí (Anaerobic)", en: "Anaerobic fruit fermentation" },
    roast: { vi: "Rang Hot Air chuyên biệt cho ủ lạnh", en: "Hot Air calibrated for cold steep" },
    notes: [
      { vi: "Chocolate đen", en: "Dark chocolate" },
      { vi: "Trái cây lên men", en: "Fermented ripe fruit" },
      { vi: "Êm mượt, ít acid", en: "Silky, low acid" },
    ],
    brewMethods: [
      { vi: "Ủ lạnh 10–12h (20g / 200ml)", en: "10–12h Cold Steep (20g / 200ml)" },
      { vi: "Mix nước dừa / cam / sữa", en: "Coconut / Citrus / Milk mix" },
    ],
    packSizes: { vi: "1 Hộp 10 Túi lọc × 20g (200g)", en: "1 Box · 10 Filter Packs × 20g (200g)" },
    priceRef: { vi: "Tham chiếu ~99.000₫ – 200.000₫ tùy quy cách", en: "Ref ~99,000 – 200,000 VND" },
    sensory: { bitterness: 3, acidity: 3, aroma: 5, caffeine: 4 },
    brewTip: {
      vi: "Rót 50ml nước nhiệt độ phòng ủ nở 30–35 giây, thêm 150ml nước (tỉ lệ 1:10), ủ 10–12 giờ (hoặc 16–18 giờ trong tủ lạnh).",
      en: "Bloom with 50ml water for 30–35s, add 150ml (1:10), steep 10–12h at room temp or 16–18h chilled.",
    },
    image: "/images/coldbrew-1.webp",
  },
  {
    id: "cold-brew-huong-rung",
    code: "ST-06",
    category: "coldbrew",
    badge: { vi: "80/20 Blend", en: "80/20 Blend" },
    name: { vi: "Cold Brew Hương Rừng", en: "Huong Rung Cold Brew" },
    subtitle: { vi: "Chua nhẹ, thơm trái cây · Hộp 10 túi lọc × 20g", en: "Bright & Fruity · Box of 10 × 20g Steep Packs" },
    origin: { vi: "Cầu Đất & Di Linh, Lâm Đồng", en: "Cau Dat & Di Linh, Lam Dong" },
    composition: { vi: "80% Arabica Cầu Đất · 20% Liberica Anaerobic", en: "80% Cau Dat Arabica · 20% Anaerobic Liberica" },
    process: { vi: "Honey & Lên men yếm khí (Anaerobic)", en: "Honey & Anaerobic Fermentation" },
    roast: { vi: "Rang Hot Air sáng–vừa cho ủ lạnh", en: "Light-Medium Cold Brew Roast" },
    notes: [
      { vi: "Hương hoa rừng", en: "Wild forest floral" },
      { vi: "Trái cây chín", en: "Ripe orchard fruit" },
      { vi: "Chua nhẹ, thanh mát", en: "Crisp, refreshing" },
    ],
    brewMethods: [
      { vi: "Ủ lạnh 10–12h uống liền", en: "10–12h Ready-to-Drink Steep" },
      { vi: "Cold Brew cam tươi / vải", en: "Orange / Lychee Cold Brew" },
    ],
    packSizes: { vi: "1 Hộp 10 Túi lọc × 20g (200g)", en: "1 Box · 10 Filter Packs × 20g (200g)" },
    priceRef: { vi: "Tham chiếu ~182.750₫ – 215.000₫ / hộp", en: "Ref ~182,750 – 215,000 VND / box" },
    sensory: { bitterness: 2, acidity: 4, aroma: 5, caffeine: 2 },
    brewTip: {
      vi: "Rất hợp ủ sẵn bình lớn dùng 3–5 ngày trong ngăn mát hoặc pha cùng lát cam tươi, vải ngâm.",
      en: "Ideal for batch-steeping in the fridge for 3–5 days, served neat or with fresh orange or lychee.",
    },
    image: "/images/coldbrew-3.webp",
  },
  {
    id: "gu-ca-tinh",
    code: "ST-07",
    category: "special",
    badge: { vi: "Custom Blend", en: "Custom Blend" },
    name: { vi: "Gu Cá Tính · Phối Trộn Riêng", en: "Gu Ca Tinh · Bespoke Blend" },
    subtitle: { vi: "Blend thủ công đa giống theo khẩu vị riêng & quán", en: "Artisanal multi-varietal blend tailored to your taste" },
    origin: { vi: "Di Linh & Cầu Đất, Lâm Đồng", en: "Di Linh & Cau Dat, Lam Dong" },
    composition: { vi: "Robusta · Arabica · Culi · Moka · Liberica theo yêu cầu", en: "Robusta · Arabica · Peaberry · Moka · Liberica on request" },
    process: { vi: "Đa phương pháp theo yêu cầu", en: "Multi-process tailored lots" },
    roast: { vi: "Hồ sơ rang Hot Air riêng theo đơn", en: "Custom Hot Air profile per order" },
    notes: [
      { vi: "Đa tầng hương vị", en: "Layered complexity" },
      { vi: "Tùy chỉnh độ đậm – chua", en: "Tuned body & acidity" },
      { vi: "Ổn định theo menu quán", en: "Menu-consistent batches" },
    ],
    brewMethods: [
      { vi: "Pha phin & Pha máy", en: "Phin & Espresso" },
      { vi: "Cung ứng sỉ cho quán", en: "B2B Cafe Supply" },
    ],
    packSizes: { vi: "500g · 1kg · Đặt theo sản lượng tháng", en: "500g · 1kg · Monthly B2B supply" },
    priceRef: { vi: "Tham chiếu ~199.000₫ / 500g · Báo giá sỉ riêng", en: "Ref ~199,000 VND / 500g · Wholesale quotes" },
    sensory: { bitterness: 4, acidity: 3, aroma: 5, caffeine: 4 },
    brewTip: {
      vi: "Liên hệ trực tiếp để đội rang 6 Thọ tư vấn tỷ lệ phối trộn theo đúng gu khách hoặc máy pha tại quán của bạn.",
      en: "Reach out directly so our roasting team can calibrate a varietal ratio around your machine and menu.",
    },
    image: "/images/real/prod-ca-tinh.webp",
  },
  {
    id: "micro-lot-farm",
    code: "ST-08",
    category: "special",
    badge: { vi: "Theo vụ mùa", en: "Seasonal" },
    name: { vi: "Lô Đặc Sản & Nông Sản Vườn Nhà", en: "Seasonal Micro-lots & Farm Pantry" },
    subtitle: { vi: "Robusta Honey · Anaerobic · Tiêu Mẹ Trồng · Mật Ong", en: "Robusta Honey · Anaerobic · Organic Pepper & Honey" },
    origin: { vi: "Nông trại 9 ha · Gia Hiệp, Di Linh", en: "9 ha Family Farm · Gia Hiep, Di Linh" },
    composition: { vi: "Nhân xanh / Rang thử lô nhỏ + Tiêu đen & Mật ong hoa cà phê", en: "Small-lot green/roasted beans + organic black pepper & blossom honey" },
    process: { vi: "Honey · Lên men yếm khí · Thủ công vườn nhà", en: "Honey · Anaerobic · Artisanal farm harvest" },
    roast: { vi: "Nhân xanh hoặc rang mẫu 200g–500g", en: "Green samples or 200g–500g sample roast" },
    notes: [
      { vi: "Hương trái cây sạch", en: "Clean fruit aromatics" },
      { vi: "Truy xuất 1 nông trại", en: "Single-farm provenance" },
      { vi: "Quà tặng vườn Di Linh", en: "Authentic Di Linh gifts" },
    ],
    brewMethods: [
      { vi: "Cupping & Roastery B2B", en: "Roastery Cupping & B2B" },
      { vi: "Quà tặng doanh nghiệp", en: "Corporate Gifting" },
    ],
    packSizes: { vi: "Gói thử 25g · Mẫu B2B 200g–500g · Đặt theo vụ", en: "25g trial · 200g–500g B2B sample · Seasonal lots" },
    priceRef: { vi: "Gửi yêu cầu mẫu thử & báo giá vụ mùa", en: "Request seasonal sample & quote" },
    sensory: { bitterness: 3, acidity: 4, aroma: 5, caffeine: 4 },
    brewTip: {
      vi: "Hàng theo vụ mùa số lượng giới hạn. Để lại thông tin ở mục Hợp tác để nhận mẫu nếm thử khi lô mới hoàn tất phơi giàn.",
      en: "Limited seasonal releases. Leave your details in the Partnership section to receive cupping samples once drying finishes.",
    },
    image: "/images/real/prod-phe-manh-garden.webp",
  },
];
