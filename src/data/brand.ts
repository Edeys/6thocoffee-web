export type Lang = "vi" | "en";

export interface LocalizedText {
  vi: string;
  en: string;
}

export const BRAND_LINKS = {
  hotlineDisplay: "0388 033 262",
  hotlineTel: "tel:+84388033262",
  zaloDisplay: "0388 033 262",
  zaloUrl: "https://zalo.me/0388033262",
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
    vi: "Hộ kinh doanh Trần Văn Thọ (chủ thể sản phẩm OCOP 3 sao, cấp ngày 02/01/2024)",
    en: "Tran Van Tho Household Business (OCOP 3-Star holder, issued 2 Jan 2024)",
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

export const FARM_CHAPTERS = [
  { href: "#cau-chuyen", vi: "Chuyện hai thế hệ", en: "Two generations" },
  { href: "#quy-trinh", vi: "Sáu khâu chế biến", en: "Six processing stages" },
  { href: "#vung-trong", vi: "Vùng trồng và mùa vụ", en: "Origins and seasons" },
  { href: "#nang-luc", vi: "Xưởng và chứng nhận", en: "Mill and certificates" },
  { href: "#dau-an", vi: "Dấu mốc và sự kiện", en: "Milestones and events" },
  { href: "#portfolio", vi: "Chọn gu cà phê", en: "Find your coffee" },
  { href: "#kien-thuc", vi: "Cách pha và hỏi đáp", en: "Brewing and FAQs" },
  { href: "#hop-tac", vi: "Xin mẫu và ghé vườn", en: "Samples and visits" },
];

export const FARM_STORY = {
  welcome: {
    vi: "Hơn 30 năm trước, chú Sáu Thọ trồng những gốc cà phê đầu tiên trên triền núi Blah Yằng. Giờ đây, hai thế hệ cùng chăm vườn, sơ chế và rang cà phê.",
    en: "Over 30 years ago, Sau Tho planted his first coffee trees on the slopes of Blah Yang. Today two generations tend the trees, process the harvest and roast coffee together.",
  },
  photo: {
    vi: "Giàn phơi giữa vườn 9 ha",
    en: "Drying beds on our nine-hectare farm",
  },
  cup: {
    vi: "Nếu bạn thích ly phin đậm, ít chua, hãy bắt đầu với Gu Nguyên Bản. Ngụm đầu gợi vị sô-cô-la đen và trà đen. Uống chậm một chút, bạn sẽ thấy vị ngọt của caramel còn lại sau mỗi ngụm.",
    en: "If you like a rich phin coffee with little acidity, start with Gu Nguyen Ban. The first sip brings dark chocolate and black tea, followed by a lingering caramel sweetness.",
  },
  origin: {
    vi: "Nhà 6 Thọ hái chọn trái Robusta chín ở Blah Yằng, phơi nguyên trái trên giàn rồi rang mộc theo đơn. Bạn có thể chọn nguyên hạt hoặc nhờ xưởng xay theo dụng cụ pha ở nhà.",
    en: "The family picks ripe Robusta cherries at Blah Yang, dries them whole on raised beds and roasts to order. Choose whole beans or have them ground for your brewer.",
  },
  phinStory: [
    {
      title: "Ly phin",
      image: "/images/real/prod-nguyen-ban.webp",
      alt: "Ly cà phê phin bên túi Robusta nhà 6 Thọ",
      text: "Hãy thử một ngụm đen trước khi thêm sữa. Vị đậm gợi sô-cô-la đen và trà đen, theo sau là hậu ngọt nhẹ của caramel.",
    },
    {
      title: "Trái chín",
      image: "/images/real/hero-cherries-800.webp",
      alt: "Rổ trái Robusta chín đỏ vừa hái ở vườn",
      text: "Cùng một cành có cả trái xanh lẫn trái đỏ. Người hái lựa trái chín qua nhiều lượt. Riêng Gu Nguyên Bản, trái được giữ nguyên vỏ khi phơi nắng trên giàn.",
    },
    {
      title: "Người trồng",
      image: "/images/real/team-sau-tho.webp?v=3",
      alt: "Chú Sáu Thọ giữa những cây cà phê ở Di Linh",
      text: "Hơn 30 năm trước, chú Sáu Thọ trồng những gốc Robusta đầu tiên trên triền núi Blah Yằng. Đến nay, gia đình vẫn giữ cách rang mộc của chú cho dòng cà phê này.",
    },
  ],
  chapters: [
    {
      vi: "Ở Di Linh, bà con trong xóm gọi ông Trần Văn Thọ là chú Sáu Thọ. Cái tên quen thuộc ấy cũng là tên gia đình đặt cho cà phê nhà mình.",
      en: "In Di Linh, the neighbours know Tran Van Tho as Sau Tho. The name they use for him in the village is the one you see on each bag of coffee.",
    },
    {
      vi: "Trên 9 ha đất đỏ ở triền núi Blah Yằng, trái trên cùng một cành thường chín vào những lúc khác nhau. Đến mùa, người hái trở lại từng cây nhiều lượt, lựa trái đỏ và để trái xanh lại cho lần sau. Những rổ cà phê chín theo chân các cô về giàn phơi.",
      en: "On the nine hectares of red soil at Blah Yang, cherries on the same branch ripen at different times. The pickers return to each tree in several passes, filling their baskets with red cherries and leaving the green ones to ripen.",
    },
    {
      vi: "Chị Trần Thị Lệ Bích rời phố về Di Linh nối nghề của ba. Từ những mẻ rang tay ngày trước, nay gia đình có xưởng rang bằng khí nóng ngay tại vườn. Tháng 12 năm 2024, Công ty TNHH 6 Thọ Coffee ra đời để đưa cà phê từ xưởng đến từng gia đình và quán.",
      en: "Tran Thi Le Bich left the city to join her father in Di Linh. The family has gone from roasting by hand to working with a hot-air roaster on the farm. In December 2024 they founded 6 Tho Coffee Co., Ltd. to supply households and cafés directly.",
    },
    {
      vi: "Với Gu Nguyên Bản, nhà vẫn phơi nguyên trái như cách chú Sáu quen làm. Ở những lô khác, thế hệ sau thử giữ lại một phần lớp thịt quả khi phơi theo cách Honey hoặc ủ trái trong bồn kín. Muốn biết những mẻ ủ ấy có vị gì, bạn có thể thử một ly Cold Brew Hoa Đất.",
      en: "For Gu Nguyen Ban, the family still dries the whole cherry as Sau Tho has done for years. For other lots, the next generation leaves some mucilage on the beans for honey processing or ferments cherries in sealed tanks. Hoa Dat Cold Brew is one way to taste their anaerobically fermented coffee.",
    },
  ],
  wholesale: {
    vi: "Quán thường pha phin hay pha máy? Cho nhà 6 Thọ biết món khách hay gọi và lượng hạt dùng mỗi tháng để chọn mẫu rang thử phù hợp.",
    en: "Phin or espresso? Tell us what your customers order and how much coffee you use each month so we can suggest samples for your café.",
  },
};

export const CERTIFICATE_NOTE = {
  vi: "OCOP 3 sao cấp cho Cà phê Nguyên chất rang mộc 6 Thọ của Hộ kinh doanh Trần Văn Thọ theo QĐ 02/QĐ-UBND ngày 02/01/2024, hiệu lực 36 tháng. Giấy ATTP 09/2023/NNPTNT-DILINH đã hết hạn ngày 30/10/2026. Hồ sơ gia hạn theo Công ty TNHH 6 Thọ Coffee đang được xử lý.",
  en: "The 3-star OCOP award for 6 Tho Pure Roasted Coffee was issued to Tran Van Tho Household Business on 2 Jan 2024 under Decision 02/QĐ-UBND for 36 months. Food safety certificate 09/2023/NNPTNT-DILINH expired on 30 Oct 2026. Renewal under 6 Tho Coffee Co., Ltd. is in progress.",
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
    value: "2",
    suffix: { vi: " thế hệ", en: " generations" },
    label: { vi: "Cùng làm cà phê", en: "Working together" },
    note: {
      vi: "Chú Sáu Thọ và các con cùng chăm vườn, sơ chế và rang hạt",
      en: "Sau Tho and his children grow, process and roast coffee together",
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
      vi: "Bạn có thể xem nguồn hạt của từng gu, hồ sơ sản phẩm và tình trạng giấy tờ của xưởng ngay trên trang này.",
      en: "Check the origin of each coffee, the product records and the status of our mill’s documentation here.",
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
    image: "/images/real/farm-drying.webp",
    imageAlt: {
      vi: "Khu vườn cà phê 9 ha và giàn phơi thực tế tại nông trại 6 Thọ Coffee Di Linh",
      en: "6 Tho Coffee's 9-hectare farm and raised drying beds in Di Linh",
    },
  },
  {
    num: "02",
    tag: { vi: "Tuyển chọn tại cành", en: "Selective Harvest" },
    title: { vi: "Hái trái chín qua nhiều lượt", en: "Picking ripe cherries in several passes" },
    body: {
      vi: "Không tuốt đại trà khi trái còn xanh. Từng lượt hái đều chọn lọc trái chín đỏ mọng để hạt đạt hàm lượng đường tự nhiên cao, loại bỏ vị chát xanh ngay từ đầu vào.",
      en: "No strip-picking unripe green fruit. Every picking pass targets peak-ripe red cherries so each lot develops clean natural sweetness at the source.",
    },
    spec: {
      vi: "Hái chọn từng đợt · Độ chín >95% (98% cho dòng Culi Blah Yằng)",
      en: "Multi-pass picking · >95% ripe (98% for Culi Blah Yang lot)",
    },
    image: "/images/real/hero-cherries-800.webp",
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
    title: { vi: "Phơi trên giàn cao, nhặt hạt lỗi bằng tay", en: "Sun-dried on raised beds and hand-sorted" },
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
    title: { vi: "Rang mộc theo đơn mỗi ngày", en: "Freshly roasted to order each day" },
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
    title: { vi: "Đóng gói theo cách bạn pha", en: "Packed for your brewing method" },
    body: {
      vi: "Đóng túi zip có van một chiều và hộp Cold Brew 10 túi lọc, kèm bảng hướng dẫn cỡ xay và món quà nhỏ từ vườn Di Linh như Tiêu Mẹ Trồng hay Mật ong hoa cà phê — mang nguyên vẹn sự tử tế từ nông trại tới ly cà phê của bạn.",
      en: "Sealed in one-way valve pouches and 10-pack Cold Brew boxes with grind guides and authentic farm gifts — bringing Di Linh warmth directly to your cup.",
    },
    spec: {
      vi: "Túi zip van một chiều · Nguyên hạt hoặc xay theo dụng cụ pha",
      en: "One-way valve bag · Whole beans or ground for your brewer",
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
  shortLabel: LocalizedText;
  imageAlt: LocalizedText;
  imageWidth: number;
  imageHeight: number;
  imagePosition?: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  origin: LocalizedText;
  variety: LocalizedText;
  ripeness: LocalizedText;
  process: LocalizedText;
  notes: LocalizedText;
  productSlugs: string[];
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
    shortLabel: { vi: "Robusta Natural", en: "Natural Robusta" },
    imageAlt: { vi: "Trái cà phê đã phơi khô trên giàn ở Di Linh", en: "Whole dried cherries on the raised beds in Di Linh" },
    imageWidth: 1200,
    imageHeight: 800,
    title: { vi: "Phơi nguyên trái ở Blah Yằng", en: "Whole cherries dried at Blah Yang" },
    subtitle: {
      vi: "Chú Sáu giữ nguyên lớp vỏ khi phơi. Trái cà phê được trải trên giàn cao, đảo đều mỗi ngày rồi mới tách lấy nhân để rang Gu Nguyên Bản.",
      en: "Sau Tho leaves the skin on each cherry. The family turns the fruit daily on raised beds, then hulls the dried cherries before roasting Gu Nguyen Ban.",
    },
    origin: { vi: "Gia Hiệp (Tam Bố cũ), Di Linh, Lâm Đồng", en: "Gia Hiep (formerly Tam Bo), Di Linh, Lam Dong" },
    variety: { vi: "100% Robusta Núi Blah Yằng Di Linh", en: "100% Blah Yang Di Linh Robusta" },
    ripeness: { vi: "Chín đỏ >95%, hái tay", en: ">95% ripe red cherry, hand-picked" },
    process: { vi: "Phơi nắng tự nhiên nguyên trái (Natural)", en: "Whole-cherry Natural sun-dried" },
    notes: { vi: "Chocolate đen, trà đen, caramel tự nhiên, đậm đà không chua, hậu ngọt sâu", en: "Dark chocolate, black tea, natural caramel, rich body, sweet clean finish" },
    productSlugs: ["gu-nguyen-ban"],
    sensory: { body: 5, acidity: 1, aroma: 4, caffeine: 5 },
    image: "/images/real/process-natural.webp",
  },
  {
    id: "robusta-culi",
    code: "DL-02",
    shortLabel: { vi: "Robusta và Culi", en: "Robusta & Peaberry" },
    imageAlt: { vi: "Gu Phê Mạnh bên ly cà phê sữa đá", en: "Gu Phe Manh with iced milk coffee" },
    imageWidth: 635,
    imageHeight: 900,
    imagePosition: "50% 65%",
    title: { vi: "Culi cho ly phin đậm vị", en: "Peaberry for a bolder phin" },
    subtitle: {
      vi: "80% Robusta núi Blah Yằng phối cùng 20% hạt Culi chín 98% phơi giàn, cho vị đậm kéo dài khi pha cùng sữa.",
      en: "80% Blah Yang Robusta with 20% raised-bed Peaberry picked at 98% ripeness for a bold cup that holds up to milk.",
    },
    origin: { vi: "Nông trại 6 Thọ · Blah Yằng, Di Linh", en: "6 Tho Farm · Blah Yang, Di Linh" },
    variety: { vi: "80% Robusta Blah Yằng · 20% Culi", en: "80% Blah Yang Robusta · 20% Peaberry" },
    ripeness: { vi: "Chín mọng 98%", en: "98% peak ripeness" },
    process: { vi: "Natural phơi giàn thoáng gió", en: "Raised-bed Natural drying" },
    notes: { vi: "Chocolate, caramel, trà đen, khói nhẹ, hậu ngọt sâu, không chua", en: "Chocolate, caramel, black tea, light smoke, zero sourness" },
    productSlugs: ["gu-phe-manh"],
    sensory: { body: 5, acidity: 1, aroma: 4, caffeine: 5 },
    image: "/images/real/prod-phe-manh-garden.webp",
  },
  {
    id: "anaerobic",
    code: "DL-03",
    shortLabel: { vi: "Lên men yếm khí", en: "Anaerobic" },
    imageAlt: { vi: "Kiểm tra một mẻ cà phê tại xưởng sơ chế 6 Thọ", en: "Checking a batch of coffee at the 6 Tho mill" },
    imageWidth: 1000,
    imageHeight: 791,
    title: { vi: "Robusta và Liberica Di Linh", en: "Robusta and Liberica from Di Linh" },
    subtitle: {
      vi: "Thế hệ thứ hai của nhà 6 Thọ thử ủ trái chín trong bồn kín. Bạn có thể nếm hương trái cây của những mẻ này trong hai dòng Cold Brew Hoa Đất và Hương Rừng.",
      en: "The second generation ferments ripe cherries in sealed tanks. Taste the fruit notes of these lots in Hoa Dat and Huong Rung cold brews.",
    },
    origin: { vi: "Xưởng sơ chế 6 Thọ · Di Linh, Lâm Đồng", en: "6 Tho Mill · Di Linh, Lam Dong" },
    variety: { vi: "Fine Robusta Anaerobic & Liberica Anaerobic Di Linh", en: "Di Linh Anaerobic Fine Robusta & Liberica" },
    ripeness: { vi: "Chín đỏ đồng đều >95%", en: ">95% uniform ripe cherry" },
    process: { vi: "Lên men yếm khí (Anaerobic) & Trái cây tự nhiên", en: "Anaerobic & Natural Fruit Fermentation" },
    notes: { vi: "Trái cây chín lên men, chocolate đen, mềm mượt, hậu ngọt kéo dài", en: "Ripe fermented fruit, dark chocolate, silky body, lingering sweetness" },
    productSlugs: ["cold-brew-hoa-dat", "cold-brew-huong-rung"],
    sensory: { body: 4, acidity: 3, aroma: 5, caffeine: 4 },
    image: "/images/real/process-ferment.webp",
  },
  {
    id: "arabica-caudat",
    code: "LD-04",
    shortLabel: { vi: "Arabica Honey", en: "Honey Arabica" },
    imageAlt: { vi: "Gu Hoàn Hảo từ hạt Arabica Cầu Đất", en: "Gu Hoan Hao made with Arabica from Cau Dat" },
    imageWidth: 600,
    imageHeight: 900,
    imagePosition: "50% 87%",
    title: { vi: "Hạt Arabica từ Cầu Đất", en: "Arabica from Cau Dat" },
    subtitle: {
      vi: "Nguồn hạt liên kết chọn lọc từ vùng cao Cầu Đất – Xuân Trường, mang vị chua thanh tinh tế cho Gu Hoàn Hảo và nét cân bằng mượt mà của Gu Sành Điệu.",
      en: "High-altitude partner harvest from Cau Dat – Xuan Truong, crafting the refined clarity of Gu Hoan Hao and smooth balance of Gu Sanh Dieu.",
    },
    origin: { vi: "Cầu Đất – Xuân Trường, Lâm Đồng", en: "Cau Dat – Xuan Truong, Lam Dong" },
    variety: { vi: "100% Arabica Cầu Đất", en: "100% Cau Dat Arabica" },
    ripeness: { vi: "Hái chín tuyển chọn", en: "Selective ripe harvest" },
    process: { vi: "Sơ chế mật ong (Honey Process)", en: "Honey Process" },
    notes: { vi: "Trái cây, hoa rừng, gỗ ấm, mật ong, trà trắng, hậu ngọt tinh tế", en: "Fruit, wild blossom, warm wood, honey, white tea, delicate sweetness" },
    productSlugs: ["gu-hoan-hao", "gu-sanh-dieu", "cold-brew-huong-rung"],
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
    shortLabel: { vi: "Rang mộc", en: "Roasting" },
    title: { vi: "Rang bằng khí nóng theo đơn", en: "Hot-air roasting to order" },
    description: {
      vi: "Mỗi ngày, xưởng rang theo đơn bằng máy Hot Air hồi khí. Bạn có thể chọn nguyên hạt hoặc một trong bốn cỡ xay, từ thô để ủ lạnh đến rất mịn để pha máy. Cà phê được đóng trong túi zip có van một chiều.",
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
    shortLabel: { vi: "Cold Brew", en: "Cold brew" },
    title: { vi: "Ủ lạnh với Hoa Đất và Hương Rừng", en: "Hoa Dat and Huong Rung cold brew" },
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
    shortLabel: { vi: "Phin giấy", en: "Drip bags" },
    title: { vi: "Phin giấy và gói Gu Trải Nghiệm", en: "Drip bags and sample packs" },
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
    shortLabel: { vi: "Lô nhỏ", en: "Micro-lots" },
    title: { vi: "Lô cà phê theo mùa từ vườn nhà", en: "Seasonal lots from our farm" },
    description: {
      vi: "Chủ động toàn bộ quy trình sau thu hoạch ngay tại xưởng Di Linh: chế biến khô Natural, phơi giàn cao, sơ chế Honey, lên men yếm khí và lên men trái cây — cho phép đối tác roastery kiểm mẫu trực tiếp theo mùa vụ.",
      en: "Full post-harvest ownership at our Di Linh mill: Natural, elevated raised-bed drying, Honey, Anaerobic, and fruit fermentation — open to seasonal sample evaluation by partner roasteries.",
    },
    specs: [
      { vi: "Truy xuất 1 nông trại tại Gia Hiệp (Tam Bố cũ), Di Linh", en: "Single-farm provenance in Gia Hiep (formerly Tam Bo), Di Linh" },
      { vi: "Hỗ trợ gửi mẫu thử nhân xanh/rang mẫu trước khi chốt sản lượng", en: "Green or sample-roasted lots dispatched prior to commitment" },
    ],
    image: "/images/real/farm-drying.webp",
  },
  {
    num: "05",
    shortLabel: { vi: "Sỉ và quà tặng", en: "Wholesale & gifts" },
    title: { vi: "Cà phê cho quán, đại lý và khách sạn", en: "Coffee for cafés, retailers and hotels" },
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
      vi: "Canh tác hướng hữu cơ trên 9 ha đất đỏ bazan, tưới nước suối tự nhiên.",
      en: "Organic-oriented care across 9 ha of basalt soil with natural spring irrigation.",
    },
  },
  {
    num: "02",
    title: { vi: "Tỷ lệ trái chín trên 95%", en: "More than 95% ripe cherries" },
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
      vi: "Xem bên dưới để đối chiếu bản chụp giấy tờ, chủ thể được cấp và thời hạn ghi trên từng hồ sơ.",
      en: "See the original records below for the holder, issue date and validity of each document.",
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
    image: "/images/real/cert-ocop.webp",
  },
  {
    id: "attp",
    code: "09/2023/NNPTNT-DILINH",
    title: { vi: "Cơ sở đủ điều kiện An toàn Thực phẩm", en: "Food Safety Compliance Certificate" },
    issuer: { vi: "Phòng Nông nghiệp & PTNT Huyện Di Linh", en: "Di Linh Dept. of Agriculture & Rural Development" },
    date: {
      vi: "Cấp 30/10/2023 · Đã hết hạn 30/10/2026, đang gia hạn theo Công ty TNHH 6 Thọ Coffee",
      en: "Issued 30 Oct 2023 · Expired 30 Oct 2026, renewal under 6 Tho Coffee Co., Ltd. in progress",
    },
    detail: {
      vi: "Giấy cấp cho cơ sở Cà phê Sáu Thọ của ông Trần Văn Thọ tại 230 Hiệp Thành 2, phạm vi rang xay cà phê.",
      en: "Issued to Tran Van Tho’s Sau Tho Coffee facility at 230 Hiep Thanh 2 for roasting and grinding coffee.",
    },
    image: "/images/real/cert-attp.webp",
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
    name: { vi: "Chú Sáu Thọ", en: "Sau Tho" },
    role: { vi: "Người trồng những gốc cà phê đầu tiên.", en: "Founder and coffee grower." },
    generation: { vi: "Thế hệ thứ nhất · Trần Văn Thọ", en: "First generation · Tran Van Tho" },
    bio: {
      vi: "Chú Thọ gắn bó với vườn cà phê trên triền núi Blah Yằng hơn 30 năm. Từ những mẻ rang tay đầu tiên, chú đã chọn rang mộc để giữ vị đậm và hậu ngọt của hạt Robusta. Cách bà con gọi chú, Sáu Thọ, cũng thành tên cà phê của gia đình.",
      en: "Tran Van Tho has tended the Blah Yang farm for over 30 years. From his earliest hand-roasted batches, he has roasted without additives to let the full body and sweet finish of Robusta come through. His neighbours call him Sau Tho, the name the family chose for its coffee.",
    },
    image: "/images/real/team-sau-tho.webp?v=3",
    objectPosition: "object-[57%_18%]",
    initials: "ST",
  },
  {
    id: "le-bich",
    name: { vi: "Chị Trần Thị Lệ Bích", en: "Tran Thi Le Bich" },
    role: { vi: "Điều hành 6 Thọ và làm việc với các quán.", en: "Managing director and café partnerships." },
    generation: { vi: "Thế hệ thứ hai · Điều hành", en: "Second generation · Management" },
    bio: {
      vi: "Chị Bích là con gái chú Sáu Thọ. Sau khi rời phố về Di Linh, chị cùng gia đình đưa cà phê từ xưởng rang đến khách uống tại nhà và các quán. Chị trực tiếp giới thiệu từng gu cà phê tại các buổi nếm thử và kết nối đối tác cho 6 Thọ.",
      en: "Sau Tho’s daughter Bich returned from the city to Di Linh. She runs 6 Tho Coffee, bringing the family’s roasts to homes and cafés, leading tastings and working with partners.",
    },
    image: "/images/real/team-le-bich.webp?v=2",
    objectPosition: "object-[65%_13%]",
    initials: "LB",
  },
  {
    id: "em-trai",
    name: { vi: "Phụ trách nông trại và sơ chế", en: "Farm and processing lead" },
    role: { vi: "Theo dõi giàn phơi và các mẻ lên men.", en: "Oversees drying and fermentation." },
    generation: { vi: "Thế hệ thứ hai · Nông trại", en: "Second generation · Farm" },
    bio: {
      vi: "Ở vườn, công việc bắt đầu từ việc theo dõi độ chín của trái và chuẩn bị giàn phơi. Về xưởng, từng lô được theo dõi riêng, từ cà phê phơi nguyên trái đến những mẻ sơ chế Honey và lên men yếm khí dùng cho các dòng cà phê của nhà.",
      en: "Work begins with checking cherry ripeness and preparing the drying beds. At the mill, each lot is followed separately, from whole cherries left to dry in the sun to honey-processed and anaerobically fermented batches.",
    },
    image: "/images/real/team-em-trai.webp?v=2",
    objectPosition: "object-top",
    initials: "G2",
  },
  {
    id: "sorting-team",
    name: { vi: "Các cô tuyển hạt", en: "The Di Linh sorting team" },
    role: { vi: "Lựa trái chín và nhặt hạt lỗi bằng tay.", en: "Select ripe cherries and sort beans by hand." },
    generation: { vi: "Đội tuyển hạt · Di Linh", en: "Hand sorting · Di Linh" },
    bio: {
      vi: "Mỗi mùa hái, các cô ở Di Linh cùng gia đình chọn từng trái chín đỏ. Trước khi rang lại có một lượt lựa khác. Lúc này trên bàn là hạt nhân xanh, các cô nhặt riêng những hạt sâu, hạt đen và hạt vỡ.",
      en: "Every harvest, the women of Di Linh help the family select ripe red cherries. Before roasting, they sort the green beans a second time, picking out broken, blackened and insect-damaged beans by hand.",
    },
    image: "/images/real/team-women-sorting.webp?v=2",
    objectPosition: "object-center",
    initials: "DL",
  },
];

export interface EventPhoto {
  image: string;
  imagePosition?: string;
  caption: LocalizedText;
  tag: LocalizedText;
}

export const EVENT_GALLERY: EventPhoto[] = [
  {
    image: "/images/real/event-leaders.webp",
    caption: {
      vi: "Lãnh đạo & đoàn khách tham quan đánh giá trực tiếp sản phẩm 6 Thọ Coffee",
      en: "Provincial leaders reviewing 6 Tho Coffee products on-site",
    },
    tag: { vi: "Xúc tiến Lâm Đồng", en: "Lam Dong Showcase" },
  },
  {
    image: "/images/real/event-indonesia.webp",
    caption: {
      vi: "Giao lưu kết nối hợp tác nông sản giữa tỉnh Lâm Đồng và đoàn đối tác Indonesia",
      en: "Lam Dong – Indonesia tourism & trade partnership exchange",
    },
    tag: { vi: "Quốc tế · 2026", en: "International · 2026" },
  },
  {
    image: "/images/real/event-entrepreneur.webp",
    imagePosition: "50% 78%",
    caption: {
      vi: "Gặp mặt & tôn vinh doanh nghiệp nhân Ngày Doanh nhân Việt Nam 13/10/2026",
      en: "Recognized at Lam Dong Entrepreneur Day (Oct 13, 2026)",
    },
    tag: { vi: "Tỉnh Lâm Đồng", en: "Lam Dong Province" },
  },
  {
    image: "/images/real/event-lamdong-expo.webp?v=2",
    imagePosition: "50% 57%",
    caption: {
      vi: "Triển lãm, kết nối sản phẩm đặc trưng tỉnh Lâm Đồng (21/08/2026)",
      en: "Lam Dong Signature Products Exhibition (Aug 21, 2026)",
    },
    tag: { vi: "Triển lãm · 08/2026", en: "Expo · Aug 2026" },
  },
  {
    image: "/images/real/event-trade-rep.webp",
    caption: {
      vi: "Bàn trưng bày của Công ty TNHH 6 Thọ Coffee tại diễn đàn kết nối thương mại",
      en: "6 Tho Coffee Company Limited display table at trade forum",
    },
    tag: { vi: "B2B & Đối tác", en: "B2B Trade" },
  },
  {
    image: "/images/real/event-tasting.webp",
    caption: {
      vi: "Chị Trần Thị Lệ Bích trực tiếp chia sẻ câu chuyện hạt Di Linh cùng khách trải nghiệm",
      en: "Managing Director Tran Thi Le Bich hosting on-site tastings",
    },
    tag: { vi: "Trải nghiệm vị nhà", en: "Live Tasting" },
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
    title: { vi: "Giấy ATTP cấp tháng 10/2023 đã hết hạn 30/10/2026, đang gia hạn theo công ty", en: "Food safety certificate issued Oct 2023, expired 30 Oct 2026, renewal under the company in progress" },
    place: { vi: "Huyện Di Linh, Lâm Đồng", en: "Di Linh, Lam Dong" },
  },
  {
    year: "01/2024",
    title: { vi: "Cà phê rang mộc của Hộ kinh doanh Trần Văn Thọ đạt OCOP 3 sao (QĐ 02/QĐ-UBND)", en: "Awarded Official OCOP 3-Star Certification (Decision 02)" },
    place: { vi: "UBND Huyện Di Linh", en: "Di Linh District Committee" },
  },
  {
    year: "12/2024",
    title: { vi: "Thành lập Công ty TNHH 6 Thọ Coffee (MST 5801526869) tại Lâm Đồng", en: "Incorporated 6 Tho Coffee Co., Ltd. (Tax ID 5801526869)" },
    place: { vi: "Lâm Đồng", en: "Lam Dong" },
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

// Keep the shop and item IDs from the listing, without preselecting a pack or grind.
function shopeeProduct(itemId: `${bigint}`, slug: string) {
  return `https://shopee.vn/${encodeURIComponent(slug)}-i.573276615.${itemId}` as const;
}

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
  imagePosition?: string;
  shopeeUrl: ReturnType<typeof shopeeProduct> | null;
}

export const PORTFOLIO_LOTS: PortfolioLot[] = [
  {
    id: "gu-nguyen-ban",
    shopeeUrl: shopeeProduct("12046686445", "-GU-NGUYÊN-BẢN-PHIN-NGON-Cà-Phê-Robusta-Natural-Trái-Chín-Đậm-Đà-Hậu-Ngọt-Không-Chua-6-THỌ-COFFEE"),
    code: "ST-01",
    category: "roasted",
    badge: { vi: "OCOP 3★ · 2024", en: "OCOP 3★ · 2024" },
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
    packSizes: { vi: "250 g · 500 g · 1 kg (nguyên hạt hoặc xay sẵn)", en: "250g · 500g · 1kg (Whole / Calibrated grind)" },
    priceRef: { vi: "Xem giá theo trọng lượng và cỡ xay trên Shopee", en: "See Shopee for prices by weight and grind" },
    sensory: { bitterness: 4, acidity: 1, aroma: 4, caffeine: 5 },
    brewTip: {
      vi: "Cho 25 g cà phê xay phin vào phin đã tráng nóng. Rót 25–30 ml nước ở 92–95°C, ủ 45 giây rồi châm thêm 50–55 ml. Đậy nắp và để cà phê nhỏ giọt trong khoảng 4–5 phút.",
      en: "Add 25 g of phin-ground coffee to a preheated phin. Pour 25–30 ml of water at 92–95°C, wait 45 seconds and add another 50–55 ml. Cover and let it drip for about 4–5 minutes.",
    },
    image: "/images/real/gu-nguyen-ban.webp",
    imagePosition: "50% 41%",
  },
  {
    id: "gu-sanh-dieu",
    shopeeUrl: shopeeProduct("24574043252", "Cà-Phê-Nguyên-Chất-Rang-Mộc-DI-LINH-BLEND-Robusta-Arabica-Cầu-Đất-–-Đắng-Dịu-Thơm-Hậu-Ngọt-OCOP-6-Thọ-Coffee"),
    code: "ST-02",
    category: "roasted",
    badge: { vi: "Phối 70/30", en: "70/30 blend" },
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
    packSizes: { vi: "250 g · 500 g · 1 kg (nguyên hạt hoặc xay sẵn)", en: "250g · 500g · 1kg (Whole / Calibrated grind)" },
    priceRef: { vi: "Xem giá theo trọng lượng trên Shopee / Báo giá sỉ", en: "See pack prices on Shopee / Wholesale inquiry" },
    sensory: { bitterness: 3, acidity: 3, aroma: 5, caffeine: 4 },
    brewTip: {
      vi: "Cân bằng, êm mượt, ít đắng, chua nhẹ hậu ngọt — dòng dễ uống nhất cho cả gia đình lẫn menu quán pha phin & máy.",
      en: "Smooth, balanced, gentle acidity and lingering sweetness — our most versatile line for home and cafe menus.",
    },
    image: "/images/real/prod-sanh-dieu.webp",
    imagePosition: "50% 68%",
  },
  {
    id: "gu-phe-manh",
    shopeeUrl: shopeeProduct("24921955372", "-GU-MẠNH-Cà-Phê-Nguyên-Chất-Robusta-Culi-82-BlahYằng-–-Chín98-Phơi-Giàn-–-Gu-Siêu-Đậm-–-6ThọCoffee"),
    code: "ST-03",
    category: "roasted",
    badge: { vi: "Phối 80/20", en: "80/20 blend" },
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
      vi: "Vị cà phê vẫn đậm khi thêm sữa hoặc kem muối. Bạn cũng có thể thử một ly phin đen đá để cảm nhận hậu vị.",
      en: "The bold roast stands up to milk or salted cream. Try it over ice to taste the finish on its own.",
    },
    image: "/images/real/prod-phe-manh-garden.webp",
    imagePosition: "50% 66%",
  },
  {
    id: "gu-hoan-hao",
    shopeeUrl: shopeeProduct("25921951082", "-GU-HOÀN-HẢO-Cà-phê-Arabica-Cầu-Đất-Xuân-Trường-hương-trái-cây-thảo-mộc-cam-gỗ-thông-canh-tác-hữu-cơ-6-Thọ-Coffee"),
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
    imagePosition: "50% 79%",
  },
  {
    id: "cold-brew-hoa-dat",
    shopeeUrl: shopeeProduct("26356135165", "Cà-Phê-Ủ-Lạnh-Cold-Brew-Hoa-Đất-Túi-Lọc-6-Thọ-–-Blend-Robusta-Anaerobic-Arabica-Cầu-Đất-Liberica-Đặc-sản"),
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
    shopeeUrl: shopeeProduct("28756129794", "Cà-phê-Ủ-Lạnh-Cold-Brew-6-Thọ-Coffee-Hương-Rừng-Arabica-Cầu-Đất-Hộp-10Túi-x-20g"),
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
    shopeeUrl: shopeeProduct("24173369770", "-GU-CÁ-TÍNH-Cà-phê-Thủ-Công-500g-Blend-Robusta-Arabica-Culi-Moka-Liberica-theo-gu-riêng-6-Thọ-Coffee-OCOP-3-SAO"),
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
    imagePosition: "50% 79%",
  },
  {
    id: "micro-lot-farm",
    shopeeUrl: null,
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
    image: "/images/real/hero-cherries-800.webp",
  },
];

/* =========================================================================
   Verified Technical Guides & B2B Matrix (from official 6 Thọ Coffee files)
   ========================================================================= */

export interface BlendSegmentSpec {
  bean: "robusta" | "arabica" | "culi" | "liberica";
  pct: number;
  label: LocalizedText;
}

export interface WholesaleLine {
  code: string;
  name: LocalizedText;
  composition: LocalizedText;
  segments: BlendSegmentSpec[];
  profile: LocalizedText;
  brew: LocalizedText;
  format: LocalizedText;
}

export const WHOLESALE_MATRIX: WholesaleLine[] = [
  {
    code: "ST-01",
    name: { vi: "Gu Nguyên Bản (OCOP 3★ · 2024)", en: "Gu Nguyen Ban (OCOP 3★ · 2024)" },
    composition: { vi: "100% Robusta Núi Blah Yằng", en: "100% Blah Yang Robusta" },
    segments: [{ bean: "robusta", pct: 100, label: { vi: "Robusta Blah Yằng", en: "Blah Yang Robusta" } }],
    profile: { vi: "Đậm đà, hậu ngọt, không chua · Chocolate đen, caramel", en: "Rich body, sweet finish, zero sourness · Dark chocolate, caramel" },
    brew: { vi: "Phin · Espresso · Đen / Sữa", en: "Phin · Espresso · Milk Coffee" },
    format: { vi: "250g · 500g · 1kg", en: "250g · 500g · 1kg" },
  },
  {
    code: "ST-02",
    name: { vi: "Gu Sành Điệu", en: "Gu Sanh Dieu" },
    composition: { vi: "70% Robusta Blah Yằng · 30% Arabica Cầu Đất", en: "70% Blah Yang Robusta · 30% Cau Dat Arabica" },
    segments: [
      { bean: "robusta", pct: 70, label: { vi: "Robusta", en: "Robusta" } },
      { bean: "arabica", pct: 30, label: { vi: "Arabica Cầu Đất", en: "Cau Dat Arabica" } },
    ],
    profile: { vi: "Cân bằng, êm mượt, chua nhẹ · Hoa trắng, trái cây", en: "Balanced, smooth, mild acidity · White floral, fruit" },
    brew: { vi: "Đen / Sữa · Cold Brew · Pour-over", en: "Black / Milk · Cold Brew · Pour-over" },
    format: { vi: "250g · 500g · 1kg", en: "250g · 500g · 1kg" },
  },
  {
    code: "ST-03",
    name: { vi: "Gu Phê Mạnh", en: "Gu Phe Manh" },
    composition: { vi: "80% Robusta Blah Yằng · 20% Culi", en: "80% Blah Yang Robusta · 20% Peaberry" },
    segments: [
      { bean: "robusta", pct: 80, label: { vi: "Robusta", en: "Robusta" } },
      { bean: "culi", pct: 20, label: { vi: "Culi chín 98%", en: "98%-Ripe Peaberry" } },
    ],
    profile: { vi: "Đậm, ít chua · Sô-cô-la, khói nhẹ", en: "Bold, low acidity · Chocolate, light smoke" },
    brew: { vi: "Đen / Sữa · Cà phê muối", en: "Strong Black / Milk · Salted Coffee" },
    format: { vi: "500g · 1kg", en: "500g · 1kg" },
  },
  {
    code: "ST-04",
    name: { vi: "Gu Hoàn Hảo", en: "Gu Hoan Hao" },
    composition: { vi: "100% Arabica Cầu Đất (Honey)", en: "100% Cau Dat Arabica (Honey)" },
    segments: [{ bean: "arabica", pct: 100, label: { vi: "Arabica Cầu Đất Honey", en: "Cau Dat Honey Arabica" } }],
    profile: { vi: "Thơm, chua thanh, tinh tế · Hoa rừng, mật ong, trà trắng", en: "Aromatic, bright acidity · Wild blossom, honey, white tea" },
    brew: { vi: "Pour-over · Drip · Cold Brew · Moka", en: "Pour-over · Drip · Cold Brew · Moka" },
    format: { vi: "250g · 500g", en: "250g · 500g" },
  },
  {
    code: "ST-05",
    name: { vi: "Cold Brew Hoa Đất", en: "Hoa Dat Cold Brew" },
    composition: { vi: "60% Robusta Anaerobic · 20% Liberica Anaerobic · 20% Arabica", en: "60% Anaerobic Robusta · 20% Anaerobic Liberica · 20% Arabica" },
    segments: [
      { bean: "robusta", pct: 60, label: { vi: "Robusta Anaerobic", en: "Anaerobic Robusta" } },
      { bean: "liberica", pct: 20, label: { vi: "Liberica", en: "Liberica" } },
      { bean: "arabica", pct: 20, label: { vi: "Arabica", en: "Arabica" } },
    ],
    profile: { vi: "Đậm đà, thơm trái cây lên men, êm mượt ít acid", en: "Rich body, ripe fermented fruit notes, silky low-acid" },
    brew: { vi: "Ủ lạnh 10–12h (1:10) · Mix dừa / sữa", en: "10–12h cold steep (1:10) · Coconut / Milk" },
    format: { vi: "Hộp 10 túi × 20g", en: "Box 10 × 20g packs" },
  },
  {
    code: "ST-06",
    name: { vi: "Cold Brew Hương Rừng", en: "Huong Rung Cold Brew" },
    composition: { vi: "80% Arabica Cầu Đất · 20% Liberica Anaerobic", en: "80% Cau Dat Arabica · 20% Anaerobic Liberica" },
    segments: [
      { bean: "arabica", pct: 80, label: { vi: "Arabica Cầu Đất", en: "Cau Dat Arabica" } },
      { bean: "liberica", pct: 20, label: { vi: "Liberica Anaerobic", en: "Anaerobic Liberica" } },
    ],
    profile: { vi: "Chua nhẹ thanh mát · Hương hoa rừng & trái cây chín", en: "Refreshing bright acidity · Wild floral & orchard fruit" },
    brew: { vi: "Ủ lạnh 10–12h · Mix cam / vải", en: "10–12h cold steep · Orange / Lychee" },
    format: { vi: "Hộp 10 túi × 20g", en: "Box 10 × 20g packs" },
  },
];

export interface GrindLevel {
  step: string;
  name: LocalizedText;
  texture: LocalizedText;
  methods: LocalizedText;
  note: LocalizedText;
}

export const GRIND_LEVELS: GrindLevel[] = [
  {
    step: "01",
    name: { vi: "Nguyên hạt", en: "Whole Bean" },
    texture: { vi: "Hạt nguyên vẹn · Giữ hương lâu nhất", en: "Whole bean · Peak aroma retention" },
    methods: { vi: "Tự xay tại nhà · Quán có máy xay", en: "Home grinder · Cafe grinder" },
    note: { vi: "Xay ngay trước khi pha để trọn vị tươi.", en: "Grind right before brewing for peak freshness." },
  },
  {
    step: "02",
    name: { vi: "Xay thô (Coarse)", en: "Coarse" },
    texture: { vi: "Cỡ hạt muối hột", en: "Coarse sea salt size" },
    methods: { vi: "Cold Brew · French Press", en: "Cold Brew · French Press" },
    note: { vi: "Chiết xuất chậm, trong sạch, không cặn đục.", en: "Slow clean steep with zero muddy sediment." },
  },
  {
    step: "03",
    name: { vi: "Xay vừa (Medium)", en: "Medium" },
    texture: { vi: "Cỡ đường cát", en: "Granulated sugar size" },
    methods: { vi: "Pour Over (V60) · Drip", en: "Pour Over (V60) · Drip" },
    note: { vi: "Tốc độ chảy cân bằng, nổi hương hoa trái.", en: "Balanced filter flow highlighting floral clarity." },
  },
  {
    step: "04",
    name: { vi: "Xay mịn (Fine)", en: "Fine" },
    texture: { vi: "Cỡ bột mì mịn vừa", en: "Fine flour-sand size" },
    methods: { vi: "Pha Phin · AeroPress", en: "Vietnamese Phin · AeroPress" },
    note: { vi: "Nhỏ giọt đều 1–2 giọt/giây, không nghẹt phin.", en: "Steady phin drip without choking." },
  },
  {
    step: "05",
    name: { vi: "Rất mịn (Extra Fine)", en: "Extra Fine" },
    texture: { vi: "Cỡ bột phấn mịn", en: "Powdery fine texture" },
    methods: { vi: "Espresso · Moka Pot", en: "Espresso · Moka Pot" },
    note: { vi: "Chuẩn áp suất máy pha, lớp crema mịn dày.", en: "High-pressure extraction & velvety crema." },
  },
];

export interface PurityRow {
  criterion: LocalizedText;
  pure: LocalizedText;
  adulterated: LocalizedText;
}

export const PURITY_COMPARISON: PurityRow[] = [
  {
    criterion: { vi: "Màu sắc", en: "Color" },
    pure: { vi: "Nâu cánh gián trong trẻo; cho đá lên màu hổ phách sáng", en: "Clear chestnut brown; bright amber over ice" },
    adulterated: { vi: "Đen đục, đặc quánh bất thường dù pha loãng", en: "Opaque ink-black even when diluted" },
  },
  {
    criterion: { vi: "Độ sánh & Bọt", en: "Viscosity & Crema" },
    pure: { vi: "Loãng nhẹ tự nhiên, bọt mịn tan nhanh không bám thành ly", en: "Clean light viscosity; fine crema that settles fast" },
    adulterated: { vi: "Sánh quánh, bám dính ly do bột bắp/đậu & caramel", en: "Syrupy thick, clinging from corn/soy starch" },
  },
  {
    criterion: { vi: "Độ nở (Bloom)", en: "Bloom" },
    pure: { vi: "Bột tươi nở phồng đều, sủi tăm CO₂ tự nhiên khi ủ nóng", en: "Fresh grounds dome & release visible CO₂ bubbles" },
    adulterated: { vi: "Bột bết dính, xẹp nhanh và bốc mùi khét dầu", en: "Clumps flat with heavy burnt-oil odor" },
  },
  {
    criterion: { vi: "Hương thơm", en: "Aroma" },
    pure: { vi: "Dịu nhẹ tự nhiên (cacao, caramel, trà đen, hoa trái)", en: "Gentle natural cocoa, caramel, tea & floral notes" },
    adulterated: { vi: "Nồng gắt mùi hương liệu hóa học, bơ mặn, đường cháy", en: "Harsh synthetic perfume, artificial butter or burnt sugar" },
  },
  {
    criterion: { vi: "Vị & Hậu vị", en: "Taste & Finish" },
    pure: { vi: "Đắng dịu cân bằng, hậu ngọt sạch nơi cuống họng", en: "Balanced clean bitterness with sweet lingering finish" },
    adulterated: { vi: "Có thể để lại vị chát gắt hoặc cảm giác béo kéo dài", en: "May leave a harsh or oily aftertaste" },
  },
];

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "five-zero",
    question: {
      vi: "Cam kết rang mộc “5 Không” của 6 Thọ Coffee gồm những gì?",
      en: "What does 6 Tho Coffee's “Five-Zero” pure roasting guarantee cover?",
    },
    answer: {
      vi: "Tất cả mẻ rang Hot Air hồi khí tại xưởng 6 Thọ đều tuân thủ 5 Không: (1) Không tẩm bơ, (2) Không pha độn bắp/đậu nành, (3) Không hương liệu hóa học, (4) Không chất tạo màu/tạo sánh, (5) Không chất bảo quản.",
      en: "Every Hot Air batch at 6 Tho Coffee strictly guarantees Five Zeros: (1) No butter, (2) No corn or soy fillers, (3) No artificial flavorings, (4) No colorants or thickeners, (5) No preservatives.",
    },
  },
  {
    id: "choose-gu",
    question: {
      vi: "Mới uống cà phê 6 Thọ lần đầu thì nên chọn Gu nào cho đúng khẩu vị?",
      en: "Which roast profile should first-time customers pick?",
    },
    answer: {
      vi: "Nếu thích phin đậm, ít chua, bạn có thể bắt đầu với Gu Nguyên Bản (100% Robusta). Gu Phê Mạnh phối Robusta và Culi theo tỷ lệ 80/20, hợp pha sữa đá hoặc cà phê muối. Muốn êm và ít đắng hơn, thử Gu Sành Điệu (70% Robusta, 30% Arabica). Gu Hoàn Hảo từ Arabica Cầu Đất hợp với người thích vị chua thanh khi pha lọc hoặc ủ lạnh.",
      en: "Start with Gu Nguyen Ban (100% Robusta) for a bold phin with little acidity. For iced milk or salted coffee, try Gu Phe Manh (80/20 Robusta and Peaberry). Gu Sanh Dieu (70/30 Robusta and Arabica) is smoother. For a bright pour-over or cold brew, choose Gu Hoan Hao (100% Cau Dat Arabica).",
    },
  },
  {
    id: "fresh-roast-grind",
    question: {
      vi: "6 Thọ Coffee có rang sẵn tồn kho không? Tôi có thể nhờ xay theo dụng cụ pha không?",
      en: "Do you sell pre-roasted stock, and can you grind to my brewing equipment?",
    },
    answer: {
      vi: "6 Thọ chỉ rang mới mỗi ngày theo đơn hàng bằng máy rang Hot Air hồi khí rồi đóng túi zip có van 1 chiều để hạt giữ hương tối đa. Khi đặt hàng (lẻ hoặc sỉ), bạn chỉ cần ghi chú dụng cụ pha — xưởng sẽ giao nguyên hạt hoặc xay chuẩn 1 trong 4 cỡ: Thô (Cold Brew), Vừa (Pour Over), Mịn (Pha Phin) hoặc Rất mịn (Espresso / Moka Pot).",
      en: "We roast fresh daily to order using Hot Air convection roasters and pack in one-way valve bags. Simply specify your brewing method — we ship whole bean or calibrated to Coarse (Cold Brew), Medium (Pour Over), Fine (Phin), or Extra Fine (Espresso / Moka Pot).",
    },
  },
  {
    id: "cold-brew-steep",
    question: {
      vi: "Ủ Cold Brew túi lọc Hoa Đất & Hương Rừng như thế nào để ngon nhất?",
      en: "How should I steep Hoa Dat & Huong Rung Cold Brew filter packs?",
    },
    answer: {
      vi: "Mỗi hộp gồm 10 túi lọc × 20g. Cho 1 túi lọc vào bình, rót trước 50ml nước lọc nhiệt độ phòng để ủ nở 30–35 giây, sau đó thêm 150ml nước (tổng 200ml, tỉ lệ chuẩn 1:10). Đậy kín ủ 10–12 giờ ở nhiệt độ mát (hoặc 16–18 giờ trong ngăn mát tủ lạnh), vớt bỏ túi lọc và bảo quản ngăn mát dùng dần 3–5 ngày.",
      en: "Each box holds 10 × 20g steep packs. Place 1 pack in a jar, bloom with 50ml room-temp filtered water for 30–35 seconds, then add 150ml water (1:10 ratio). Cover and steep 10–12 hours cool (or 16–18h in the fridge), remove the pack, and enjoy chilled for up to 3–5 days.",
    },
  },
  {
    id: "wholesale-vat",
    question: {
      vi: "Chính sách lấy sỉ cho quán cà phê, phối trộn riêng và xuất hóa đơn VAT như thế nào?",
      en: "How do wholesale pricing, custom cafe blends, and VAT invoicing work?",
    },
    answer: {
      vi: "6 Thọ Coffee hỗ trợ gửi mẫu thử (200g–500g) trước khi chốt đơn, tư vấn phối gu riêng (Gu Cá Tính) bám sát dòng máy pha & menu quán (đen, sữa, bạc xỉu, cà phê muối), lịch rang giao định kỳ và xuất hóa đơn VAT đầy đủ qua pháp nhân Công ty TNHH 6 Thọ Coffee (MST 5801526869).",
      en: "We ship sample packs (200g–500g) before commitment, tailor custom blends (Gu Ca Tinh) around your cafe's equipment and menu, schedule recurring fresh roasts, and issue full VAT invoices via 6 Tho Coffee Co., Ltd. (Tax ID 5801526869).",
    },
  },
  {
    id: "address-visit",
    question: {
      vi: "Địa chỉ nông trại hiện tại ở Gia Hiệp hay Tam Bố, Di Linh? Có thể hẹn ghé thăm farm không?",
      en: "Is the farm in Gia Hiep or Tam Bo, Di Linh, and can partners visit?",
    },
    answer: {
      vi: "Cả hai là cùng một vị trí nông trại 9 ha của gia đình tại Số 230, Thôn Hiệp Thành 2: theo sắp xếp hành chính mới từ năm 2025 thuộc Xã Gia Hiệp, Tỉnh Lâm Đồng (trước đây là Xã Tam Bố, Huyện Di Linh). Đối tác, chủ quán và khách yêu cà phê hoàn toàn có thể đặt lịch trước qua Zalo 0388 033 262 để ghé vườn vào mùa thu hái chín đỏ và tham quan xưởng sơ chế.",
      en: "Both refer to the exact same 9-hectare family farm at 230 Hiep Thanh 2 Hamlet — officially Gia Hiep Commune, Lam Dong Province following the 2025 administrative update (formerly Tam Bo Commune, Di Linh District). Cafe partners and visitors are welcome to schedule farm visits via Zalo 0388 033 262.",
    },
  },
];
