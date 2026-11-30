export const capabilities = {
  "vehicles": {
    "label": "VINFAST & FLEET SALES",
    "title": "From the first enquiry to the handover.",
    "intro": "DT Car coordinates product consultation, dealer quotations, viewing appointments and delivery follow-up for retail buyers and fleet teams.",
    "image": "13147",
    "caption": "Lisa Dong with a line-up of VF 3 vehicles",
    "href": "/products-services/vinfast/",
    "steps": [
      [
        "Choose around your daily use",
        "Share your city, passenger needs, daily distance and charging arrangements so the team can discuss suitable models and an appointment."
      ],
      [
        "Confirm the written offer",
        "Check the exact variant, colour, battery arrangement and itemised charges. Reservation, financing approval and vehicle allocation are separate steps."
      ],
      [
        "Prepare the handover",
        "Agree the receiving person, available documents, delivery location, vehicle orientation and aftersales contact."
      ]
    ]
  },
  "used": {
    "label": "PRE-OWNED VEHICLES",
    "title": "The vehicle. The records. The right next step.",
    "intro": "DT Car helps buyers and sellers move from an initial enquiry to a specific vehicle, an inspection and a documented offer.",
    "image": "00358",
    "caption": "A vehicle from DT Car’s used-car channel; confirm current availability",
    "href": "/sell-your-car/",
    "steps": [
      [
        "For buyers",
        "Share your budget, preferred models and viewing city. Request the exact year, variant, mileage, recent photographs and available records."
      ],
      [
        "For sellers",
        "Send exterior, cabin and odometer photographs, known faults and ownership details. An initial review is followed by agreed inspection and document checks."
      ],
      [
        "For the transaction",
        "Agree the written price, any lender settlement, transfer documents, payment method and handover arrangements before proceeding."
      ]
    ]
  },
  "workshop": {
    "label": "WORKSHOP & AFTERSALES",
    "title": "The right workshop for the actual job.",
    "intro": "DT Car coordinates workshop and aftersales enquiries around the vehicle, location and work required. The receiving workshop confirms its scope and appointment.",
    "image": "02091",
    "caption": "Vehicle work on the workshop floor",
    "href": "/business/vinfast-workshop-service/",
    "steps": [
      [
        "Describe the concern",
        "Send the model, mileage, city and symptoms. Explain whether the vehicle can be driven and the downtime available."
      ],
      [
        "Agree the work order",
        "Confirm the receiving workshop, contact, diagnostic step and estimate before authorising the work."
      ],
      [
        "Follow the case through",
        "Parts, insurer approval and warranty assessment have separate requirements. Confirm completion, collection and the work recorded on the invoice."
      ]
    ]
  },
  "fleet": {
    "label": "FLEET INSTALLATION",
    "title": "Track each vehicle. Track each scope.",
    "intro": "Field coordination covers stickers, SIM-enabled dash cameras, taxi meters and software-related preparation. Different installation tasks are tracked separately by vehicle and batch.",
    "image": "refresh/fleet-technical",
    "caption": "Technical work beside a Green GSM vehicle",
    "href": "/business/fleet-installation/",
    "steps": [
      [
        "Define the batch",
        "Confirm the vehicle list, model mix, site, keys and access window. Separate each installation scope."
      ],
      [
        "Prepare the sequence",
        "Agree equipment and material responsibility, approved placements, configuration and vehicle availability."
      ],
      [
        "Record the work",
        "Agree per-vehicle checks, photographs, exceptions and client acceptance. Reconcile completed tasks against the relevant batch."
      ]
    ]
  },
  "charging": {
    "label": "CHARGING INFRASTRUCTURE",
    "title": "From a map pin to a site-specific proposal.",
    "intro": "DT Car supports V-Green site sourcing, owner liaison, technical surveys and construction coordination. Each location has its own commercial, technical and approval stages.",
    "image": "05147",
    "caption": "Charging equipment and civil works at a site",
    "href": "/business/vgreen-charging-site-proposal/",
    "steps": [
      [
        "Submit a site brief",
        "Provide a map pin, current photos, parking dimensions, access hours, owner contact and available electrical information."
      ],
      [
        "Review the location",
        "Consider vehicle circulation, usable bays, power, flooding and property documents. A survey develops the site report, layout and materials scope."
      ],
      [
        "Confirm the milestone",
        "Screening, an LOI, a signed lease, construction and commissioning are different stages. Request the written status for the specific location."
      ]
    ]
  },
  "travel": {
    "label": "DU LỊCH PHILIPPINES · DT TOUR",
    "title": "Lên lịch theo nhóm của bạn.",
    "intro": "DT Tour điều phối lịch trình riêng, đón sân bay, xe liên tỉnh, lưu trú và hoạt động tại Philippines. Mỗi phương án bắt đầu từ ngày đi và nhu cầu của những người cùng hành trình.",
    "image": "15061",
    "caption": "Đầm nước nhìn từ hành trình DT Tour",
    "href": "/products-services/tour-philippines/",
    "steps": [
      [
        "Gửi thông tin cả hành trình",
        "Cho biết chuyến bay, điểm đón/trả, số khách, hành lý và ngôn ngữ hỗ trợ. Báo trước trẻ em, người lớn tuổi và nhu cầu vận động."
      ],
      [
        "Chọn nhịp đi phù hợp",
        "Tính cả thời gian gặp ở sân bay, di chuyển, nhận phòng và ăn uống. Thống nhất phương án thay thế khi thời tiết hoặc lịch địa phương thay đổi."
      ],
      [
        "Chốt rõ trước khi đi",
        "Yêu cầu xác nhận loại xe, phòng, bữa ăn, vé, giờ chờ, phụ trội, tiền cọc và điều kiện đổi/hủy. Nhóm công tác nên trao đổi yêu cầu chứng từ từ đầu."
      ]
    ]
  }
} as const;
export type CapabilityKey=keyof typeof capabilities;
export const capabilityForService:Record<string,CapabilityKey>={"vinfast-test-drive":"vehicles","vinfast-vf6-vf7-philippines":"vehicles","electric-fleet-quotation-philippines":"vehicles","used-cars-manila":"used","sell-my-car-manila":"used","vinfast-workshop-service":"workshop","fleet-installation":"fleet","vgreen-charging-site-proposal":"charging"};
