import type { LocalizedText, TeamMember } from "@/data/brand";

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
    title: { vi: "Mùa hái trái chín và phơi giàn ở Di Linh", en: "Harvest and sun-drying in Di Linh" },
    highlight: {
      vi: "Thời điểm đẹp nhất để ghé thăm nông trại 6 Thọ: hái chọn nhiều đợt, lên men yếm khí, phơi giàn nắng sớm và nhặt tay từng hạt.",
      en: "The best season to visit 6 Tho Farm: multi-pass red-cherry picking, anaerobic fermentation, raised-bed sun drying, and hand-sorting.",
    },
    activities: [
      { vi: "Hái chọn qua nhiều lượt để tỷ lệ trái chín đạt trên 95%", en: "Pick in several passes for more than 95% ripe fruit" },
      { vi: "Sơ chế Natural, Honey, Anaerobic & phơi nắng tự nhiên trên giàn cao", en: "Natural, Honey & Anaerobic processing on elevated sun racks" },
      { vi: "Các cô ở Di Linh nhặt riêng hạt lỗi bằng tay trước khi lưu kho", en: "The sorting team removes defective beans by hand before storage" },
    ],
    visitOpen: true,
  },
];

export interface JournalSection {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
  callout?: LocalizedText;
  people?: TeamMember["id"][];
}

export interface JournalPost {
  slug: string;
  category: LocalizedText;
  date: string;
  updated?: string;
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
    updated: "2026-12-30",
    readTime: { vi: "4 phút đọc", en: "4 min read" },
    title: {
      vi: "Vì sao trên gói cà phê nhà mình có tên Sáu Thọ?",
      en: "How did Sau Tho’s name end up on the coffee bag?",
    },
    excerpt: {
      vi: "Chú Sáu Thọ đặt những gốc cà phê đầu tiên trên triền núi Blah Yằng. Hơn 30 năm sau, hai thế hệ cùng chăm vườn và rang cà phê tại Di Linh.",
      en: "Sau Tho planted the first coffee trees on the slopes of Blah Yang. Over 30 years later, two generations look after the farm and roast coffee in Di Linh.",
    },
    coverImage: "/images/real/farm-drying.webp",
    coverAlt: {
      vi: "Giàn phơi cà phê trên nông trại 9 ha triền núi Blah Yằng, Di Linh",
      en: "Raised coffee drying beds across 6 Tho's 9 ha farm on Blah Yang mountain",
    },
    relatedProductSlugs: ["gu-nguyen-ban", "gu-sanh-dieu"],
    sections: [
      {
        heading: {
          vi: "Cái tên bà con trong xóm vẫn gọi",
          en: "The name neighbours use",
        },
        paragraphs: [
          {
            vi: "Ở thôn Hiệp Thành 2, bà con gọi ông Trần Văn Thọ là chú Sáu Thọ. Đến khi gia đình rang cà phê để bán, cái tên người trong xóm vẫn gọi được viết lên túi. Chữ “Sáu” trên đó gọn lại thành con số 6.",
            en: "In Hiep Thanh 2, neighbours call Tran Van Tho by the familiar name Sau Tho. The family put that name on their coffee bags, writing the Vietnamese word for six, Sáu, as the numeral 6.",
          },
          {
            vi: "Chú trồng cà phê vối trên triền núi Blah Yằng từ hơn 30 năm trước. Trên 9 ha đất đỏ bazan, nhà dùng nước suối để tưới. Đầu năm có đợt hoa trắng. Qua mùa mưa, nhà tỉa cành, chăm trái. Từ khoảng tháng 11 đến tháng 1, công việc lại dồn về những cành trĩu trái đỏ.",
            en: "Sau Tho planted Robusta on the slopes of Blah Yang over 30 years ago. The family irrigates nine hectares of red basalt soil with spring water. White flowers arrive early in the year. Pruning and tending the fruit fill the rainy months before harvest from November to January.",
          },
          {
            vi: "Có thời gian chú tự rang bằng tay. Sau này, cả nhà dùng máy rang bằng khí nóng. Đến giờ, nếu muốn thử cái gu chú Sáu vẫn thích, bạn có thể pha một phin Gu Nguyên Bản. Trong gói chỉ có Robusta phơi nguyên trái, rang mộc. Vị gợi sô-cô-la đen và trà đen, sau cùng là chút ngọt còn lại nơi cuống họng.",
            en: "Sau Tho started by roasting by hand. Today the family uses a hot-air roaster. To taste the style he likes, brew Gu Nguyen Ban in a phin. Whole-cherry dried Robusta, roasted without additives, brings dark chocolate, black tea and a lingering sweetness.",
          },
        ],
      },
      {
        heading: {
          vi: "Khi chị Bích về lại Di Linh",
          en: "When Bich came home to Di Linh",
        },
        people: ["sau-tho", "le-bich"],
        paragraphs: [
          {
            vi: "Chị Trần Thị Lệ Bích, con gái chú Sáu, rời phố về cùng gia đình làm cà phê. Chị điều hành 6 Thọ, mang các mẻ rang đi mời khách nếm thử và làm việc với những quán muốn lấy hạt từ vườn. Câu chuyện ở bàn thử thường bắt đầu từ cách mỗi người uống cà phê. Ly phin đen, ly sữa đá và cốc ủ lạnh cần những lựa chọn khác nhau.",
            en: "Sau Tho’s daughter Tran Thi Le Bich moved back from the city. She manages 6 Tho, hosts tastings and works with cafés buying from the farm. A black phin, an iced milk coffee and a cold brew call for different choices.",
          },
          {
            vi: "Ngay tại vườn, người phụ trách nông trại và sơ chế theo dõi độ chín từng khu, chuẩn bị giàn phơi và chăm từng lô sau thu hái. Có lô đưa thẳng lên giàn, phơi cả vỏ. Có lô xát vỏ, giữ lại lớp nhớt để phơi theo cách Honey. Còn hạt lên men yếm khí được dùng trong hai dòng ủ lạnh Hoa Đất và Hương Rừng.",
            en: "On the farm, the processing lead checks ripeness in each plot, prepares the drying beds and follows each lot after picking. Some lots dry whole. For honey processing, the skin is removed and some mucilage remains. Anaerobically processed coffees go into both Hoa Dat and Huong Rung cold brews.",
          },
        ],
        callout: {
          vi: "“Ba giữ cái gốc, còn chúng mình tìm thêm những hướng đi mới.”",
          en: "“Dad looks after our roots, and we look for new directions.”",
        },
      },
      {
        heading: {
          vi: "Hai lần lựa bằng tay",
          en: "Two rounds of hand sorting",
        },
        people: ["em-trai", "sorting-team"],
        paragraphs: [
          {
            vi: "Cùng một cành, trái sát nhau có khi một trái đã đỏ, một trái còn xanh. Các cô ở Di Linh hái trái chín trước, chừa trái xanh lại. Vì vậy, trong một mùa hái, có những cây phải quay lại nhiều lượt. Nhà 6 Thọ chọn hái như vậy để rổ cà phê mang về có trên 95% trái chín.",
            en: "Two cherries next to each other can ripen days apart. The women who pick with the family leave the green ones on the branch and return several times. This is how the farm aims for more than 95% ripe cherries.",
          },
          {
            vi: "Đến lượt lựa sau, thứ nằm trên bàn đã là nhân cà phê. Các cô nhặt riêng hạt sâu, hạt đen và những mảnh hạt vỡ trước khi đưa mẻ hạt vào rang. Một lần lựa khi trái còn trên cây, một lần nữa khi đã nhìn rõ từng hạt bên trong.",
            en: "By the next round, green beans are spread out on the sorting table. The women remove insect-damaged, blackened and broken beans by hand before roasting.",
          },
        ],
      },
      {
        heading: {
          vi: "Từ mẻ rang của nhà đến chiếc phin của bạn",
          en: "From the family roaster to your phin",
        },
        paragraphs: [
          {
            vi: "Ngày 02/01/2024, cà phê nguyên chất rang mộc 6 Thọ của Hộ kinh doanh Trần Văn Thọ được xếp hạng OCOP 3 sao theo QĐ 02/QĐ-UBND của UBND huyện Di Linh. Ngày 10/12/2024, gia đình thành lập Công ty TNHH 6 Thọ Coffee để làm việc trực tiếp với khách mua lẻ và các quán.",
            en: "On 2 January 2024, Di Linh District awarded three OCOP stars to the pure roasted coffee of Tran Van Tho Household Business under Decision 02/QĐ-UBND. On 10 December 2024, the family founded 6 Tho Coffee Co., Ltd. to supply households and cafés directly.",
          },
          {
            vi: "Khi đặt cà phê, bạn chỉ cần cho nhà biết mình pha bằng gì. Nếu bạn có máy xay, xưởng sẽ để nguyên hạt. Nếu chiếc phin là thứ bạn dùng mỗi sáng, xưởng xay cỡ pha phin rồi mới đóng gói. Trên chiếc túi ấy vẫn là cái tên bà con ở Hiệp Thành 2 gọi chú.",
            en: "Tell the family how you brew. If you have a grinder, the beans are packed whole. If you use a phin every morning, the mill grinds for that filter before packing. Each bag still carries the name neighbours use for Sau Tho.",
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
    updated: "2026-12-30",
    readTime: { vi: "3 phút đọc", en: "3 min read" },
    title: {
      vi: "Cách chọn cỡ xay, pha phin và ủ Cold Brew tại nhà",
      en: "Choosing a grind, brewing a phin and making cold brew at home",
    },
    excerpt: {
      vi: "Phin chảy nhanh, ly cà phê nhạt hay vừa châm nước đã nghẹt? Thử điều chỉnh cỡ xay và lượng nước. Nếu thích uống lạnh, bạn có thể bắt đầu với một túi lọc 20 g.",
      en: "Phin dripping too quickly or barely dripping at all? Try adjusting the grind and water. For a cold brew, start with a single 20 g filter bag.",
    },
    coverImage: "/images/real/process-roasting.webp",
    coverAlt: {
      vi: "Mẻ cà phê rang mộc Hot Air vừa xả ra khay làm nguội tại xưởng 6 Thọ",
      en: "Freshly roasted Hot Air coffee cooling in the tray at 6 Tho roastery",
    },
    relatedProductSlugs: ["gu-nguyen-ban", "gu-phe-manh", "gu-hoan-hao", "cold-brew-hoa-dat", "cold-brew-huong-rung"],
    sections: [
      {
        heading: {
          vi: "Chọn nguyên hạt hay nhờ xưởng xay sẵn?",
          en: "Whole beans or ground to order?",
        },
        paragraphs: [
          {
            vi: "Nếu có máy xay, bạn có thể mua nguyên hạt và xay vừa đủ cho từng lần pha. Nếu muốn mở túi là dùng được ngay, hãy cho xưởng biết bạn pha bằng dụng cụ gì. Cùng một gói Gu Nguyên Bản, bột pha phin cần mịn hơn bột dùng để ủ lạnh.",
            en: "If you have a grinder, order whole beans and grind just enough for each brew. Otherwise tell the mill what equipment you use. The same Gu Nguyen Ban needs a finer grind for a phin than for cold brew.",
          },
          {
            vi: "Ngoài nguyên hạt, nhà có bốn cỡ xay. Bột thô dùng để ủ Cold Brew hoặc pha French Press. Bột vừa hợp với phễu lọc giấy. Xay mịn dùng cho phin và AeroPress. Với máy espresso, hãy cho xưởng biết loại máy để chọn cỡ xay rất mịn phù hợp.",
            en: "Alongside whole beans, the mill offers four grinds. Choose coarse for cold brew or French press, medium for paper filters, fine for phin or AeroPress, and tell us your espresso machine when choosing an extra-fine grind.",
          },
        ],
      },
      {
        heading: {
          vi: "Bốn bước pha một phin Gu Nguyên Bản hoặc Gu Phê Mạnh",
          en: "4 steps for a clean Vietnamese Phin using Gu Nguyen Ban or Gu Phe Manh",
        },
        paragraphs: [
          {
            vi: "Bước 1. Tráng phin bằng nước nóng. Cho 25 g cà phê xay phin vào, lắc nhẹ cho phẳng mặt bột rồi đặt nắp gài vừa tay.",
            en: "Step 1: Pre-warm your Phin with hot water. Add 25g fine-ground coffee, level gently, and rest the inner press lightly without over-tamping.",
          },
          {
            vi: "Bước 2. Rót đều 25–30 ml nước ở 92–95°C lên mặt bột. Đợi khoảng 45 giây để nước thấm đều và bột cà phê nở.",
            en: "Step 2: Pour 25–30ml of 92–95°C water to bloom for 45 seconds — watch fresh grounds dome and release natural CO₂.",
          },
          {
            vi: "Bước 3. Châm thêm 50–55 ml nước nóng, đậy nắp. Với công thức này, bạn có thể lấy mốc 4–5 phút để theo dõi phin. Cà phê sẽ nhỏ xuống ly khoảng 1–2 giọt mỗi giây.",
            en: "Step 3: Add another 50–55ml hot water, cover, and allow a steady 1–2 drops/second extraction over 4–5 minutes for a clear chestnut brew with a clean sweet finish.",
          },
          {
            vi: "Bước 4. Nhấc phin, khuấy đều rồi nếm một ngụm trước khi thêm đá hoặc sữa. Nếu nước chảy ào và vị nhạt, lần sau thử xay mịn hơn một chút. Nếu phin gần như đứng giọt, thử đặt nắp gài nhẹ tay hơn. Mỗi lần chỉ đổi một thứ để biết điều gì hợp với chiếc phin của bạn.",
            en: "Step 4. Lift off the phin, stir and taste before adding ice or milk. Try a slightly finer grind if the brew ran fast and tasted thin. If it stalled, try a lighter touch on the press. Change one thing at a time.",
          },
        ],
        callout: {
          vi: "Nếu quán thường pha sữa đá hoặc cà phê muối, hãy thử hai phin Gu Nguyên Bản và Gu Phê Mạnh. Giữ lượng sữa hoặc kem muối như nhau ở hai ly để dễ so vị cà phê.",
          en: "For iced milk or salted coffee, try Gu Nguyen Ban and Gu Phe Manh side by side. Use the same amount of milk or salted cream in each cup to compare the coffee.",
        },
      },
      {
        heading: {
          vi: "Ủ một túi Cold Brew với 200 ml nước",
          en: "Cold brew with one filter bag and 200 ml of water",
        },
        paragraphs: [
          {
            vi: "Cho một túi lọc 20 g vào bình. Rót 50 ml nước lọc ở nhiệt độ phòng để làm ướt túi. Đợi 30–35 giây, thêm 150 ml nước rồi đậy kín. Cho bình vào ngăn mát tủ lạnh khoảng 16–18 giờ, sau đó lấy túi lọc ra.",
            en: "Place one 20 g filter bag in a jar. Wet it with 50 ml of room-temperature filtered water. Wait 30–35 seconds, add 150 ml more, cover and refrigerate for 16–18 hours. Remove the bag.",
          },
          {
            vi: "Lần đầu thử, bạn có thể chia bình thành hai ly nhỏ. Giữ một ly để uống đen. Với ly còn lại, thử thêm nước dừa nếu dùng Hoa Đất, hoặc một lát cam tươi nếu dùng Hương Rừng.",
            en: "For a first tasting, divide the brew between two glasses. Leave one black. Try the other with coconut water for Hoa Dat or a fresh orange slice for Huong Rung.",
          },
        ],
      },
    ],
  },
];

export function getJournalPost(slug: string): JournalPost | undefined {
  return JOURNAL_POSTS.find((p) => p.slug === slug);
}
