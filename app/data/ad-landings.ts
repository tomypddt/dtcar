import { usedPostImage } from "./used-car-post";
export type AdLanding = {
  slug: string;
  campaign: string;
  lang: "en" | "vi";
  label: string;
  area: string;
  title: string;
  summary: string;
  imageAlt: string;
  imageNote: string;
  messenger: string;
  action: string;
  details: { label: string; href: string };
  options: [string, string][];
  brief: string[];
  questions: [string, string][];
};

export const adHubPath = "/products-services/";
export const adPath = (slug: string) => adHubPath + slug + "/";
export const adImage = (slug: string) => slug === "sell-your-car" ? "/images/ads/we-buy-cars/sell-great-price.webp" : slug === "used-cars" ? usedPostImage("car-02") : slug === "hoc-lai-xe" ? "/images/ads/driving-students/oct-8-2.webp" : "/images/ads/" + slug + ".webp";
export const adMessenger = (page: AdLanding) => "https://m.me/" + page.messenger + "?ref=" + page.campaign + "_web";

export const adLandings: AdLanding[] = [
  {
    slug: "vinfast", campaign: "dtcar_vinfast", lang: "en",
    label: "New VinFast EVs", area: "Metro Manila · VinFast sales",
    title: "Find the right VinFast EV for your daily drive",
    summary: "Compare VinFast models, ask for a written quotation, or request a test drive. Tell DT Car what you drive today and what you need from your next car.",
    imageAlt: "VinFast electric vehicles outside a showroom in the Philippines",
    imageNote: "DT Car photo. Vehicles shown are not a live stock list.",
    messenger: "61550266324189", action: "Ask about a VinFast test drive",
    details: { label: "Compare VinFast options", href: "/business/vinfast-test-drive/" },
    options: [
      ["City driving", "Start with the VF 3 or VF 5 Plus if easy parking and a compact footprint matter most."],
      ["Family, work or longer drives", "Ask which VF 6, VF 7 or seven-seat models fit your passengers, luggage and typical route."],
      ["Know the full cost", "Request the exact variant, what is included, charging options and the handover timeline in writing."],
    ],
    brief: ["Model or number of seats you need", "City, preferred date and time for a test drive", "Budget, preferred colour and whether you want a cash quotation"],
    questions: [
      ["Which price should I use when comparing a VF 3 and VF 5?", "Choose the same battery arrangement for both cars. Ask for the vehicle price, recurring battery fee if applicable, and any delivery or registration charges separately. The model pages below show the two purchase options."],
      ["Is a test drive confirmed when I message?", "No. The team will confirm the model, location and available time before you make the trip."],
      ["Can I ask about battery or charging arrangements?", "Yes. Ask for the battery arrangement, charging inclusions and applicable conditions in the quote for your specific variant."],
    ],
  },
  {
    slug: "sell-your-car", campaign: "dtcar_sell_your_car", lang: "en",
    label: "Sell your car to DT Car", area: "Metro Manila · Vehicle appraisal",
    title: "Sell your used car to DT Car in Metro Manila",
    summary: "Get an initial appraisal from DT Car by sending your car’s year, model, mileage, location and clear photos. The We Buy Cars team can discuss an inspection and what you’ll need to prepare if the car is still financed.",
    imageAlt: "Lisa in an original DT Car We Buy Cars campaign creative",
    imageNote: "Ảnh Lisa từ bài đăng của DT Car We Buy Cars.",
    messenger: "61596445001029", action: "Send my car for appraisal",
    details: { label: "See which vehicle photos and details to send", href: "/sell-your-car/" },
    options: [
      ["Send the basics", "Share year, make, model, variant, mileage and where the car can be viewed."],
      ["Describe the condition", "Show clear exterior and interior photos and mention any known damage or mechanical issues."],
      ["Review the next step", "Ask if an in-person appraisal is available and what affects a written offer or transfer."],
    ],
    brief: ["Year, make, model, variant and odometer reading", "City, asking price and clear photos", "Ownership or financing status only. Do not send IDs or original papers in the first message."],
    questions: [
      ["Paano magpa-appraise ng kotse sa Metro Manila?", "I-message ang We Buy Cars. Ipadala ang taon, modelo, kilometrahe, lungsod at mga bagong litrato. Kung may natitira pang hulog, sabihin ito sa unang mensahe. Kumpirmahin sa bangko ang halagang kailangang bayaran at kung kailan makukuha ang mga dokumento."],
      ["How can I compare a trade-in with a direct cash sale?", "Ask for the cash offer on your current car and a separate written price for the replacement. Compare the amount you would pay after fees and any outstanding finance. Send the same mileage, photos and condition notes for both estimates."],
      ["Is an estimate a final offer?", "No. A final offer depends on inspection, condition and verification of the vehicle and ownership details."],
      ["Who receives my message?", "The link opens the DT Car We Buy Cars Messenger page for seller enquiries, not the retail sales inbox."],
    ],
  },
  {
    slug: "used-cars", campaign: "dtcar_used_cars", lang: "en",
    label: "Buy a used car", area: "Metro Manila · Pre-owned vehicles",
    title: "Used Cars in Metro Manila: Browse and Request a Quote",
    summary: "Looking for second-hand cars in Metro Manila? Browse DT Car’s published examples and ask for current sedans, MPVs or SUVs by budget, photos and viewing schedule.",
    imageAlt: "Toyota Fortuner from the DT Car Quality Car Manila vehicle roundup",
    imageNote: "From the Quality Car Manila Facebook roundup. Check current availability.",
    messenger: "61550266324189", action: "Ask for current used-car options",
    details: { label: "Read the buyer’s guide", href: "/business/used-cars-manila/" },
    options: [
      ["Choose by use", "Tell us if you need a city runabout, a family car, or more room for passengers and luggage."],
      ["Compare available units", "Request the year, variant, asking price, mileage and recent photos for each car you are considering."],
      ["Check before deciding", "Ask about inspection, test drive arrangements and the documents available for the exact vehicle."],
    ],
    brief: ["Total budget and preferred body style", "Must-have features and acceptable mileage", "City and a suitable time to view the car"],
    questions: [
      ["What should I send for a shortlist under ₱500,000?", "State whether ₱500,000 covers the vehicle alone or your total budget. Include your city, preferred transmission and number of seats. Ask for current photos, mileage and the viewing location of each available unit before travelling."],
      ["Is the car in the photo still available?", "This page uses an example photo. The sales team can confirm which vehicles are currently available."],
      ["Can I reserve a viewing?", "Ask for a date, location and confirmation that the specific unit will be available to see."],
    ],
  },
  {
    slug: "tour-philippines", campaign: "dtcar_tours", lang: "vi",
    label: "Tour Philippines theo nhóm riêng", area: "DT Tour · Tư vấn bằng tiếng Việt",
    title: "Tour riêng Philippines cho khách Việt",
    summary: "Xem lịch trình tour riêng Cebu, Manila – Boracay, El Nido, Coron, Luzon và Bohol. Gửi ngày đi, điểm đón, số người và số đêm để DT Tour tư vấn bằng tiếng Việt và báo giá cho nhóm.",
    imageAlt: "Khung cảnh du lịch tại Philippines bên vịnh biển",
    imageNote: "Ảnh từ thư viện DT Tour. Tuyến và hoạt động phụ thuộc lịch xác nhận.",
    messenger: "dulichphilippinesdttour", action: "Nhận lịch trình và báo giá tour",
    details: { label: "Xem thêm trải nghiệm của DT Tour", href: "/travel/" },
    options: [
      ["Manila và vùng lân cận", "Hỏi lịch tham quan thành phố, đi trong ngày hoặc xe riêng đón tại sân bay."],
      ["Thiên nhiên và biển đảo", "Cho biết bạn thích đi biển, nghỉ dưỡng hay tham quan thiên nhiên để đội tư vấn lọc tuyến theo mùa và thời lượng."],
      ["Nhóm gia đình hoặc bạn bè", "Nói rõ số người, trẻ em nếu có, hành lý và nhịp đi mong muốn để chọn xe và lịch phù hợp."],
    ],
    brief: ["Ngày dự kiến, số khách và nơi xuất phát", "Số ngày, điểm muốn đến và hoạt động ưu tiên", "Ngân sách dự kiến và nhu cầu xe riêng hoặc đón sân bay"],
    questions: [
      ["Muốn hỏi xe một chiều hoặc đón tại NAIA, cần gửi gì?", "Gửi ngày đi, điểm đón và điểm trả cụ thể, số khách và số vali. Nếu đón ở NAIA, thêm số hiệu chuyến bay và nhà ga. Với chặng Manila đến Clark, ghi rõ điểm trả là sân bay hay khách sạn. Hỏi DT Tour xác nhận xe, tổng giá một chiều, phí cao tốc, đỗ xe và thời gian chờ trước khi đặt."],
      ["Khởi hành từ Hà Nội hoặc TP.HCM, nên gửi gì để nhận báo giá?", "Gửi sân bay khởi hành, ngày có thể đi, số đêm và số người lớn, trẻ em. Cho biết bạn muốn đi Manila, Cebu – Bohol hay Boracay. Yêu cầu báo riêng dịch vụ tại Philippines, chặng bay nội địa và vé quốc tế để so cùng phạm vi."],
      ["Tour có bao gồm vé máy bay và khách sạn không?", "Tùy lịch trình. Yêu cầu bảng báo giá ghi rõ các khoản đã bao gồm và các khoản cần tự đặt trước khi đóng cọc."],
      ["Có tư vấn cho nhóm đang ở Việt Nam không?", "Có thể nhắn bằng tiếng Việt để lên lịch với DT Tour. Gửi thành phố khởi hành và ngày dự kiến để đội tư vấn sắp xếp phương án."],
    ],
  },
];
