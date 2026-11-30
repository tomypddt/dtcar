import storyGallery from "./story-gallery.json" with { type: "json" };
export type Section={heading:string;paragraphs:string[]};
export type Article={slug:string;category:string;title:string;dek:string;date:string;hero:string;heroAlt?:string;heroCaption?:string;images:string[];sections:Section[];source?:{url:string;label:string};facts?:string[]};
const I=(name:string)=>`/images/${name}`;
const used=["used-car-lexus.jpeg","used-car-toyota.jpeg","used-car-ford.jpeg","used-car-ford-territory.jpeg","used-car-bmw.jpeg","used-car-honda.jpeg","used-car-suzuki.jpeg","used-car-geely.jpeg","used-car-audi.jpeg","used-car-mercedes.jpeg","used-car-volvo.jpeg","used-car-nissan.jpeg","D78A9CE1-9A03-4F73-89BE-FFFBFD0923D7.jpeg","E3679320-6F62-45B2-8C1C-9585E11F0343.jpeg","78DD0486-303D-4EEE-BC49-615B6D424E01.jpeg","A96C1D77-C099-44FB-88C9-6A398DD359D4.jpeg","FCBFA5C3-E582-4D74-B6DA-34EE4DD2DD3A.jpeg","06175AA1-8B13-4728-A329-6379D4D6B899.jpeg","2635CE6B-0157-4645-8284-DA6CC58085B1.jpeg","2FDD7F6D-417C-4BD3-8CD5-51FC28675AB7.jpeg","9F58E17F-8F3D-4F38-92AA-0A15401C0DA6.jpeg","808E30E1-1901-4E1B-8B89-56F51F18C3FB.jpeg","6D305D54-DDA0-4DFC-98BA-389070D6E989.jpeg","67ABF8C4-8226-4099-8405-DC5771375253.jpeg","235993FA-122C-4900-BD39-EAC455381A5A.jpeg","ED8747A1-68DB-40F0-9C33-EE55EA63AA3D.jpeg","38DFF011-6F4B-48D4-829F-E78493331E60.jpeg","63D1D685-53E2-450B-89C8-2768EF6649E6.jpeg","FFA452DD-BD1D-45BD-B7B3-26250F0B2FED.jpeg","5376625F-4873-43D7-B505-D61E3C2C9428.jpeg"].map(I);
export const travel=["3B201622-AA7A-4A05-B30C-C22C209A3814.jpeg","91526570-951A-4990-A2C8-BCAE9773E638.jpeg","5DADBE0B-BEDD-4ED2-8838-1DBAF10535DA.jpeg","263FB8F1-0B32-4CF2-A681-EB6CCCD9D434.jpeg","travel-05.jpeg","BEBB1179-9D48-4222-B07C-FAAD69DE40F0.jpeg","A4857DB4-1CEC-48EB-85F1-563DD51DB9A0.jpeg","FB2022D8-E30A-4A48-A324-52203B363079.jpeg","360EFD10-780F-41E9-8A38-905566633118.jpeg","85F9AFEC-BC83-4902-8DDD-83A832C18996.jpeg"].map(I);
const vf3BestSellerHero=I("vf3-pink-lisa-highres-2026.webp");
export const articles:Article[]=[
{
  slug: "dtcar-welcomes-prime-minister-le-minh-hung",
  category: "VIET NAM–PHILIPPINES",
  title: "DT Car helps welcome Prime Minister Le Minh Hung to Manila",
  dek: "DT Car worked alongside the Embassy of Viet Nam in the Philippines to support the Vietnamese delegation’s arrival and transportation for the 49th ASEAN Summit and Related Summits.",
  date: "20 November 2026",
  hero: I("dtcar-welcomes-vietnamese-delegation-2026.jpg"),
  images: [],
  sections: [{
    heading: "Welcoming the Vietnamese delegation",
    paragraphs: [
      "DT Car was honored to work alongside the Embassy of Viet Nam in the Philippines to welcome and assist Prime Minister Le Minh Hung and the Vietnamese delegation during their visit to Manila for the 49th ASEAN Summit and Related Summits.",
      "We are proud to have supported the delegation’s arrival and transportation during this important visit. Thank you to the Embassy and everyone involved for the warm welcome and smooth coordination.",
      "DT Car — proudly connecting Viet Nam and the Philippines.",
    ],
  }],
},
{slug:"vingroup-500m-ev-manufacturing-philippines",category:"INDUSTRY NEWS",title:"Vingroup plans US$500 million EV manufacturing investment in the Philippines",dek:"The Philippine Department of Trade and Industry says the planned facility is targeted to begin construction in Q1 2027, with an initial capacity of 200,000 vehicles a year.",date:"27 October 2026",hero:I("editorial/vingroup-500m-ev-manufacturing-philippines-archive.webp"),heroAlt:"A white VinFast electric vehicle on display in the Philippines.",heroCaption:"VinFast vehicles in the Philippines. The manufacturing facility described in this report is a proposed project.",images:[],facts:["US$500M planned investment","200,000 vehicles/year initial capacity","Q1 2027 construction target"],sections:[{heading:"A major manufacturing plan for Philippine e-mobility",paragraphs:["According to the Philippine Department of Trade and Industry, Vingroup is planning a US$500 million electric-vehicle manufacturing facility in the Philippines. The project is targeted to begin construction in the first quarter of 2027, with a development period of about 12 to 18 months.","The announcement represents a significant potential expansion of Vietnam–Philippines industrial cooperation, while the project remains a planned investment rather than a completed facility."]},{heading:"Cars, e-scooters and export potential",paragraphs:["The proposed plant is expected to have an initial annual capacity of around 200,000 vehicles. Plans cited by DTI include electric cars and e-scooters, with output intended for the Philippine market as well as international exports.","For the local EV ecosystem, manufacturing at this scale could support broader vehicle availability, supplier activity, employment and charging-infrastructure demand."]},{heading:"A milestone viewed from the local market",paragraphs:["For DT Car Philippines, the development is especially meaningful as a Vietnamese-founded automotive business operating in the Philippine market. Lisa Dong described the plan as another opportunity for Vietnamese innovation to contribute to local industrial growth and green mobility.","Source: Philippine Department of Trade and Industry. Project details were reported in Philippine media on 22–23 October 2026."]}]},
{slug:"vgreen-land-space-charging-battery-swapping-philippines",category:"V-GREEN EXPANSION",title:"DTCAR × V-GREEN seeks sites for EV charging and battery swapping in the Philippines",dek:"Landowners, property owners, commercial establishments and agents are invited to submit qualified locations, with Metro Manila as the first priority.",date:"27 October 2026",hero:I("editorial/vgreen-land-space-charging-battery-swapping-philippines-archive.webp"),heroAlt:"Charging equipment next to a parking bay during a V-Green site visit.",heroCaption:"Charging infrastructure from the DT Car field archive.",images:[],facts:["Metro Manila first priority","4–12 EV charging slots preferred","Battery swapping can start from 2 sqm per slot"],sections:[{heading:"What locations are being considered",paragraphs:["DTCAR × V-GREEN is actively sourcing locations for EV charging stations and VinFast electric-motorcycle battery swapping stations. Metro Manila is the first priority, while major cities, business districts, high-traffic commercial areas and other regional locations may be considered as the network expands.","Potential EV charging sites include gas stations, shopping malls, commercial lots, parking facilities, warehouses and roadside properties. Preferred sites offer roughly four to twelve charging or parking slots, strong vehicle traffic, easy entry and exit, sufficient electrical capacity, safe access, low flood risk, clear ownership documents and availability for a long-term lease."]},{heading:"A compact footprint for battery swapping",paragraphs:["Battery swapping locations can be much smaller. A slot can require only about two square meters, opening partnership opportunities for convenience stores, supermarkets, restaurants, cafés, hotels, gas stations, parking facilities, malls, commercial buildings, schools, offices, residential developments, roadside businesses and fleet hubs.","The 6-slot cabinet measures approximately 506.2 mm wide, 600 mm deep and 1,900 mm high. The 12-slot cabinet measures approximately 1,060 mm wide, 605 mm deep and 1,900 mm high. Installation planning should provide at least 1.7 m of front clearance, 300 mm at the side and 850 mm above the unit."]},{heading:"What property owners and agents should submit",paragraphs:["Submissions should include the exact property location and Google Maps reference, total land area and available parking slots, current photos and videos, proof of ownership, electrical infrastructure and available power, the final lowest rental price, owner or authorized-agent contact information, occupancy status, availability and confirmation that the property can be handed over when required.","Agents are expected to negotiate directly with landowners and submit a final best rental offer. Complete submissions will be screened for location, accessibility, technical suitability and commercial conditions; only qualified submissions will be contacted for further discussion and site inspection. The official submission form is distributed through DTCAR × V-GREEN official channels."]}]},
{slug:"dtcar-online-car-sales-driver-recruitment-agents",category:"AGENT NETWORK",title:"DTCAR opens nationwide network for online car sales and driver recruitment agents",dek:"A flexible, commission-based opportunity for independent agents across the Philippines to sell vehicles, refer drivers and build income through consistent sales activity.",date:"27 October 2026",hero:I("editorial/dtcar-online-car-sales-driver-recruitment-agents-archive.webp"),heroAlt:"A representative beside a VinFast at a vehicle presentation.",heroCaption:"Vehicle presentation from the DT Car sales Page.",images:[],facts:["Nationwide – Philippines","Online and flexible","Commission-based"],sections:[{heading:"Two opportunities in one network",paragraphs:["DTCAR Philippines is expanding its nationwide network of independent agents in two areas: online vehicle sales and driver recruitment.","Online car sales agents can market quality pre-owned vehicles and brand-new VinFast electric vehicles through Facebook, TikTok, Marketplace, personal networks and other channels. Driver recruitment agents focus on finding and referring qualified drivers through communities, social media and direct connections."]},{heading:"Built for independent sales activity",paragraphs:["The program is designed for freelancers, brokers, online sellers and part-time agents. Office attendance is not required, and agents do not need to own a vehicle or maintain inventory in order to participate.","Earnings are commission-based, with opportunities available in both vehicle sales and successful driver recruitment. Detailed procedures, commission structures, requirements and operating instructions are provided through DTCAR's official agent groups."]},{heading:"Results come from consistent action",paragraphs:["The role is not about joining a group and waiting for customers. Effective agents prospect, start conversations, understand customer needs, build trust, follow up consistently and close transactions.","DTCAR provides products, information and an operating network; each agent brings the effort, discipline and sales activity. Interested applicants can message DTCAR to join the official agent network."]}]},
{slug:"lisa-dong-mrs-universe-ambassador-2026",category:"LISA DONG",title:"Lisa Dong marks two personal milestones in October 2026",dek:"Mrs. Universe Ambassador 2026 and a role with the Vietnamese Business Association in the Philippines mark a new chapter centered on perseverance, community and responsibility.",date:"27 October 2026",hero:I("lisa-dong-mrs-universe-ambassador-2026-hd.webp"),images:[],facts:["Mrs. Universe Ambassador 2026","Vietnamese Business Association in the Philippines","October 2026"],sections:[{heading:"Milestones shaped by persistence",paragraphs:["In her October 2026 announcement, Lisa Dong shared two milestones in her personal and professional journey: receiving the title of Mrs. Universe Ambassador 2026 and serving as a Member of the Interim Executive Committee of the Vietnamese Business Association in the Philippines.","She described the recognition not as an overnight achievement, but as part of a longer path shaped by work, setbacks, sacrifice, learning and the willingness to begin again."]},{heading:"A responsibility beyond recognition",paragraphs:["As a Vietnamese woman building her life and business in the Philippines, Lisa sees the milestones as carrying a wider responsibility to contribute to both Vietnamese and Filipino communities.","Entrepreneurship, community work and cross-cultural engagement have become connected parts of that journey, turning personal recognition into a platform for service and representation."]},{heading:"Keep moving forward",paragraphs:["Her message is centered on resilience: ambition does not require a perfect path, and setbacks do not need to become stopping points. Growth comes from continuing to learn, acting with humility and maintaining the courage to start again.","For Lisa, October 2026 is therefore less about titles themselves than about what comes next — using each opportunity with purpose and remaining grounded in the communities that helped shape the journey."]}]},
{slug:"lisa-dong-proud-vietnamese-growing-philippines",category:"VIETNAM–PHILIPPINES",title:"Proud to be Vietnamese, honored to grow in the Philippines",dek:"Lisa Dong reflects on Vietnamese identity, entrepreneurship and the role of cultural exchange in building stronger connections between Vietnam and the Philippines.",date:"27 October 2026",hero:I("lisa-dong-vietnam-philippines-2026-hd.webp"),images:[],facts:["Vietnamese roots","Growing in the Philippines","Entrepreneurship and cultural exchange"],sections:[{heading:"Roots and growth",paragraphs:["Vietnam is where Lisa Dong's roots are; the Philippines is where she continues to build her business, pursue new goals and shape the next chapters of her life.","That dual experience has become an important part of how she approaches entrepreneurship and public life: staying proud of where she comes from while learning from and contributing to the country where she is growing."]},{heading:"A bridge between two communities",paragraphs:["Through business, cultural exchange and community activities, Lisa hopes to play a small role in connecting Vietnamese and Filipino communities. The aim is not simply to introduce a nationality, but to create relationships through shared work, respect and opportunity.","For DT Car, that same connection can be seen in the company's day-to-day work across mobility, automotive services and partnerships in the Philippines."]},{heading:"Representing Vietnamese women with purpose",paragraphs:["Lisa's personal message emphasizes courage, kindness, intelligence, independence and compassion as values that matter beyond appearance or titles.","Every milestone can become another opportunity to represent Vietnamese women with confidence and to show how people can build meaningful lives across borders without losing connection to their roots."]}]},
{slug:"vinfast-vf3-best-selling-bev-philippines-2026",category:"VINFAST NEWS",title:"VinFast VF 3 leads battery EV sales among CAMPI-TMA reported brands in the Philippines",dek:"With 2,906 units sold from January to August 2026, the VinFast VF 3 ranked as the top-selling battery electric vehicle among CAMPI-TMA reported brands.",date:"27 October 2026",hero:vf3BestSellerHero,images:[],facts:["2,906 units sold","January–August 2026","Top-selling BEV among CAMPI-TMA reported brands"],sections:[{heading:"A small EV reaches a major milestone",paragraphs:["The VinFast VF 3 recorded 2,906 units sold from January to August 2026, making it the top-selling battery electric vehicle among brands reported by CAMPI-TMA for the period.","Compact, affordable and well suited to city driving, the VF 3 has quickly become one of the most visible electric vehicles in the Philippine market."]},{heading:"A proud milestone for a Vietnamese brand",paragraphs:["For DT Car Philippines, the result carries special meaning. Seeing a Vietnamese automotive brand gain recognition in the Philippine market reflects the growing acceptance of practical electric mobility.","As Lisa Dong of DT Car Philippines put it: small car, big achievement — a milestone connecting Vietnam and the Philippines through a growing EV market."]},{heading:"What comes next",paragraphs:["DT Car is looking ahead to the next chapter of the VF 3 story, including the upcoming VF 3 Eco and Plus variants.","Source: CAMPI-TMA. The ranking above refers to CAMPI-TMA reported brands and excludes non-member brands."]}]},
{slug:"vinfast-authorized-workshop-network",category:"WORKSHOP",title:"Building dependable after-sales support through 12 service workshops",dek:"DT Car's workshop network brings technical coordination, vehicle inspection, maintenance and after-sales support closer to customers across the Philippines.",date:"13 August 2026",hero:I("235993FA-122C-4900-BD39-EAC455381A5A.jpeg"),images:[I("story-engineering.jpeg"),I("ECE516B8-B6C5-4569-8367-E65DFE59ECB0.jpeg"),I("235993FA-122C-4900-BD39-EAC455381A5A.jpeg")],facts:["12 service workshops","Authorized VinFast service partner","Inspection, maintenance and technical support"],sections:[{heading:"A service network built around ownership",paragraphs:["Buying a vehicle is only the beginning. DT Car has developed a network of 12 service workshops so customers can reach technical and after-sales support with greater consistency.","Workshop teams support vehicle inspection, maintenance, repair coordination and practical customer care through clear intake, technical review and accountable delivery."]},{heading:"Local execution, shared standards",paragraphs:["DT Car combines local operating knowledge with partner requirements. The model is designed for Philippine conditions while maintaining the standards expected of an authorized VinFast service partner.","As electric mobility develops, reliable service capacity remains central to confidence. DT Car continues to strengthen workshop readiness, technician coordination and customer communication."]}]},
{slug:"pre-owned-cars-professional-inspection",category:"PRE-OWNED VEHICLES",title:"A more professional way to buy and sell pre-owned vehicles",dek:"From family cars to premium models, DT Car brings sourcing, inspection and transparent coordination into one customer journey.",date:"13 August 2026",hero:used[0],images:used.slice(1),facts:["Multi-brand sourcing","Vehicle condition review","Clear transaction support"],sections:[{heading:"Not a classified listing — a guided transaction",paragraphs:["DT Car's pre-owned vehicle business is a showroom and advisory service, not simply a page of listings. The team helps buyers define their needs and sellers present vehicles with the information required for a serious transaction.","Brand, model, usage, visible condition, documents and budget are reviewed before the process moves forward."]},{heading:"Inspection before confidence",paragraphs:["A pre-owned vehicle deserves more than attractive photography. DT Car coordinates physical checks and condition review so customers can understand what they are considering.","The gallery reflects the range handled by the team—from Toyota, Ford, Suzuki and Honda to Lexus, BMW, Audi, Mercedes-Benz, Volvo, Nissan and other brands."]},{heading:"Human support through handover",paragraphs:["The team remains involved through viewing, negotiation, document coordination and handover, reducing avoidable uncertainty for both parties.","Current inventory is shared through DT Car's official language-specific Facebook pages. This website introduces the service and connects visitors to the right team; it is not an online car marketplace."]}]},
{slug:"vinfast-sales-and-customer-handover",category:"VINFAST SALES",title:"From showroom consultation to a carefully prepared VinFast handover",dek:"As an official VinFast sales representative, DT Car supports customers with product consultation, coordination and delivery.",date:"13 August 2026",hero:I("story-showroom.jpeg"),images:[I("story-vinfast-lifestyle.jpeg"),I("story-handover.jpeg"),I("story-customer.jpeg"),I("story-event.jpeg"),I("vinfast-award.jpeg"),I("story-partner.jpeg"),I("741775D9-9727-44C4-B127-D519A5369B65.jpeg"),I("D172B719-E9D5-4552-A124-F5E5D0E5BD54.jpeg"),I("3F8E4FC3-5634-48A1-82FB-CD13C8C3F1F9.jpeg"),I("05CFF962-4587-4C8E-8780-9465445281AE.jpeg"),I("7F0F8F04-59C3-45DC-AA31-FBC480DA9061.jpeg")],sections:[{heading:"An official sales relationship",paragraphs:["DT Car serves as an official VinFast vehicle sales representative in the Philippines, bringing together consultation, product introduction, appointment coordination and handover support.","The team helps customers understand the vehicle and routes after-sales needs into the wider DT Car service network."]},{heading:"The handover is part of the experience",paragraphs:["A vehicle delivery is a meaningful milestone. DT Car prepares each handover so the customer can review the vehicle, receive practical orientation and leave with a clear point of contact.","Official events and partner activities also build a connected ownership community around the growing VinFast brand."]}]},
{slug:"vinfast-delivery-emmanuelle-tiglao",category:"SPECIAL DELIVERY",title:"DT Car joins the VinFast handover for Miss Universe Philippines 2025 Emmanuelle Tiglao",dek:"A dedicated story from a memorable delivery—bringing together VinFast, DT Car and one of the Philippines' most recognized public figures.",date:"13 August 2026",hero:I("0437D0EE-D496-4E39-AE62-FBBED4F4CC96.jpeg"),images:[I("A8AC75D5-800C-4D4B-883F-D0C34022B547.jpeg")],sections:[{heading:"A handover worthy of its own story",paragraphs:["This was not a generic customer image. It marked the presentation of a VinFast vehicle to Miss Universe Philippines 2025 Emmanuelle ‘Emman’ Tiglao, with DT Car represented as part of the customer and partner experience.","The occasion reflects the visibility of electric mobility in the Philippines and the importance of presenting every delivery with care and professionalism."]},{heading:"More than a photo opportunity",paragraphs:["Behind the ceremonial key are the same fundamentals applied to every DT Car handover: coordination, vehicle readiness, product orientation and an accessible after-sales connection.","DT Car is proud to support moments that introduce VinFast vehicles to new audiences while keeping the focus on dependable service after the event."]}]},
{slug:"gsm-10000-vehicle-technology-rollout",category:"GSM PROJECT",title:"Inside a 10,000+ vehicle rollout: stickers, SIM dash cams, taxi meters and software",dek:"DT Car supports both Green and premium LimoGreen fleets through coordinated, repeatable installation and operational work.",date:"13 August 2026",hero:I("3C6CC438-ADE7-4E76-B073-117DB97C78A0.jpeg"),images:[I("gsm-fleet.jpeg"),I("story-gsm-overview.jpeg"),I("story-limogreen.jpeg"),I("EE46C4E6-9F78-416E-B585-9AAE2DA7B274.jpeg"),I("6F53F67D-A5E1-4A3F-861A-B98108F6A9FB.jpeg"),I("4889B5B5-7640-48DA-A760-9E271B2470D0.jpeg")],facts:["10,000+ vehicles across all scopes","Green and premium LimoGreen","Installation and operational support"],sections:[{heading:"Scale depends on repeatable execution",paragraphs:["DT Car has supported more than 10,000 GSM vehicles across all project scopes: visual identity stickers, SIM-enabled dash cameras, taxi meters, software setup and other preparation required before operation.","Teams, equipment, quality checks and reporting are coordinated so each vehicle moves through the required stages with traceability."]},{heading:"One program, two service segments",paragraphs:["The scope includes both the familiar green fleet and premium LimoGreen vehicles. While the customer experience differs, installation quality and operational readiness remain non-negotiable.","DT Car also supports vehicle supply, rental, repair and maintenance, reducing fragmentation across the fleet lifecycle."]}]},
{slug:"vinfast-car-owners-event",category:"VINFAST OWNERS EVENT",title:"Building connection beyond the showroom: a dedicated event for VinFast car owners",dek:"DT Car supported a community gathering created for VinFast owners—bringing customers, product teams and partners together around a shared ownership experience.",date:"13 August 2026",hero:I("ADA2D56D-6A8A-41EE-AEE3-B741805613BB.jpeg"),images:[I("0985D8FD-9730-4E2C-82C5-65C1DA395913.jpeg"),I("7DA3424E-7D5C-49E0-9091-5B4C7D29144B.jpeg"),I("EFFB33F7-8AD7-4BC1-8B90-4A6A9BA94381.jpeg")],facts:["VinFast owner community","Customer engagement","Event coordination"],sections:[{heading:"An event centered on owners",paragraphs:["The group photograph with the VinFast banner records a dedicated car-owner event, not a driver-recruitment activity. DT Car helped create an environment where owners could meet, exchange experiences and connect directly with people supporting the brand.","The program extended the relationship beyond the point of sale and gave customers a visible community around their vehicles."]},{heading:"Ownership continues after handover",paragraphs:["Strong automotive brands are built through consistent experiences after delivery. Events such as this create opportunities for product conversation, practical feedback and a closer link to sales and after-sales teams.","For DT Car, event support is part of a broader commitment to customer care: consultation, handover, workshop access and ongoing community engagement should feel connected rather than separate."]},{heading:"Local execution for a growing brand",paragraphs:["DT Car combines venue and participant coordination with on-the-ground knowledge of the Philippine market. Every detail—from the vehicle line-up to owner communication and documentation—contributes to a professional brand experience.","The event reflects a simple principle behind DT Car's work: Drive Trust by staying present throughout the ownership journey."]}]},
{slug:"xentro-mall-fleet-installation",category:"XENTRO MALL",title:"DT Car completes integrated vehicle installation work for Xentro Mall",dek:"Sticker application, SIM dash cams and taxi meters are coordinated as one field program for consistent delivery.",date:"13 August 2026",hero:I("editorial/xentro-mall-fleet-installation-archive.webp"),heroAlt:"The Xentro Mall and DT Car team at the project site.",heroCaption:"The Xentro Mall project team.",images:[I("story-xentro-team.jpeg"),I("546FA152-5BFB-43BA-B9C2-947DD848CB6F.jpeg")],sections:[{heading:"A dedicated implementation scope",paragraphs:["The Xentro Mall program is a distinct client engagement. DT Car's role includes vehicle stickers, SIM-enabled dash camera installation and taxi-meter work.","Each element has its own requirements, but delivery is managed as one workflow to reduce disruption and keep responsibility clear."]},{heading:"Field coordination makes the difference",paragraphs:["Successful rollout depends on scheduling, material readiness, installation sequence and final checking. DT Car brings these pieces together and bridges partner requirements with work on the ground."]}]},
{slug:"green-gsm-driver-recruitment",category:"DRIVER RECRUITMENT",title:"Recruiting the people behind the wheel for Green GSM",dek:"Vehicle readiness is only one part of mobility operations. DT Car also supports the driver recruitment program required to put fleets into service.",date:"13 August 2026",hero:I("editorial/green-gsm-driver-recruitment-archive.webp"),heroAlt:"Team members talking in a covered depot.",heroCaption:"Fleet operations from the DT Car archive.",images:[I("4889B5B5-7640-48DA-A760-9E271B2470D0.jpeg"),I("3C6CC438-ADE7-4E76-B073-117DB97C78A0.jpeg"),I("gsm-fleet.jpeg")],sections:[{heading:"People complete the operating system",paragraphs:["A fleet cannot create value while parked. Alongside vehicle preparation and technical rollout, DT Car supports GSM's driver recruitment project in the Philippines.","The work calls for local outreach, applicant coordination and clear communication. Driving-school and vehicle-registration services are not part of DT Car's current offering."]},{heading:"Connecting local talent with green mobility",paragraphs:["Driver recruitment links investment in electric vehicles with local employment. DT Car's local network helps the project reach prospective drivers and supports the flow needed to move candidates forward."]}]},
{slug:"vgreen-charging-network-philippines",category:"V-GREEN",title:"From more than 100 potential sites to four completed charging stations",dek:"DT Car supports V-Green with local site sourcing and construction coordination for a practical charging network.",date:"13 August 2026",hero:I("story-vgreen-site.jpeg"),images:[I("story-charger-build.jpeg"),I("story-charger-install.jpeg"),I("story-vgreen-team.jpeg"),I("story-vgreen-build-2.jpeg"),I("51AF0593-C189-4BA6-9A6D-864EDC7616EE.jpeg"),I("55B14A7D-9C8B-4D2C-9CF9-1CFF3FE45383.jpeg"),I("75EB4193-CC00-4946-B2EF-CA859803D149.jpeg"),I("021961DF-05D9-4AFA-A1E0-612A71422F27.jpeg"),I("E9A44F15-106A-45EB-A5DE-9AC2CF4A45AF.jpeg"),I("A671233E-EC90-455F-A998-4EB560D67DF3.jpeg"),I("9A6002CC-9CDB-4741-B017-CA9B50E8FEE4.jpeg"),I("4B1C23FF-5A57-4B6A-98FF-C31C297C6E1C.jpeg"),I("FC3F4D40-F623-4924-AC58-94A241258638.jpeg"),I("D414F436-6B2D-4AC6-B9DD-E9981D856691.jpeg"),I("06128471-F493-4A48-9145-F1629E7FE6FF.jpeg")],facts:["100+ sites sourced","4 stations completed","Rephil, SB Oil and FERC Cebu opportunities"],sections:[{heading:"Finding viable ground",paragraphs:["Charging infrastructure begins long before equipment arrives. DT Car has sourced and evaluated more than 100 potential sites, including opportunities linked to Rephil, SB Oil and FERC Cebu.","Local site work brings access, commercial and technical considerations together, turning a location into a viable candidate."]},{heading:"Construction under real conditions",paragraphs:["Four charging stations have been completed. The imagery shows delivery, lifting, positioning, civil works, electrical preparation, safety control and final site organization.","DT Car continues to identify locations and build local execution capacity so charging can expand alongside vehicle adoption."]}]},
{slug:"meals-of-hope-community-program",category:"COMMUNITY",title:"Meals of Hope: DT Car joins the Philippine Army in community service",dek:"A DT Car charity activity, not a commercial project—bringing volunteers and service members together to support local communities.",date:"13 August 2026",hero:I("story-charity-team.jpeg"),images:[I("story-charity-group.jpeg"),I("story-community-drive.jpeg"),I("4A6EB230-AA4A-4E09-BD7F-1642C3B62615.jpeg"),I("9ADE0806-5C05-4EF1-B248-05A820732249.jpeg"),I("C9CE2C4F-FE6B-43C5-BFFA-8195FFC6F706.jpeg")],sections:[{heading:"Service beyond business",paragraphs:["The photographs with Philippine Army personnel document a DT Car charity activity. They are part of the company's community story, not a commercial or government contract.","Through Meals of Hope, volunteers joined local service members to prepare and distribute practical support."]},{heading:"Growing with the communities around us",paragraphs:["DT Car believes local partnership also means local responsibility. Community work allows the company and its people to contribute time, organization and resources beyond day-to-day business."]}]},
{slug:"dt-tour-philippines-curated-journeys",category:"DT TOUR",title:"DT Tour: hành trình Philippines được thiết kế theo nhóm của bạn",dek:"Xe riêng, hỗ trợ địa phương và lịch trình linh hoạt kết nối biển đảo, phố cổ, rừng xanh và suối nóng.",date:"13 August 2026",hero:travel[5],heroAlt:"Trải nghiệm trên du thuyền trong hành trình DT Tour",heroCaption:"Hình ảnh từ kho tư liệu DT Tour",images:travel.filter((_,i)=>i!==5),facts:["Lịch trình riêng","Điều phối tại địa phương","Thiên nhiên, văn hóa và biển đảo"],sections:[{heading:"Đi theo nhịp của những người cùng hành trình",paragraphs:["DT Tour xây dựng chuyến đi linh hoạt cho cá nhân, cặp đôi, gia đình và đoàn. Đội ngũ kết hợp hiểu biết địa phương, xe riêng và điều phối thực tế theo ngày đi, độ tuổi và trải nghiệm khách mong muốn.","Từ du thuyền, hoạt động dưới nước đến phố cổ, thác nước và nghỉ dưỡng vùng cao, mỗi tuyến cần thời gian di chuyển và nhịp sinh hoạt phù hợp."]},{heading:"Một kế hoạch rõ từ sân bay đến ngày về",paragraphs:["Khi gửi yêu cầu, hãy cho biết chuyến bay, số khách, hành lý và điểm đón/trả. Thời gian nhận phòng, ăn uống và nghỉ giữa các chặng cũng cần được tính trong lịch.","Trước khi chốt, xác nhận loại xe, nơi lưu trú, vé và bữa ăn đã bao gồm, thời gian chờ, phụ trội và điều kiện đổi hoặc hủy. Với các hoạt động phụ thuộc thời tiết, trao đổi trước phương án thay thế."]},{heading:"Tìm tuyến phù hợp trên kênh DT Tour",paragraphs:["Trang Du lịch Philippines – DT Tour là nơi trao đổi lịch trình, thông tin chương trình và nhận yêu cầu trực tiếp bằng tiếng Việt.","Ảnh tư liệu giúp bạn hình dung điểm đến và trải nghiệm. Lịch khởi hành, khả năng phục vụ và giá theo nhóm được xác nhận riêng khi nhận yêu cầu."]}]}
];
export const companyStoryUpdates:Record<string,Partial<Article>>={
  "vinfast-authorized-workshop-network": {
    "title": "Coordinating VinFast workshop and aftersales support",
    "dek": "DT Car coordinates workshop and aftersales enquiries around the vehicle, location and work required. The receiving workshop confirms its scope and appointment.",
    "facts": [
      "Describe the concern",
      "Agree the work order",
      "Follow the case through"
    ],
    "sections": [
      {
        "heading": "Describe the concern",
        "paragraphs": [
          "Send the model, mileage, city and symptoms. Explain whether the vehicle can be driven and the downtime available."
        ]
      },
      {
        "heading": "Agree the work order",
        "paragraphs": [
          "Confirm the receiving workshop, contact, diagnostic step and estimate before authorising the work."
        ]
      },
      {
        "heading": "Follow the case through",
        "paragraphs": [
          "Parts, insurer approval and warranty assessment have separate requirements. Confirm completion, collection and the work recorded on the invoice."
        ]
      }
    ]
  },
  "gsm-10000-vehicle-technology-rollout": {
    "title": "Inside DT Car’s fleet installation workflow",
    "dek": "Field coordination covers stickers, SIM-enabled dash cameras, taxi meters and software-related preparation. Different installation tasks are tracked separately by vehicle and batch.",
    "facts": [
      "Define the batch",
      "Prepare the sequence",
      "Record the work"
    ],
    "sections": [
      {
        "heading": "Define the batch",
        "paragraphs": [
          "Confirm the vehicle list, model mix, site, keys and access window. Separate each installation scope."
        ]
      },
      {
        "heading": "Prepare the sequence",
        "paragraphs": [
          "Agree equipment and material responsibility, approved placements, configuration and vehicle availability."
        ]
      },
      {
        "heading": "Record the work",
        "paragraphs": [
          "Agree per-vehicle checks, photographs, exceptions and client acceptance. Reconcile completed tasks against the relevant batch."
        ]
      }
    ]
  },
  "vgreen-charging-network-philippines": {
    "title": "How a charging location moves from proposal to project",
    "dek": "DT Car supports V-Green site sourcing, owner liaison, technical surveys and construction coordination. Each location has its own commercial, technical and approval stages.",
    "facts": [
      "Submit a site brief",
      "Review the location",
      "Confirm the milestone"
    ],
    "sections": [
      {
        "heading": "Submit a site brief",
        "paragraphs": [
          "Provide a map pin, current photos, parking dimensions, access hours, owner contact and available electrical information."
        ]
      },
      {
        "heading": "Review the location",
        "paragraphs": [
          "Consider vehicle circulation, usable bays, power, flooding and property documents. A survey develops the site report, layout and materials scope."
        ]
      },
      {
        "heading": "Confirm the milestone",
        "paragraphs": [
          "Screening, an LOI, a signed lease, construction and commissioning are different stages. Request the written status for the specific location."
        ]
      },
      {
        "heading": "Read the status for the specific site",
        "paragraphs": [
          "Photographs document site and construction activities. They do not establish that a station is commissioned or open to the public. Ask for the current written milestone and approved responsibilities for the location being discussed."
        ]
      }
    ]
  },
  "pre-owned-cars-professional-inspection": {
    "title": "Used-car decisions start with the vehicle and its records",
    "dek": "DT Car helps buyers and sellers move from an initial enquiry to a specific vehicle, an inspection and a documented offer.",
    "facts": [
      "For buyers",
      "For sellers",
      "For the transaction"
    ],
    "sections": [
      {
        "heading": "For buyers",
        "paragraphs": [
          "Share your budget, preferred models and viewing city. Request the exact year, variant, mileage, recent photographs and available records."
        ]
      },
      {
        "heading": "For sellers",
        "paragraphs": [
          "Send exterior, cabin and odometer photographs, known faults and ownership details. An initial review is followed by agreed inspection and document checks."
        ]
      },
      {
        "heading": "For the transaction",
        "paragraphs": [
          "Agree the written price, any lender settlement, transfer documents, payment method and handover arrangements before proceeding."
        ]
      },
      {
        "heading": "Photographs are the starting point",
        "paragraphs": [
          "Archive photographs show vehicles featured by DT Car and are not a live stock list. Ask for current availability, recent images and a viewing appointment for the exact unit before arranging a visit."
        ]
      }
    ]
  },
  "vinfast-sales-and-customer-handover": {
    "title": "VinFast sales: consultation, allocation and handover",
    "dek": "DT Car coordinates product consultation, dealer quotations, viewing appointments and delivery follow-up for retail buyers and fleet teams.",
    "facts": [
      "Choose around your daily use",
      "Confirm the written offer",
      "Prepare the handover"
    ],
    "sections": [
      {
        "heading": "Choose around your daily use",
        "paragraphs": [
          "Share your city, passenger needs, daily distance and charging arrangements so the team can discuss suitable models and an appointment."
        ]
      },
      {
        "heading": "Confirm the written offer",
        "paragraphs": [
          "Check the exact variant, colour, battery arrangement and itemised charges. Reservation, financing approval and vehicle allocation are separate steps."
        ]
      },
      {
        "heading": "Prepare the handover",
        "paragraphs": [
          "Agree the receiving person, available documents, delivery location, vehicle orientation and aftersales contact."
        ]
      }
    ]
  },
  "xentro-mall-fleet-installation": {
    "title": "Coordinating vehicle installation work for Xentro Mall",
    "dek": "DT Car coordinates sticker, SIM-enabled dash-camera and taxi-meter work for Xentro Mall, with each installation scope checked separately.",
    "facts": [
      "Define the batch",
      "Prepare the sequence",
      "Record the work"
    ],
    "sections": [
      {
        "heading": "Define the batch",
        "paragraphs": [
          "Confirm the vehicle list, model mix, site, keys and access window. Separate each installation scope."
        ]
      },
      {
        "heading": "Prepare the sequence",
        "paragraphs": [
          "Agree equipment and material responsibility, approved placements, configuration and vehicle availability."
        ]
      },
      {
        "heading": "Record the work",
        "paragraphs": [
          "Agree per-vehicle checks, photographs, exceptions and client acceptance. Reconcile completed tasks against the relevant batch."
        ]
      }
    ]
  }
};
for (const article of articles) { const update=companyStoryUpdates[article.slug]; if(update) Object.assign(article,update); }
export const findArticle=(slug:string)=>articles.find(a=>a.slug===slug);
export const travelPhotoCaptions: Record<string, string> = {
  "/images/3B201622-AA7A-4A05-B30C-C22C209A3814.jpeg": "Trên tàu cùng bảng tên DT Tour.",
  "/images/91526570-951A-4990-A2C8-BCAE9773E638.jpeg": "Lối đi giữa hai hồ nước được cây xanh bao quanh.",
  "/images/5DADBE0B-BEDD-4ED2-8838-1DBAF10535DA.jpeg": "Thác nước ở cuối khe đá hẹp.",
  "/images/263FB8F1-0B32-4CF2-A681-EB6CCCD9D434.jpeg": "Góc nhìn từ lối đi ven hồ về phía những tòa nhà đối diện.",
  "/images/travel-05.jpeg": "Ngắm hoàng hôn từ ban công.",
  "/images/A4857DB4-1CEC-48EB-85F1-563DD51DB9A0.jpeg": "Lối bậc thang giữa những bức tường nhiều màu.",
  "/images/FB2022D8-E30A-4A48-A324-52203B363079.jpeg": "Dòng nước đổ qua bậc đá xuống hồ.",
  "/images/360EFD10-780F-41E9-8A38-905566633118.jpeg": "Lối vào khu nghỉ giữa hàng thông.",
  "/images/85F9AFEC-BC83-4902-8DDD-83A832C18996.jpeg": "Trải nghiệm mô tô nước ngoài vịnh."
};
const galleries: Record<string, string[]> = storyGallery;
export const articleImages = (article: Article) => galleries[article.slug] ?? article.images.filter(src => src !== article.hero);
